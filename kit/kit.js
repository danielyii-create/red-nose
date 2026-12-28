/* 5 个新镜头游戏共用的工具：开镜头、找脸、找手、声音、拍照、保存。
   每个游戏只管自己的规则，写在自己的 index.html 里。 */
window.TR??=zh=>zh; // 三种语言，见 lang.js
const K=(()=>{
const $=i=>document.getElementById(i),cl=(x,a=-1,b=1)=>Math.max(a,Math.min(b,x));
const HERE=document.currentScript.src.replace(/kit\.js.*/,''),FONT='"ZCOOL KuaiLe","PingFang SC","Microsoft YaHei",sans-serif';
const COL=['#d81f33','#1552b5','#0b8f4d','#7b2fbe'],CN=TR(['红色','蓝色','绿色','紫色'],['Merah','Biru','Hijau','Ungu'],['Red','Blue','Green','Purple']);
let G=null,g,cv,v,W=0,H=0,D=1,stream=null,raf=0,last=0,ready=false,shots=[],queue=[],n=1,sayNow='',downloads=null;
const nets={};let want=0,bad=0,lastGood=0;const view={x:0,y:0,w:0,h:0};
window.claude?.use?.('downloads').then(d=>downloads=d,()=>{});

// ---------- 页面 ----------
function build(){
  const box=document.createElement('div');
  box.innerHTML=`<div id="play" hidden><canvas id="cv"></canvas><div id="say" role="status"><span></span></div><div id="tools"><button id="quit">${TR('结束','Tamat','Stop')}</button><button id="mute"></button></div></div>
  <video id="video" playsinline muted style="position:fixed;width:2px;height:2px;opacity:0;pointer-events:none"></video>
  <main id="end" hidden><h2 id="who"></h2><canvas id="photo"></canvas><div class="two"><button class="go" id="save">${TR('保存照片','Simpan gambar','Save photo')}</button><button class="go" id="again">${TR('再玩一次','Main lagi','Play again')}</button></div><p id="msg" role="status"></p><button class="link" id="back">${TR('回到主页','Kembali','Back')}</button></main>`;
  document.body.append(...box.childNodes);
  $('opts').innerHTML=G.opts.map(([k,t])=>`<button class="go" data-n="${k}">${t}</button>`).join('');
  $('opts').onclick=e=>{const b=e.target.closest('[data-n]');if(b)start(+b.dataset.n)};
  cv=$('cv');g=cv.getContext('2d');v=$('video');
  const ro=new ResizeObserver(size);ro.observe(cv);
  $('quit').onclick=leave;$('back').onclick=()=>show('home');$('again').onclick=()=>{show('home');start(n)};
  $('mute').onclick=()=>{quiet=!quiet;try{localStorage.setItem('kit-quiet',quiet?'1':'0')}catch(e){}label()};label();
  $('save').onclick=save;
}
const show=id=>{for(const i of['home','play','end'])$(i).hidden=i!==id;scrollTo(0,0)};
function size(){W=cv.clientWidth;H=cv.clientHeight;D=Math.min(devicePixelRatio||1,1.5);cv.width=W*D;cv.height=H*D;place()}
function place(){const r=G.view?.(W,H,n)||[0,0,W,H];[view.x,view.y,view.w,view.h]=r}
function say(t){if(t!==sayNow){sayNow=t;$('say').firstChild.textContent=t}}

// ---------- 声音 ----------
let ac=null,hiss=null,quiet=false;try{quiet=localStorage.getItem('kit-quiet')==='1'}catch(e){}
const label=()=>{$('mute').textContent=quiet?TR('开声音','Buka bunyi','Sound on'):TR('关声音','Tutup bunyi','Sound off')};
function tone(a,b,ms,type='triangle',vol=.22,wait=0){if(!ac||quiet)return;const o=ac.createOscillator(),q=ac.createGain(),t=ac.currentTime+wait,e=t+ms/1000;o.type=type;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,e);q.gain.setValueAtTime(vol,t);q.gain.exponentialRampToValueAtTime(.001,e);o.connect(q).connect(ac.destination);o.start(t);o.stop(e)}
function noise(ms=120,vol=.3,wait=0,f=2500){if(!ac||quiet)return;if(!hiss){hiss=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const a=hiss.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
  const b=ac.createBufferSource(),l=ac.createBiquadFilter(),q=ac.createGain(),t=ac.currentTime+wait;b.buffer=hiss;l.type='lowpass';l.frequency.value=f;q.gain.setValueAtTime(vol,t);q.gain.exponentialRampToValueAtTime(.001,t+ms/1000);b.connect(l).connect(q).connect(ac.destination);b.start(t);b.stop(t+ms/1000)}
const tada=()=>[523,659,784,1047].forEach((f,i)=>tone(f,f,240,'triangle',.25,i*.13));
const sad=()=>[392,370,349,262].forEach((f,i)=>tone(f,f*.97,i>2?600:220,'sawtooth',.13,i*.22));
function speak(s,pitch=1.4,rate=1.15){if(quiet)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s);window.VOICE?VOICE(u):u.lang='zh-CN';u.rate=rate;u.pitch=pitch;speechSynthesis.speak(u)}catch(e){}}

