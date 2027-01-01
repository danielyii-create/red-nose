/* 手机和大屏幕的连线（PeerJS）。大屏幕是中心，每台手机都只连到它。
   游戏只用这几样：room.peers()、room.presence()、room.emit()、room.on()、room.onPeers() */
const PRE='jubi-dangao-';
function openRoom(code,host,note,opt){
  const T={},L=[],links=new Map,now=()=>performance.now();
  let me=null;try{me=sessionStorage.getItem('pie-id')}catch(e){}
  if(!me){me=Math.random().toString(36).slice(2,12);try{sessionStorage.setItem('pie-id',me)}catch(e){}}
  if(host)me='host';
  const self={peer:me,sameTab:true,presence:{}},others=new Map;
  let peer,up=null,dead=false,tries=0,timer=0,wait=0;
  const fire=()=>L.forEach(f=>f()),tell=s=>{if(!dead)note?.(s)};
  const put=(c,m)=>{try{if(c?.open)c.send(m)}catch(e){}};
  const hear=(id,m)=>{
    if(!m||typeof m!=='object')return;const o=others.get(id);if(o)o.seen=now();
    if(m.k==='p'&&m.v&&typeof m.v==='object'){if(o)o.presence=m.v;fire()}
    else if(m.k==='e'&&typeof m.t==='string')(T[m.t]||[]).forEach(f=>f({peer:id,data:m.d}))
  };
  const drop=(id,c)=>{if(links.get(id)===c){links.delete(id);others.delete(id);fire()}};
  function start(){
    if(dead)return;clearTimeout(timer);peer?.destroy();
    const p=peer=new Peer(host?PRE+code:undefined,opt);
    p.on('open',()=>{tries=0;if(host)tell('ready');else call(p)});
    p.on('disconnected',()=>{if(!dead&&p===peer&&!p.destroyed)setTimeout(()=>{if(p===peer&&!p.destroyed&&p.disconnected)p.reconnect()},1500)});
    p.on('error',e=>{if(dead||p!==peer)return;
      if(e.type==='unavailable-id'&&host){if(++tries>4)return tell('taken');return again(2500)}
      if(e.type==='browser-incompatible')return tell('fail');
      if(!host||!p.open){tell(e.type==='peer-unavailable'?'nohost':'fail');again(3000)}});
    if(host)p.on('connection',c=>{const id=String(c.metadata?.id||c.peer).slice(0,24);
      if(links.size>=120&&!links.has(id)){c.on('open',()=>c.close());return}
      c.on('open',()=>{const old=links.get(id);links.set(id,c);others.set(id,{peer:id,presence:{},seen:now()});if(old&&old!==c)old.close();put(c,{k:'p',v:self.presence});fire()});
      c.on('data',m=>{if(links.get(id)===c)hear(id,m)});c.on('close',()=>drop(id,c));c.on('error',()=>drop(id,c))})
  }
  function call(p){const c=p.connect(PRE+code,{reliable:true,metadata:{id:me}});
    const stop=setTimeout(()=>{if(!c.open&&p===peer&&!dead){tell('fail');start()}},12000);
    c.on('open',()=>{clearTimeout(stop);up=c;links.set('host',c);others.set('host',{peer:'host',presence:{},seen:now()});put(c,{k:'p',v:self.presence});tell('ready');fire()});
    c.on('data',m=>{if(up===c)hear('host',m)});c.on('close',()=>{if(up===c)lost()})}
  function lost(){up=null;links.clear();others.clear();fire();tell('lost');again(1200)}
  function again(ms){clearTimeout(timer);timer=setTimeout(start,ms)}
  // 每 2 秒说一声「我还在」，8 秒没声音就当断线
  const beat=setInterval(()=>{const t=now();
    if(t-wait>6000){others.forEach(o=>o.seen=t)}wait=t; // 手机锁屏回来，先给一次机会
    links.forEach(c=>put(c,{k:'p',v:self.presence}));
    others.forEach((o,id)=>{if(t-o.seen>8000){const c=links.get(id);if(host){drop(id,c);c?.close()}else{c?.close();if(up)lost()}}})},2000);
  let last=0,later=0;
  const push=()=>{last=now();later=0;links.forEach(c=>put(c,{k:'p',v:self.presence}))};
  start();
  return{peers:()=>[self,...others.values()],onPeers:f=>{L.push(f);f()},on:(t,f)=>{(T[t]??=[]).push(f)},
    async emit(t,d){const m={k:'e',t,d};if(host&&d?.to)put(links.get(d.to),m);else links.forEach(c=>put(c,m))},
    async presence(v){self.presence={...self.presence,...v};if(!later)later=setTimeout(push,Math.max(0,90-(now()-last)))}, // 一秒最多 11 次
    close(){dead=true;clearInterval(beat);clearTimeout(timer);clearTimeout(later);links.forEach(c=>c.close());peer?.destroy()}}
}
