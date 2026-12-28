/* 站远了脸很小，认脸工具会找不到。
   所以找不到时，自动换「中间一块」「拉近一点」「整个画面」轮流找；找到了就停在那里。
   grab：把要找的那一块画到小画布；fix：把找到的点换算回整个画面。 */
function Zone(){
  let i=0,miss=0,most=0,less=0,z=[0,0,1,1];
  const list=(w,h)=>{const s=Math.min(w,h),sq=(k,cy)=>{const a=s*k/w,b=s*k/h;return[.5-a/2,Math.max(0,Math.min(1-b,cy-b/2)),a,b]},full=[0,0,1,1];
    return h>w*1.25?[sq(1,.42),full,sq(.6,.42),sq(.6,.6)]:w>h*1.25?[full,sq(1,.5),sq(.65,.45)]:[full,sq(.62,.42),sq(.62,.6)]};
  return{
    reset(){i=miss=most=less=0},
    grab(v,x,y,w,h,c,g,max=640){const L=list(w,h);z=L[i%L.length];const W=w*z[2],H=h*z[3],k=Math.min(1,max/Math.max(W,H)),a=Math.round(W*k),b=Math.round(H*k);
      if(c.width!==a||c.height!==b){c.width=a;c.height=b}g.drawImage(v,x+w*z[0],y+h*z[1],W,H,0,0,a,b)},
    fix(F){F=(F||[]).filter(m=>m&&m.length>=468); // 人多时偶尔会来一张空的脸，丢掉
      const n=F.length,now=performance.now();
      if(n>=most){most=n;less=now}
      if(n){miss=0;if(n<most&&now-less>1200){i++;less=now;most--}}else if(++miss>3){i++;miss=0;less=now}
      // 画布左右没有反过来，所以直接换算
      return F.map(m=>m.map(p=>({x:z[0]+p.x*z[2],y:z[1]+p.y*z[3]})))}
  };
}