// ---------- 镜头画面。镜头只占 view 那一块，左右反过来像照镜子 ----------
function cam(){const k=Math.max(view.w/v.videoWidth,view.h/v.videoHeight);g.save();g.beginPath();g.rect(view.x,view.y,view.w,view.h);g.clip();g.translate(view.x+view.w/2,view.y+view.h/2);g.scale(-k,k);g.drawImage(v,-v.videoWidth/2,-v.videoHeight/2,v.videoWidth,v.videoHeight);g.restore()}
// 把画面上 (cx,cy) 附近放大 z 倍，画到 (x,y) 为中心；路径由 path 决定
function zoom(path,cx,cy,x,y,zx,zy=zx,rot=0){const k=Math.max(view.w/v.videoWidth,view.h/v.videoHeight);g.save();g.beginPath();path();g.clip();g.translate(x,y);g.rotate(rot);g.scale(zx,zy);g.translate(view.x+view.w/2-cx,view.y+view.h/2-cy);g.scale(-k,k);g.drawImage(v,-v.videoWidth/2,-v.videoHeight/2,v.videoWidth,v.videoHeight);g.restore()}

// ---------- 找脸、找手 ----------
function raw(m){ // 先把头转正，再量表情
  const P=i=>[(1-m[i].x)*view.w,m[i].y*view.h],a=P(263),b=P(33),r=Math.atan2(b[1]-a[1],b[0]-a[0]),c=Math.cos(-r),s=Math.sin(-r);
  const q=i=>{const[x,y]=P(i);return[x*c-y*s,x*s+y*c]},d=(i,j)=>{const A=q(i),B=q(j);return Math.hypot(A[0]-B[0],A[1]-B[1])},y=i=>q(i)[1];
  const U=d(10,2),E=d(33,263),ey=(y(33)+y(263)+y(133)+y(362))/4;
  return{mo:d(13,14)/U,mw:d(61,291)/E,lip:d(0,17)/d(61,291),gap:d(13,14)/d(78,308),sm:((y(61)+y(291))/2-ey)/U,eye:(d(386,374)/d(362,263)+d(159,145)/d(33,133))/2};
}
function found(kind,res){
  ready=true;bad=0;lastGood=performance.now();if(!stream)return;
  const at=m=>i=>[view.x+view.w*(1-m[i].x),view.y+view.h*m[i].y];
  let L;
  if(kind==='face')L=zone.fix(res.multiFaceLandmarks).map(m=>{const q=at(m),t=q(10),c=q(152),A=q(263),B=q(33),e=q(168);
    return{f:raw(m),q,x:(t[0]+c[0])/2,y:(t[1]+c[1])/2,h:Math.hypot(t[0]-c[0],t[1]-c[1]),n:q(4),eye:[(A[0]+B[0])/2,(A[1]+B[1])/2],E:Math.hypot(A[0]-B[0],A[1]-B[1]),tilt:Math.atan2(B[1]-A[1],B[0]-A[0]),mouth:[(q(13)[0]+q(14)[0])/2,(q(13)[1]+q(14)[1])/2]}});
  else if(kind==='body')L=res.poseLandmarks?[{q:at(res.poseLandmarks),see:i=>res.poseLandmarks[i].visibility??1,x:0}]:[];
  else L=(res.multiHandLandmarks||[]).filter(m=>m&&m.length>20).map(m=>{const q=at(m);return{q,x:q(9)[0],y:q(9)[1],tip:q(8),size:Math.hypot(q(0)[0]-q(9)[0],q(0)[1]-q(9)[1])}});
  G.found(L.sort((a,b)=>a.x-b.x),performance.now());
}
// 把每张脸（手）认回最近的那个人
function match(P,L,now,far=.4){const pairs=P.flatMap(p=>L.map(f=>({p,f,d:p.f?Math.hypot(f.x-p.f.x,f.y-p.f.y):1e4}))).sort((a,b)=>a.d-b.d),up=new Set,uf=new Set;
  for(const{p,f,d}of pairs)if(!up.has(p)&&!uf.has(f)&&(d<W*far||!p.f||now-p.at>900)){up.add(p);uf.add(f);p.f=f;p.at=now;p.hit?.(f)}}
