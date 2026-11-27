// menu mobilne
const bg=document.querySelector('.burger'),mob=document.querySelector('.mob');
bg.addEventListener('click',()=>{const o=mob.classList.toggle('otw');bg.setAttribute('aria-expanded',o)});
mob.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mob.classList.remove('otw');bg.setAttribute('aria-expanded',false)}));
// realizacje na głównej: przeciąganie myszą, strzałki, klik w kadr
const tor=document.getElementById('tor');
if(tor){
 let x0=0,s0=0,ciag=false,ruch=0;
 tor.addEventListener('pointerdown',e=>{ruch=0;if(e.pointerType!=='mouse')return;ciag=true;x0=e.clientX;s0=tor.scrollLeft});
 window.addEventListener('pointermove',e=>{if(!ciag)return;const d=e.clientX-x0;ruch=Math.max(ruch,Math.abs(d));if(ruch>4)tor.classList.add('ciag');tor.scrollLeft=s0-d});
 window.addEventListener('pointerup',()=>{if(!ciag)return;ciag=false;tor.classList.remove('ciag');const k=tor.querySelector('.real').offsetWidth+24;tor.scrollTo({left:Math.round(tor.scrollLeft/k)*k,behavior:'smooth'})});
 document.querySelectorAll('.strz button').forEach(b=>b.addEventListener('click',()=>{const k=tor.querySelector('.real').offsetWidth+24;tor.scrollBy({left:k*b.dataset.k,behavior:'smooth'})}));
 tor.querySelectorAll('.real[data-link] .kadr').forEach(k=>{k.style.cursor='pointer';k.addEventListener('click',()=>{if(ruch<6)location.href=k.parentNode.dataset.link})});
}
// formularz pokazowy
const form=document.getElementById('form');
if(form)form.addEventListener('submit',e=>{e.preventDefault();const i=document.getElementById('info');i.hidden=false;i.scrollIntoView({block:'nearest',behavior:'smooth'})});
// galeria: powiększenie, strzałki, klawiatura, przesuwanie palcem
const lb=document.getElementById('lb'),gal=[...document.querySelectorAll('.galeria button')];
if(lb&&gal.length){
 const im=lb.querySelector('img'),licz=lb.querySelector('.licz');let n=0,tx=null;
 const pokaz=i=>{n=(i+gal.length)%gal.length;const b=gal[n];im.src=b.dataset.duze;im.alt=b.querySelector('img').alt;licz.textContent=(n+1)+' / '+gal.length};
 const zamknij=()=>{lb.classList.remove('otw');lb.setAttribute('aria-hidden','true');document.body.style.overflow='';gal[n].focus()};
 gal.forEach((b,i)=>b.addEventListener('click',()=>{pokaz(i);lb.classList.add('otw');lb.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';lb.querySelector('.zam').focus()}));
 lb.querySelector('.zam').addEventListener('click',zamknij);
 lb.querySelector('.pop').addEventListener('click',()=>pokaz(n-1));
 lb.querySelector('.nast').addEventListener('click',()=>pokaz(n+1));
 lb.addEventListener('click',e=>{if(e.target===lb)zamknij()});
 document.addEventListener('keydown',e=>{if(!lb.classList.contains('otw'))return;if(e.key==='Escape')zamknij();if(e.key==='ArrowLeft')pokaz(n-1);if(e.key==='ArrowRight')pokaz(n+1)});
 lb.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
 lb.addEventListener('touchend',e=>{if(tx===null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>40)pokaz(n+(d<0?1:-1));tx=null});
}
// mapa Google ładowana przy przewinięciu
document.querySelectorAll('[data-mapa]').forEach(m=>{
 const wstaw=()=>{const f=document.createElement('iframe');f.className='mapa';f.title='Mapa - Poznań i Wielkopolska';f.src=m.dataset.mapa;f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';m.replaceWith(f)};
 if('IntersectionObserver' in window){const o=new IntersectionObserver(w=>{if(w[0].isIntersecting){o.disconnect();wstaw()}},{rootMargin:'300px'});o.observe(m)}else wstaw();
});
// baner cookies
const ck=document.getElementById('cookies');
if(ck)ck.querySelectorAll('[data-zgoda]').forEach(b=>b.addEventListener('click',()=>{try{localStorage.setItem('zgoda',b.dataset.zgoda)}catch(e){}ck.hidden=true}));
