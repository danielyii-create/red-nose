// 立体鼻子：用 WebGL 按脸的方向算出形状、光线和反光
window.Nose3D = (() => {
  const SIZE = 3.3;                       // 画面半宽，以鼻子半径为单位
  const KINDS = ['round', 'small', 'point', 'glitter'];
  const cv = document.createElement('canvas');
  const gl = cv.getContext('webgl', { premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false });
  if (!gl) return { KINDS, draw: null };
  const FS = `precision highp float;
varying vec2 v; uniform vec3 F,U; uniform float kind,side,lum,px;
float h1(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
vec3 h3(vec3 p){return fract(sin(vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6))))*43758.5453);}
float cone(vec3 p,vec3 b,float r1,float r2){            // 圆头的尖锥
  float l2=dot(b,b),rr=r1-r2,a2=l2-rr*rr,il=1./l2,y=dot(p,b),z=y-l2;
  vec3 q=p*l2-b*y; float x2=dot(q,q),y2=y*y*l2,z2=z*z*l2,k=sign(rr)*rr*rr*x2;
  if(sign(z)*a2*z2>k) return sqrt(x2+z2)*il-r2;
  if(sign(y)*a2*y2<k) return sqrt(x2+y2)*il-r1;
  return (sqrt(x2*a2*il)+y*rr)*il-r1; }
float map(vec3 p){
  float d = kind<.5 ? length(p)-1. : kind<1.5 ? length(p)-.64 : kind<2.5 ? cone(p,normalize(F+U*1.15)*2.2,.88,.15) : length(p)-1.;
  float cut = kind>.5&&kind<1.5 ? .34 : .5;
  return max(d,-(dot(p,F)+cut)); }                      // 贴在脸上的那一面切平
vec3 nor(vec3 p){vec2 e=vec2(.004,0.);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
float box(vec2 q,vec2 c,vec2 s,float b){vec2 d=abs(q-c)-s;return 1.-smoothstep(-b,b,max(d.x,d.y));}
void main(){
  vec2 q=v*${SIZE.toFixed(1)}; float z=3.6,m=9.; vec3 p; bool hit=false;
  for(int i=0;i<70;i++){ p=vec3(q,z); float d=map(p); m=min(m,d); if(d<.0015){hit=true;break;} z-=d*.95; if(z<-2.)break; }
  float a = hit?1.:clamp(1.-m/px,0.,1.); if(a<=0.){gl_FragColor=vec4(0.);return;}
  if(!hit){ z=3.6; float best=9.; vec3 b=p; for(int i=0;i<50;i++){vec3 t=vec3(q,z);float d=map(t);if(d<best){best=d;b=t;} z-=max(d*.9,.02); if(z<-2.)break;} p=b; }
  vec3 n=nor(p),V=vec3(0.,0.,1.);
  vec3 L=normalize(vec3(side*.75,.8,.85)); float spark=0.;
  if(kind>2.5){                                         // 闪粉：每一小片朝不同方向
    vec3 g=p*15.,id=floor(g); vec3 best=id; float bd=9.;
    for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){vec3 c=id+vec3(float(i),float(j),float(k));float d=length(g-c-h3(c));if(d<bd){bd=d;best=c;}}
    vec3 t=normalize(n+(h3(best+7.)-.5)*1.15); spark=pow(max(dot(reflect(-L,t),V),0.),26.)*2.6+pow(max(dot(reflect(-normalize(vec3(-side,.1,.9)),t),V),0.),40.)*1.4; n=normalize(mix(n,t,.35));
  } else {                                              // 海绵的细孔
    vec3 c=floor(p*46.); n=normalize(n+(h3(c)-.5)*.018); }
  float dif=max(dot(n,L),0.), wrap=max((dot(n,L)+.45)/1.45,0.), fre=pow(1.-max(n.z,0.),3.);
  float back=smoothstep(-.5,.45,dot(p,F));              // 靠近脸的地方比较暗
  float self=1.; for(int i=1;i<5;i++){float t=float(i)*.16; self=min(self,.55+3.*map(p+L*t)/t);} self=clamp(self,.55,1.);
  vec3 red=vec3(.80,.018,.024);
  vec3 col=red*(.07+wrap*wrap*.42+dif*.66*self);
  col+=vec3(.42,.02,.015)*pow(1.-abs(dot(n,L)),3.)*.22;  // 光透过红色材料
  col+=vec3(.55,.20,.12)*max(-n.y,0.)*fre*.75;          // 下面皮肤的反光
  vec3 R=reflect(-V,n); vec2 w=R.xy/(1.+max(R.z,0.));
  float win=box(w,vec2(side*.34,.40),vec2(.115,.10),.03)*(1.-box(w,vec2(side*.34,.40),vec2(.008,.2),.006)*.5);
  float rim=box(w,vec2(-side*.70,.05),vec2(.05,.30),.06);
  float edge=smoothstep(.12,.42,n.z); win*=edge; rim*=edge;
  if(kind>2.5){win*=.25;rim*=.4;}
  col+=vec3(1.,.95,.92)*(win*.80+rim*.16+pow(max(dot(R,L),0.),14.)*.20+fre*.07);
  col+=vec3(1.,.72,.66)*spark;
  col*=mix(.38,1.,back)*lum; col=col/(1.+col*.12); col=pow(clamp(col,0.,1.),vec3(.4545));
  gl_FragColor=vec4(col*a,a); }`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; };
  const u = {};
  try {
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}')); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error('link'); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(p, 'a'), 2, gl.FLOAT, false, 0, 0);
    for (const n of ['F', 'U', 'kind', 'side', 'lum', 'px']) u[n] = gl.getUniformLocation(p, n);
  } catch (e) { console.warn(e); return { KINDS, draw: null }; }
  const unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
  function draw(ctx, n, k, kind) {
    if (gl.isContextLost()) return false;
    const r = n.r * k, side = (n.side ?? -.6) < 0 ? Math.min(-.35, n.side ?? -.6) : Math.max(.35, n.side), F = n.f || [0, 0, 1], up = n.u || [0, 1, 0];
    const s = Math.max(48, Math.min(1024, Math.ceil(r * SIZE * 2)));
    if (cv.width !== s) cv.width = cv.height = s;
    gl.viewport(0, 0, s, s); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform3fv(u.F, F); gl.uniform3fv(u.U, up); gl.uniform1f(u.kind, KINDS.indexOf(kind)); gl.uniform1f(u.side, side); gl.uniform1f(u.lum, (n.lum ?? 1) ** 1.6); gl.uniform1f(u.px, 2 * SIZE / s * 1.2);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    // 影子落在脸上
    const R = r * (kind === 'small' ? .64 : kind === 'point' ? .86 : 1);
    const shade = (x, y, rad, a) => { const q = ctx.createRadialGradient(x, y, rad * .3, x, y, rad); q.addColorStop(0, `rgba(40,8,4,${a})`); q.addColorStop(.55, `rgba(40,8,4,${a * .6})`); q.addColorStop(1, 'rgba(40,8,4,0)'); ctx.fillStyle = q; ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill(); };
    const bx = n.x - F[0] * R * .4, by = n.y + F[1] * R * .4;
    ctx.save(); if (!n.bare) shade(bx, by, R * 1.22, .55); if (!n.bare) shade(bx - side * R * .38, by + R * .36, R * 1.3, .5);
    ctx.imageSmoothingQuality = 'high'; ctx.drawImage(cv, n.x - r * SIZE, n.y - r * SIZE, r * SIZE * 2, r * SIZE * 2); ctx.restore();
    return true;
  }
  return { KINDS, draw, unit };
})();
