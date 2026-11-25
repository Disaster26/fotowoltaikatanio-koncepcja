// menu mobilne
const bg=document.querySelector('.burger'),mob=document.querySelector('.mob');
bg.addEventListener('click',()=>{const o=mob.classList.toggle('otw');bg.setAttribute('aria-expanded',o)});
mob.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mob.classList.remove('otw');bg.setAttribute('aria-expanded',false)}));
// realizacje: przeciąganie myszą i strzałki
const tor=document.getElementById('tor');
let x0=0,s0=0,ciag=false,ruch=0;
tor.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;ciag=true;ruch=0;x0=e.clientX;s0=tor.scrollLeft});
window.addEventListener('pointermove',e=>{if(!ciag)return;const d=e.clientX-x0;ruch=Math.abs(d);if(ruch>4)tor.classList.add('ciag');tor.scrollLeft=s0-d});
window.addEventListener('pointerup',()=>{if(!ciag)return;ciag=false;tor.classList.remove('ciag');const k=tor.querySelector('.real').offsetWidth+24;tor.scrollTo({left:Math.round(tor.scrollLeft/k)*k,behavior:'smooth'})});
document.querySelectorAll('.strz button').forEach(b=>b.addEventListener('click',()=>{const k=tor.querySelector('.real').offsetWidth+24;tor.scrollBy({left:k*b.dataset.k,behavior:'smooth'})}));
// formularz pokazowy
document.getElementById('form').addEventListener('submit',e=>{e.preventDefault();const i=document.getElementById('info');i.hidden=false;i.scrollIntoView({block:'nearest',behavior:'smooth'})});
