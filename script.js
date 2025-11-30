const observer=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('[data-reveal]').forEach(el=>observer.observe(el));
const bgObserver=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;const url=el.getAttribute('data-bg');const webp=url?url.replace(/\.jpg$|\.png$/i,'.webp'):null;const applyBg=(src)=>{el.style.backgroundImage=`url('${src}')`;el.style.backgroundSize='cover';el.style.backgroundPosition='center'};if(webp){const test=new Image();test.src=webp;test.loading='lazy';test.onload=()=>applyBg(webp);test.onerror=()=>url&&applyBg(url)}else if(url){applyBg(url)}bgObserver.unobserve(el)})},{threshold:.1});
document.querySelectorAll('.item').forEach(el=>bgObserver.observe(el));
function drawBenefitLines(){const wrap=document.querySelector('.benefits-wrap');const svg=wrap.querySelector('.lines');const rose=wrap.querySelector('.rose');const points=[...wrap.querySelectorAll('.point')];if(!svg)return;const r=wrap.getBoundingClientRect();svg.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);svg.innerHTML='';const rc=rose.getBoundingClientRect();const cx=rc.left-r.left+rc.width/2;const cy=rc.top-r.top+rc.height/2;const isMobile=window.matchMedia('(max-width: 640px)').matches;const shrinkFactor=isMobile?0.5:0.35;points.forEach(p=>{const pc=p.getBoundingClientRect();const px=pc.left-r.left+pc.width/2;const py=pc.top-r.top+pc.height/2;const angle=Math.atan2(py-cy,px-cx);const shrink=rc.width*shrinkFactor;const sx=cx+Math.cos(angle)*shrink;const sy=cy+Math.sin(angle)*shrink;const line=document.createElementNS('http://www.w3.org/2000/svg','line');line.setAttribute('x1',sx);line.setAttribute('y1',sy);line.setAttribute('x2',px);line.setAttribute('y2',py);line.setAttribute('stroke','rgba(224,224,224,.8)');line.setAttribute('stroke-width','0.8');svg.appendChild(line)});} 
window.addEventListener('load',drawBenefitLines);
window.addEventListener('resize',drawBenefitLines);
const navToggle=document.querySelector('.nav-toggle');
const menu=document.querySelector('.menu');
if(navToggle&&menu){
  navToggle.addEventListener('click',()=>{menu.classList.toggle('open')});
  document.addEventListener('click',(e)=>{const t=e.target;const open=menu.classList.contains('open');if(!open)return;const insideMenu=t.closest('.menu');const insideToggle=t.closest('.nav-toggle');if(!insideMenu&&!insideToggle){menu.classList.remove('open')}});
  document.addEventListener('keydown',(e)=>{if(e.key==='Escape'){menu.classList.remove('open')}});
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open')}));
}
const hero=document.querySelector('.hero');
const contact=document.querySelector('.contact');
let lastY=0, ticking=false;
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function onScroll(){if(reduceMotion)return;lastY=window.scrollY;if(!ticking){requestAnimationFrame(()=>{const offset=lastY*0.1;const base=window.innerWidth>=1024?20:50;hero&&hero.style.setProperty('background-position',`50% calc(${base}% + ${offset}px)`);ticking=false});ticking=true}}
window.addEventListener('scroll',onScroll,{passive:true});

const catalogItems=[...document.querySelectorAll('.catalog-grid .item')];
catalogItems.forEach((el,i)=>{el.style.transitionDelay=`${i*80}ms`});
const benefitPoints=[...document.querySelectorAll('.benefits-wrap .point')];
benefitPoints.forEach((el,i)=>{el.style.transitionDelay=`${i*70}ms`});

function initSignatureCarousel(){const scroller=document.querySelector('.signature-scroller');if(!scroller)return;const items=[...scroller.querySelectorAll('.sig-item')];const signature=document.getElementById('signature');const isMobile=window.matchMedia('(max-width: 640px)').matches;let index=0;let startX=null;let deltaX=0;if(isMobile){const controls=document.createElement('div');controls.className='sig-controls';items.forEach((_,i)=>{const dot=document.createElement('button');dot.type='button';dot.className='sig-dot'+(i===0?' active':'');dot.addEventListener('click',()=>{index=i;update()});controls.appendChild(dot)});signature.appendChild(controls);function update(){const dots=[...controls.querySelectorAll('.sig-dot')];dots.forEach((d,i)=>d.classList.toggle('active',i===index));const target=items[index];scroller.scrollTo({left:target.offsetLeft,behavior:'smooth'})}scroller.addEventListener('touchstart',(e)=>{startX=e.touches[0].clientX;deltaX=0},{passive:true});scroller.addEventListener('touchmove',(e)=>{if(startX!==null){deltaX=e.touches[0].clientX-startX}},{passive:true});scroller.addEventListener('touchend',()=>{if(startX!==null){if(Math.abs(deltaX)>40){index=deltaX<0?Math.min(index+1,items.length-1):Math.max(index-1,0);update()}startX=null}},{passive:true});window.addEventListener('resize',()=>{if(window.matchMedia('(max-width: 640px)').matches){update()}});update()}}
window.addEventListener('load',initSignatureCarousel);

const contactImgPath='assets/contact-rose.jpg';
if(contact){const img=new Image();img.src=contactImgPath;img.loading='lazy';img.onload=()=>{contact.classList.add('has-bg');contact.style.backgroundImage=`linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url('${contactImgPath}')`;}} 
function drawBenefitLines(){const wrap=document.querySelector('.benefits-wrap');const svg=wrap.querySelector('.lines');const rose=wrap.querySelector('.rose');const points=[...wrap.querySelectorAll('.point')];if(!svg)return;const r=wrap.getBoundingClientRect();svg.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);svg.innerHTML='';const rc=rose.getBoundingClientRect();const cx=rc.left-r.left+rc.width/2;const cy=rc.top-r.top+rc.height/2;points.forEach(p=>{const pc=p.getBoundingClientRect();const px=pc.left-r.left+pc.width/2;const py=pc.top-r.top+pc.height/2;const angle=Math.atan2(py-cy,px-cx);const shrink=rc.width*0.4;const sx=cx+Math.cos(angle)*shrink;const sy=cy+Math.sin(angle)*shrink;const line=document.createElementNS('http://www.w3.org/2000/svg','line');line.setAttribute('x1',sx);line.setAttribute('y1',sy);line.setAttribute('x2',px);line.setAttribute('y2',py);line.setAttribute('stroke','rgba(58,111,94,.35)');line.setAttribute('stroke-width','1');svg.appendChild(line)});} 
window.addEventListener('load',drawBenefitLines);
window.addEventListener('resize',drawBenefitLines);