const script=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
const net=kind=>nets[kind]??=load(kind).catch(e=>{nets[kind]=null;throw e});
async function load(kind){
  const body=kind==='body',base=kind==='face'?HERE+'../cny/face/':HERE+(body?'pose/':'hands/'),C=kind==='face'?'FaceMesh':body?'Pose':'Hands';
  if(!window[C])await script(base+(kind==='face'?'face_mesh.js':body?'pose.js':'hands.js'));
  const m=new window[C]({locateFile:f=>base+f});m.onResults(r=>found(kind,r));
  m.setOptions(kind==='face'?{maxNumFaces:1,refineLandmarks:true,minDetectionConfidence:.4,minTrackingConfidence:.5}:body?{modelComplexity:0,smoothLandmarks:true,minDetectionConfidence:.5,minTrackingConfidence:.5}:{maxNumHands:1,modelComplexity:0,minDetectionConfidence:.5,minTrackingConfidence:.4});
  await m.initialize();return m;
}
const zone=Zone(),inp=document.createElement('canvas'),ix=inp.getContext('2d');
// 找越多人（手）越慢，所以每个游戏用 K.limit(几个) 只找需要的数目
const limit=k=>want=k;
async function watch(m){const me=stream;let has=0;bad=0;zone.reset();lastGood=performance.now();while(stream&&stream===me){if(v.readyState>=2&&view.w)try{
    if(want!==has&&G.track!=='body'){has=want;m.setOptions(G.track==='face'?{maxNumFaces:has}:{maxNumHands:has})}
    const k=Math.max(view.w/v.videoWidth,view.h/v.videoHeight),w=view.w/k,h=view.h/k,z=Math.min(1,640/Math.max(w,h)),a=Math.round(w*z),b=Math.round(h*z);
    if(G.track==='face')zone.grab(v,(v.videoWidth-w)/2,(v.videoHeight-h)/2,w,h,inp,ix);
    else{if(inp.width!==a||inp.height!==b){inp.width=a;inp.height=b}ix.drawImage(v,(v.videoWidth-w)/2,(v.videoHeight-h)/2,w,h,0,0,a,b)}await m.send({image:inp})}catch(e){bad++}
    if(stream===me&&(bad>20||performance.now()-lastGood>25000)){nets[G.track]=null;fail(TR('认脸认手的工具停住了。请关掉其他 App，再按一次开始。','Alat pengesan muka dan tangan terhenti. Tutup aplikasi lain dan tekan mula sekali lagi.','Face and hand tracking stopped. Close other apps, then press start again.'));return}
  await new Promise(r=>requestAnimationFrame(r))}}

// ---------- 画字、画红鼻子 ----------
function text(t,x,y,z,fill='#2b1238',edge='#fff',align='center'){g.font=`${z}px ${FONT}`;g.textAlign=align;g.textBaseline='middle';g.lineJoin='round';if(edge){g.lineWidth=z*.24;g.strokeStyle=edge;g.strokeText(t,x,y)}g.fillStyle=fill;g.fillText(t,x,y)}
function fit(t,x,y,z,max,...a){g.font=`${z}px ${FONT}`;const w=g.measureText(t).width;text(t,x,y,w>max?z*max/w:z,...a)}
function nose(x,y,r){const q=g.createRadialGradient(x-r*.3,y-r*.4,r*.1,x,y,r);q.addColorStop(0,'#ff9a9a');q.addColorStop(.35,'#e3242b');q.addColorStop(1,'#98101b');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()}

