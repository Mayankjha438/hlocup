const FLAVOURS={
Elaichi:{tag:"Cardamom twist · 60 ml",img:"images/elaichi.webp",pos:"68% 58%",desc:"Our Elaichi edible biscuit cup brings a gentle cardamom warmth to every sip. Drink your chai or coffee, then eat the crunchy cup — no waste left behind.",details:["60 ml edible biscuit cup","Elaichi flavour","Plain inside · No coating","Best for chai & coffee","Drink it · Eat it · No waste"]},
Plain:{tag:"The original · 60 ml",img:"images/plain.webp",pos:"32% 62%",desc:"The original HLOCUP. A golden plain biscuit cup with a clean, simple taste that goes with everything. Finish your drink, then enjoy the cup as your snack.",details:["60 ml edible biscuit cup","Plain flavour","Plain inside · No coating","Best for chai & coffee","Drink it · Eat it · No waste"]},
Chocolate:{tag:"For sweet moments · 60 ml",img:"images/chocolate.webp",pos:"62% 58%",desc:"Our Chocolate edible biscuit cup is for coffee lovers and sweet-tooth moments. Sip your drink, then eat the crisp chocolatey cup — drink it, eat it, no waste.",details:["60 ml edible biscuit cup","Chocolate flavour","Best for coffee & chai","Crisp biscuit, rich chocolate taste","Drink it · Eat it · No waste"]}};
let angle=0,auto=true,drag=null;
function apply(){const n=Math.round(((angle%360)+360)%360);document.getElementById('mImg').style.transform=`perspective(900px) rotateY(${angle}deg) scale(1.22)`;document.getElementById('deg').textContent=n+'°';document.getElementById('range').value=n}
function openFlavour(name){const f=FLAVOURS[name];document.getElementById('mTag').textContent=f.tag;
document.getElementById('mTitle').innerHTML=name+' <span class="italic text-[var(--accent)]">flavour</span>';
document.getElementById('mDesc').textContent=f.desc;const img=document.getElementById('mImg');img.src=f.img;img.style.objectPosition=f.pos;
document.getElementById('mDetails').innerHTML=f.details.map(d=>'<li>✓&nbsp; '+d+'</li>').join('');
const wa=document.getElementById('mWa');wa.textContent='💬 Ask about '+name+' on WhatsApp';
wa.href='https://wa.me/918777206044?text='+encodeURIComponent('Hi HLOCUP, I want to ask about '+name+' flavour edible cup');
document.getElementById('modal').classList.remove('hidden');angle=0;auto=true;document.getElementById('playBtn').textContent='⏸';apply()}
function closeModal(){document.getElementById('modal').classList.add('hidden')}
function rotateBy(d){auto=false;document.getElementById('playBtn').textContent='▶';angle+=d;apply()}
function setAngle(v){auto=false;document.getElementById('playBtn').textContent='▶';angle=+v;apply()}
function toggleAuto(){auto=!auto;document.getElementById('playBtn').textContent=auto?'⏸':'▶'}
setInterval(()=>{if(auto&&!drag&&!document.getElementById('modal').classList.contains('hidden')){angle+=0.7;apply()}},30);
const view=document.getElementById('view360');
view.addEventListener('pointerdown',e=>{drag={x:e.clientX,rot:angle};auto=false;document.getElementById('playBtn').textContent='▶';view.setPointerCapture(e.pointerId)});
view.addEventListener('pointermove',e=>{if(drag){angle=drag.rot+(e.clientX-drag.x)*0.9;apply()}});
view.addEventListener('pointerup',()=>drag=null);view.addEventListener('pointercancel',()=>drag=null);
function sendEnquiry(e){e.preventDefault();const t=`Hi HLOCUP, I am ${fName.value}. Phone: ${fPhone.value}. I run a ${fType.value}. ${fMsg.value}`;
window.open('https://wa.me/918777206044?text='+encodeURIComponent(t),'_blank')}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));