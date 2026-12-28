/* 三种语言共用的工具：华文 zh、马来文 ms、英文 en。
   网页上的字：华文写在里面，马来文和英文写在 data-ms、data-en。
   程式里的字：TR('华文','Bahasa Melayu','English')，要改字，三个一起改。
   选过的语言会记住，大厅和每个游戏一起换。网址后面加 ?lang=ms 或 ?lang=en，可以直接开那种语言。 */
(()=>{
const ALL=['zh','ms','en'],KEY='jubi-lang',ok=x=>ALL.includes(x)?x:null;
const read=()=>{try{return ok(localStorage.getItem(KEY))}catch(e){return null}};
const url=new URL(location.href),asked=ok(url.searchParams.get('lang'));
let now=asked||read()||'zh';
if(asked)try{localStorage.setItem(KEY,asked);url.searchParams.delete('lang');history.replaceState(null,'',url)}catch(e){} // 记不住的话，就留在网址里
window.UILANG=now;
window.TR=(zh,ms,en)=>now==='ms'?ms:now==='en'?en:zh;
// 念出来的声音。很多机器没有马来语，就用很接近的印尼语
window.VOICE=u=>{u.lang=TR('zh-CN','ms-MY','en-US');if(now!=='zh')try{const V=speechSynthesis.getVoices(),f=k=>V.find(v=>v.lang.toLowerCase().startsWith(k)),v=now==='ms'?f('ms')||f('id'):f('en-us')||f('en');if(v){u.voice=v;u.lang=v.lang}}catch(e){}};
try{speechSynthesis.getVoices()}catch(e){} // 先叫一次，浏览器才会准备好

document.documentElement.lang=TR('zh-Hans','ms','en');
if(now!=='zh'){
  document.querySelectorAll(`[data-${now}]`).forEach(e=>{const s=e.dataset[now];if(e.tagName==='META')e.content=s;else e.innerHTML=s});
  document.querySelectorAll(`[data-${now}-label]`).forEach(e=>e.setAttribute('aria-label',e.getAttribute(`data-${now}-label`)));
}
// 右上角换语言的按钮，只在首页出现
const css=document.createElement('style');css.textContent='#langbar{display:flex;justify-content:flex-end;gap:6px;padding:10px 14px 6px;max-width:1080px;margin:auto}#langbar[hidden]{display:none}#langbar button{font:900 15px/1 "Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif;min-height:44px;min-width:44px;padding:0 13px;border:0;border-radius:14px;background:#fff;color:#2b1238;box-shadow:none;cursor:pointer}#langbar button[aria-pressed=true]{background:#2b1238;color:#fff}';document.head.append(css);
const bar=document.createElement('nav');bar.id='langbar';bar.setAttribute('aria-label','Language 语言 Bahasa');
bar.innerHTML=[['zh','华文'],['ms','Melayu'],['en','English']].map(([k,t])=>`<button data-k="${k}" lang="${k}" aria-pressed="${k===now}">${t}</button>`).join('');
bar.onclick=e=>{const k=e.target.dataset.k;if(!k||k===now)return;try{localStorage.setItem(KEY,k)}catch(e){}const u=new URL(location.href);u.searchParams.set('lang',k);location.replace(u)};
(document.querySelector('[data-langbar]')||document.body).prepend(bar);
const home=document.getElementById('home');
if(home)new MutationObserver(()=>bar.hidden=home.hidden).observe(home,{attributes:true,attributeFilter:['hidden']});
addEventListener('pageshow',e=>{const k=read();if(e.persisted&&k&&k!==now)location.reload()}); // 在游戏里换了语言再按返回
})();