// ---------- 拍照：这一格画完才拍。大小写 0 就拍整个画面 ----------
const snap=(x,y,s,t,c='#d81f33')=>queue.push([x,y,s,t,c]);
function develop(){for(const[x,y,s,t,col]of queue){const c=document.createElement('canvas');c.width=c.height=480;if(!s){const k=480/Math.max(W,H);const q=c.getContext('2d');q.fillStyle='#2b1238';q.fillRect(0,0,480,480);q.drawImage(cv,240-W*k/2,240-H*k/2,W*k,H*k);shots.push({c,t,col});continue}const z=Math.min(s,W,H),X=cl(x-z/2,0,W-z),Y=cl(y-z/2,0,H-z);c.getContext('2d').drawImage(cv,X*D,Y*D,z*D,z*D,0,0,480,480);shots.push({c,t,col})}queue=[]}
function finish(title,good=true,pick=4){
  develop();cancelAnimationFrame(raf);stop();G.off?.();good?tada():sad();speak(title);
  const L=shots.slice(-pick),m=L.length,c=$('photo'),x=c.getContext('2d'),col=m===1?1:2,row=Math.ceil(m/col),S=480,A=16,B=64,F=84;
  c.hidden=$('save').hidden=!m;c.width=col*(S+A)+A;c.height=row*(S+B+A)+A+F;x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.textAlign='center';x.textBaseline='middle';
  L.forEach((s,i)=>{const odd=m%2&&m>1&&i===m-1,X=odd?(c.width-S)/2:A+i%col*(S+A),Y=A+(i/col|0)*(S+B+A);x.drawImage(s.c,X,Y);x.fillStyle=s.col;x.font=`42px ${FONT}`;x.fillText(s.t,X+S/2,Y+S+B/2+4,S)});
  x.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--go')||'#d81f33';x.fillRect(0,c.height-F,c.width,F);x.fillStyle='#fff';x.font=`44px ${FONT}`;x.fillText(`${G.name}　${title}`,c.width/2,c.height-F/2+2,c.width-30);
  $('who').textContent=title;$('msg').textContent='';show('end');
}
const save=()=>$('photo').toBlob(async b=>{let m=TR('照片已保存。','Gambar telah disimpan.','Photo saved.');const filename=G.file+'.jpg',file=new File([b],filename,{type:'image/jpeg'});
  try{if(downloads)await downloads.save({filename,data:b});
    else if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]})}catch(e){if(e.name!=='AbortError')throw e}m=''}
    else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
  }catch(e){m=TR('这里不能直接保存，请用截图。','Tidak dapat simpan di sini. Sila ambil tangkapan skrin.','Can’t save here. Please take a screenshot.')}$('msg').textContent=m},'image/jpeg',.9);

// ---------- 开始、结束 ----------
function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.1,(now-last)/1000);last=now;if(!W||!v.videoWidth)return;
  g.setTransform(D,0,0,D,0,0);g.fillStyle='#1b0b24';g.fillRect(0,0,W,H);cam();
  if(!ready){say(TR('正在准备，第一次要等几秒……','Sedang disediakan. Kali pertama ambil masa beberapa saat…','Getting ready. The first time takes a few seconds…'));return}
  G.tick(dt,now);develop()}
function stop(){stream?.getTracks().forEach(t=>t.stop());stream=null;v.srcObject=null}
function leave(){cancelAnimationFrame(raf);stop();G.off?.();try{speechSynthesis.cancel()}catch(e){}show('home')}
const fail=t=>{leave();$('err').textContent=t;$('err').hidden=false};
async function start(k){
  n=k;want=1;$('err').hidden=true;const B=document.querySelectorAll('[data-n]');B.forEach(b=>b.disabled=true);let oops='';
  try{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}
  try{if(!navigator.mediaDevices?.getUserMedia)throw 0;stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:1280},height:{ideal:720}},audio:G.mic?{echoCancellation:true,autoGainControl:false,noiseSuppression:false}:false});G.listen?.(stream,ac);v.srcObject=stream;await v.play()}
  catch(e){stop();oops=(G.mic?TR('镜头或麦克风没有打开。两个都要按「允许」，然后再按一次开始。','Kamera atau mikrofon tidak dibuka. Tekan “Allow” untuk kedua-duanya, kemudian tekan mula sekali lagi. ','The camera or microphone didn’t open. Press “Allow” for both, then press start again. '):TR('镜头没有打开。请允许使用镜头，再按一次。','Kamera tidak dibuka. Benarkan kamera, kemudian tekan sekali lagi. ','The camera didn’t open. Allow the camera, then press again. '))+TR('如果是在 WhatsApp 或 Facebook 里打开，请改用 Chrome 或 Safari。','Jika anda buka dalam WhatsApp atau Facebook, guna Chrome atau Safari.','If you opened this inside WhatsApp or Facebook, use Chrome or Safari instead.')}
  B.forEach(b=>b.disabled=false);
  if(!oops){shots=[];queue=[];ready=false;sayNow=null;show('play');size();G.start(n);last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);
    const me=stream;try{const m=await net(G.track);if(stream===me)watch(m)}catch(e){if(stream===me)oops=TR('认脸认手的工具载入失败。请检查网络，再试一次。','Alat pengesan gagal dimuatkan. Semak internet dan cuba lagi.','Tracking failed to load. Check your internet and try again.')}}
  if(oops)fail(oops);
}
return{limit,run(o){G=o;build();setTimeout(()=>net(G.track).catch(()=>{}),800)}, // 打开网页就先下载，按开始时不用等
  say,tone,noise,speak,tada,sad,cam,zoom,text,fit,nose,snap,finish,match,cl,COL,CN,view,place,found,
  get g(){return g},get W(){return W},get H(){return H},get shots(){return shots},
  img:src=>{const i=new Image;i.src=src;return i},shuffle:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}};
})();
