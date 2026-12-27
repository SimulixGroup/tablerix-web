(()=>{const C=document.getElementById('car');if(!C)return;const T=C.querySelector('.car-track'),S=[...C.querySelectorAll('.car-slide')],D=C.querySelector('.car-dots'),B=C.querySelector('.car-bar');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,MS=5000;let i=0,tm=null,paused=false;C.style.setProperty('--car-t',MS+'ms');
S.forEach((s,k)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Ver diapositiva '+(k+1));b.onclick=()=>{go(k);restart()};D.appendChild(b)});
const dots=[...D.children];
function go(k){i=(k+S.length)%S.length;T.style.transform='translateX('+(-100*i)+'%)';S.forEach((s,n)=>{s.classList.toggle('on',n===i);s.setAttribute('aria-hidden',n!==i)});dots.forEach((d,n)=>d.setAttribute('aria-current',n===i))}
function restart(){clearTimeout(tm);C.classList.remove('run');if(RM||paused)return;void B.offsetWidth;C.classList.add('run');tm=setTimeout(()=>{go(i+1);restart()},MS)}
C.querySelector('.car-prev').onclick=()=>{go(i-1);restart()};C.querySelector('.car-next').onclick=()=>{go(i+1);restart()};
const pause=v=>{paused=v;restart()};C.addEventListener('mouseenter',()=>pause(true));C.addEventListener('mouseleave',()=>pause(false));C.addEventListener('focusin',()=>pause(true));C.addEventListener('focusout',()=>pause(false));
document.addEventListener('visibilitychange',()=>pause(document.hidden));
let x0=null;C.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});C.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){go(i+(dx<0?1:-1));restart()}x0=null});
go(0);restart()})();
/* pestañas: cada una tiene su enlace (#nombre) y funciona con flechas del teclado */
document.querySelectorAll('.tabs').forEach(box=>{
  const list=box.querySelector('.tablist'),tabs=[...list.querySelectorAll('button')],vertical=()=>getComputedStyle(list).display==='grid';
  const name=t=>t.dataset.tab;
  function show(t){tabs.forEach(b=>{const on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).classList.toggle('on',on)});
    if(!vertical())list.scrollLeft=t.offsetLeft-list.offsetLeft-20}
  function pick(t){show(t);history.replaceState(null,'','#'+name(t))}
  function fromHash(){const t=tabs.find(b=>'#'+name(b)===location.hash);if(t)show(t)}
  tabs.forEach((t,i)=>{t.onclick=()=>pick(t);t.onkeydown=e=>{
    const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];let n=d&&tabs[(i+d+tabs.length)%tabs.length];
    if(e.key==='Home')n=tabs[0];if(e.key==='End')n=tabs[tabs.length-1];
    if(n){e.preventDefault();pick(n);n.focus()}}});
  addEventListener('hashchange',fromHash);fromHash();
});
