const menu=document.querySelector('button'),nav=document.querySelector('nav');
function toggleMenu(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',open);
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
nav.onclick=()=>toggleMenu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
const slider=document.querySelector('.slider'),range=slider.querySelector('input');
range.oninput=()=>{
 slider.style.setProperty('--split',range.value+'%');
 slider.style.setProperty('--offset',(range.value-50)*1.5+'px');
};
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(entry.isIntersecting){entry.target.classList.add('show');observer.unobserve(entry.target)}
}));
document.querySelectorAll('section').forEach(section=>observer.observe(section));
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
canvas.width=1280;canvas.height=551;
const particles=Array.from({length:105},()=>[Math.random()*345,Math.random()*551,1+Math.random()*2]);
function animate(t){
 ctx.clearRect(0,0,1280,551);
 particles.forEach(([x,y,r],i)=>{
 const hot=i%2,phase=(y+t*r*.018)%551;
 ctx.globalAlpha=Math.sin(phase*Math.PI/551)*.85;
 ctx.fillStyle=ctx.shadowColor=hot?'#ff692b':'#ffedaf';
 ctx.shadowBlur=9;
 ctx.beginPath();
 ctx.ellipse((hot?x:1280-x)+10*Math.sin(t*.001+y),551-phase,r*.55,hot?r*2:r*.6,.55,0,Math.PI*2);
 ctx.fill();
 });
 requestAnimationFrame(animate);
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(animate);
observer.observe(document.querySelector('footer'));
document.querySelectorAll('article,.voices a,.row,details').forEach(el=>{
 el.style.setProperty('--delay',Array.from(el.parentNode.children).indexOf(el)*.065+'s');
});
const rail=document.querySelector('.rail');
const choices=[...rail.querySelectorAll('[data-hue]')];
let active=-1;
function preview(index){
 active=(index+choices.length)%choices.length;
 const chosen=choices[active];
 choices.forEach(btn=>btn.setAttribute('aria-pressed',btn===chosen));
 const list=chosen.parentElement;
 list.scrollLeft+=chosen.getBoundingClientRect().left-list.getBoundingClientRect().left-(list.clientWidth-chosen.offsetWidth)/2;
 const themes=document.querySelector('#themes');
 themes.style.setProperty('--hue',chosen.dataset.hue+'deg');
 themes.querySelectorAll('img').forEach(img=>img.style.filter=active===2?'grayscale(1)':'');
}
choices.forEach((btn,i)=>btn.onclick=()=>preview(i));
rail.firstElementChild.onclick=()=>preview(active<0?-1:active-1);
rail.lastElementChild.onclick=()=>preview(active+1);
