{
const $=i=>document.getElementById(i),all=s=>document.querySelectorAll(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('yr').textContent=new Date().getFullYear();
// Hero opening: start only once the photo is ready, so it always comes first
if(document.querySelector('.panel')){const panel=document.querySelector('.panel'),img=panel.querySelector('.me');
panel.querySelectorAll('h1 span').forEach((sp,k)=>{const t=[...sp.textContent];sp.innerHTML=t.map((c,i)=>`<i style="--n:${k?i:t.length-1-i};--d:${k?'-':''}110px">${c}</i>`).join('')});
const p=panel.querySelector('.bot p');p.innerHTML=p.textContent.split(' ').map((w,i)=>`<i style="--n:${i}">${w}</i>`).join(' ');
// The box stays empty for a moment, and the opening plays again whenever the visitor comes back to the top
const loaded=Promise.all([new Promise(r=>document.readyState==='complete'?r():addEventListener('load',r)),img.decode().catch(()=>{})]),ready=Promise.race([loaded,new Promise(r=>setTimeout(r,4000))]);
let timer=0,seen=false,first=true;
const play=()=>{clearTimeout(timer);if(!seen||document.hidden||panel.classList.contains('go'))return;ready.then(()=>{clearTimeout(timer);timer=setTimeout(()=>{if(seen&&!document.hidden){panel.classList.add('go');first=false}},calm?0:first?1200:500)})};
new IntersectionObserver(([e])=>{if(e.intersectionRatio>.3){seen=true;play()}else if(!e.isIntersecting){seen=false;clearTimeout(timer);if(!calm)panel.classList.remove('go')}},{threshold:[0,.31]}).observe(panel);
document.addEventListener('visibilitychange',play)}
// Menu
const nav=$('nav'),menu=$('menu'),setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);menu.textContent=o?'Close':'Menu'};
menu.onclick=()=>setMenu(!nav.classList.contains('open'));nav.onclick=()=>setMenu(false);
// Headings rise line by line, blocks fade in
if(!calm){const hs=[...all('h2,.h')];hs.forEach(h=>h.innerHTML=h.textContent.split(' ').map(w=>`<span class="w"><span>${w}</span></span>`).join(' '));
const lines=()=>hs.forEach(h=>{let top=null,l=-1;h.querySelectorAll('.w').forEach(w=>{if(w.offsetTop!==top){top=w.offsetTop;l++}w.firstChild.style.setProperty('--n',l)})});lines();addEventListener('resize',lines);document.fonts?.ready.then(lines)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.12});all('.rv').forEach(e=>io.observe(e));
// Focus list: a spotlight travels through the words on scroll
if(!calm&&$('spot')){const spot=$('spot');spot.innerHTML=spot.textContent.split(', ').map((w,i,a)=>`<span>${w}${i<a.length-1?',':''}</span>`).join(' ');const tw=[...spot.children];let sf=-3,last=0;
const step=t=>{const dt=Math.min(50,t-last)/16.7;last=t;const b=spot.getBoundingClientRect();if(b.top<innerHeight&&b.bottom>0){const f=(innerHeight*.5-b.top)/b.height*tw.length-.5;sf+=(Math.max(-2,Math.min(tw.length+1,f))-sf)*Math.min(1,.12*dt);tw.forEach((e,i)=>e.style.opacity=Math.max(.08,1-Math.max(0,Math.abs(i-sf)-.4)*.3).toFixed(3))}requestAnimationFrame(step)};requestAnimationFrame(step)}
// Screens gallery, one set for each project
if($('g')){
const g=$('g'),v=$('gv'),im=$('gi'),SETS={erp:['ERP System',30],lf:['Campus Lost & Found',3],hall:['Grand Hall Booking System',3]};let n=0,set='erp';
const file=(k,i)=>`images/${k}-${k==='erp'?String(i).padStart(2,'0'):i}.webp`;
const show=k=>{const[t,N]=SETS[set];n=(k+N)%N;im.src=file(set,n+1);im.alt=`${t} screen ${n+1}`;$('gc').textContent=`${n+1} / ${N}`};
const mode=m=>{const s=m==='s';v.hidden=s;im.hidden=!s;$('gn').hidden=!s;$('mv').setAttribute('aria-pressed',!s);$('ms').setAttribute('aria-pressed',s);if(s){v.pause();show(n)}else v.play().catch(()=>{})};
const openSet=(k,i=0,m='s')=>{set=k;n=i;$('gt').textContent=SETS[k][0];$('mv').hidden=$('ms').hidden=k!=='erp';g.setAttribute('aria-label',SETS[k][0]+' screens');g.showModal();mode(m)};
all('[data-open]').forEach(b=>b.onclick=()=>openSet(b.dataset.open,0,b.dataset.m||'s'));
$('mv').onclick=()=>mode('v');$('ms').onclick=()=>mode('s');$('pr').onclick=()=>show(n-1);$('nx').onclick=()=>show(n+1);
$('gx').onclick=()=>g.close();g.onclose=()=>v.pause();g.onclick=e=>{if(e.target===g)g.close()};
g.onkeydown=e=>{if(im.hidden)return;if(e.key==='ArrowLeft')show(n-1);if(e.key==='ArrowRight')show(n+1)};
// Curved wall of project screens: small in the middle, large at both sides
if($('wall')){
const wall=$('wall'),C=['','#d3121d'];
const pad='<div class="in win"><p>Notepad</p><p>File Edit Format View</p><p>Hello, world.</p><p>Written in Java,</p><p>installed like</p><p>a real app.</p></div>';
const list=['lf-1','hall-1','erp-6','n','lf-2','erp-15','hall-2','erp-4','lf-3','erp-1','hall-3','erp-18','n','erp-22'],tone={lf:'#0f4a40',hall:'#141c3d',erp:'#2b2d34',n:C[1]};
wall.innerHTML=list.map(k=>{const[p,i]=k.split('-');return`<div class="wc" data-k="${k}" style="--c:${tone[p]}">${p==='n'?pad:`<div class="in"><img src="${file(p,+i)}" alt="" draggable="false"></div>`}</div>`}).join('');
const cs=[...wall.children];
let W,D,step,h,off=0,vel=0,bend=calm?1:0,live=false,down=null,moved=0,hov=false,last=0;
const fit=()=>{W=wall.clientWidth;const m=W<700;step=m?W/2.9:W/7.4;D=W*.78;wall.style.perspective=D+'px';h=wall.clientHeight/(m?1.22:1.3);cs.forEach(c=>c.style.height=h+'px')};
const mag=X=>{const u=Math.min(1.7,Math.abs(X)/(W/2));return 1+bend*((.4+.9*u*u)-1)};
const draw=()=>{const L=cs.length*step,gap=W<700?4:6;cs.forEach((c,i)=>{let X=((i*step-off)%L+L)%L;if(X>L/2)X-=L;
if(Math.abs(X)>W/2+step*.6){c.style.visibility='hidden';return}
const a=X-step/2+gap,b=X+step/2-gap,ma=mag(a),mb=mag(b),xa=a/ma,xb=b/mb,za=D*(1-1/ma),zb=D*(1-1/mb),w=Math.hypot(xb-xa,zb-za);
c.style.visibility='';c.style.width=w+'px';c.style.transform=`translate(-50%,-50%) translate3d(${(xa+xb)/2}px,0,${(za+zb)/2}px) rotateY(${-Math.atan2(zb-za,xb-xa)}rad)`})};
const tick=t=>{if(!live)return;const dt=Math.min(50,t-last)/16.7;last=t;bend+=(1-bend)*.035*dt;
if(!down){off+=((calm?0:hov?.25:.9)+vel)*dt;vel*=.94**dt}draw();requestAnimationFrame(tick)};
fit();draw();addEventListener('resize',()=>{fit();draw()});
new IntersectionObserver(e=>{const on=e[0].isIntersecting;if(on&&!live){live=true;last=performance.now();requestAnimationFrame(tick)}else if(!on)live=false},{threshold:.15}).observe(wall);
wall.onpointerenter=e=>hov=e.pointerType==='mouse';wall.onpointerleave=()=>hov=false;
wall.onpointerdown=e=>{down={x:e.clientX,k:e.target.closest('.wc')?.dataset.k};moved=0;vel=0;wall.setPointerCapture(e.pointerId);wall.classList.add('drag')};
wall.onpointermove=e=>{if(!down)return;const d=e.clientX-down.x;down.x=e.clientX;moved+=Math.abs(d);off-=d;vel=-d*.6};
wall.onpointerup=()=>{const k=down?.k;down=null;wall.classList.remove('drag');if(moved<6&&k&&k!=='n'){const[p,i]=k.split('-');openSet(p,i-1)}};
wall.onpointercancel=()=>{down=null;wall.classList.remove('drag')};
}

}
// Contact form
if($('f'))$('f').onsubmit=async e=>{e.preventDefault();const f=e.target,st=$('st');st.textContent='Sending...';
try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});if(!r.ok)throw 0;f.reset();st.textContent='Thank you. Your message has been sent.'}
catch{st.textContent='The message could not be sent. Please email irfaanaley@gmail.com instead.'}};

// CV button: on a normal website the plain link downloads the file. Inside the Claude preview it has to go through its own save call.
if(window.claude?.use){let dl=null;const cv=fetch('Irfan-Ali-CV.pdf').then(r=>r.ok?r.blob():null).catch(()=>null);claude.use('downloads').then(d=>dl=d).catch(()=>{});
all('a[download]').forEach(a=>a.addEventListener('click',async e=>{if(!dl)return;e.preventDefault();const data=await cv;if(data)dl.save({filename:'Irfan-Ali-CV.pdf',data}).catch(()=>{})}))}
}
