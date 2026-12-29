(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Kopfzeile + Text, der beim Scrollen aufleuchtet
const w=$('.words');let ws=[];
if(w){w.innerHTML=w.textContent.trim().split(/\s+/).map(x=>`<span>${x}</span>`).join(' ');ws=$$('span',w)}
let tick=0;const onS=()=>{tick=0;document.body.classList.toggle('scrolled',scrollY>40);
 if(w){const r=w.getBoundingClientRect(),p=(innerHeight*.88-r.top)/(r.height+innerHeight*.3);ws.forEach((e,i)=>{if(calm||p*ws.length>i)e.classList.add('on')})}};
addEventListener('scroll',()=>{tick||(tick=requestAnimationFrame(onS))},{passive:true});onS();
// Einblenden
const io='IntersectionObserver'in window&&new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
$$('.rv,.cal .days').forEach(e=>io?io.observe(e):e.classList.add('in'));
// Menü
const sh=$('.sheet');if(sh){$('.mbtn').onclick=()=>sh.showModal();$('.x',sh).onclick=()=>sh.close()}
// Tabs
$$('[role=tablist]').forEach(tl=>{const b=$$('[role=tab]',tl),th=$('.th',tl);
 const go=(i,an)=>{b.forEach((x,j)=>{const on=i==j;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;const p=document.getElementById(x.getAttribute('aria-controls'));p.hidden=!on;p.classList.toggle('sw',on&&an)});place()};
 const place=()=>{const a=$('[aria-selected=true]',tl);th.style.width=a.offsetWidth+'px';th.style.transform=`translateX(${a.offsetLeft}px)`};
 b.forEach((x,i)=>{x.onclick=()=>go(i,true);x.onkeydown=e=>{if(/Arrow(Left|Right)/.test(e.key)){const n=(i+1)%b.length;go(n,true);b[n].focus()}}});
 const h=()=>{const i=b.findIndex(x=>'#'+x.dataset.h===location.hash);if(i>=0){go(i,false);tl.scrollIntoView({block:'center'})}};
 go(0,false);h();addEventListener('hashchange',h);addEventListener('resize',place);document.fonts&&document.fonts.ready.then(place)});
// Akkordeon weich
$$('details.qa').forEach(d=>{const s=$('summary',d),a=$('.a',d);let an;
 s.addEventListener('click',e=>{if(calm||!d.animate)return;e.preventDefault();const st=d.offsetHeight,op=d.dataset.o?d.dataset.o=='1':d.open;an&&an.cancel();
  if(!op)d.open=true;const en=op?s.offsetHeight:s.offsetHeight+a.offsetHeight;d.dataset.o=op?'0':'1';d.style.overflow='hidden';
  an=d.animate({height:[st+'px',en+'px']},{duration:360,easing:'cubic-bezier(.2,.8,.2,1)'});an.onfinish=()=>{if(op)d.open=false;d.style.overflow=''}})});
// Slider + Lightbox
$$('[data-rail]').forEach(b=>b.onclick=()=>{const r=$('.rail');r.scrollBy({left:+b.dataset.rail*(r.firstElementChild.offsetWidth+18),behavior:calm?'auto':'smooth'})});
const lb=$('.lb');if(lb){const ph=$$('.ph'),im=$('img',lb);let i=0;const show=n=>{i=(n+ph.length)%ph.length;im.src=ph[i].dataset.full;im.alt=$('img',ph[i]).alt};
 ph.forEach((p,n)=>p.onclick=()=>{show(n);lb.showModal()});$('.x',lb).onclick=()=>lb.close();$('.p',lb).onclick=()=>show(i-1);$('.n',lb).onclick=()=>show(i+1);
 lb.onclick=e=>{if(e.target==lb)lb.close()};lb.onkeydown=e=>{if(e.key=='ArrowLeft')show(i-1);if(e.key=='ArrowRight')show(i+1)};
 let x0;lb.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(i+(d<0?1:-1))})}
// Formular (Netlify Forms)
const f=$('form[name=kontakt]');if(f){const bt=$('button',f),er=$('.err',f);bt.addEventListener('click',()=>f.classList.add('touched'));
 f.onsubmit=async e=>{e.preventDefault();er.hidden=true;const loc=/^(localhost|127\.0\.0\.1|.*\.github\.io)$/.test(location.hostname);bt.disabled=true;
  try{if(!loc){const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()});if(!r.ok)throw 0}
   const o=$('#ok');o.hidden=false;if(loc)$('.loc',o).hidden=false;f.hidden=true;o.focus()}catch(_){er.hidden=false;bt.disabled=false}}}
})();
