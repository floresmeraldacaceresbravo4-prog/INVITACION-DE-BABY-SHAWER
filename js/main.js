const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const slides=$$('.slide'),btns=$$('#menu button'),music=$('#music'),snd=$('#sound');let cur=0,timer;
const DUR=[8000,0,8000,9000,9000,14000,12000,12000]; // tiempo de cada pantalla (ms): pasan solas
const EVENTO=new Date(2027,2,20,16,0,0); // 20 de marzo 2027, 4:00 p. m.

function go(i){cur=(i+slides.length)%slides.length;slides.forEach((s,k)=>s.classList.toggle('active',k===cur));
 btns.forEach((b,k)=>b.classList.toggle('on',k===cur));btns[cur].scrollIntoView({inline:'center',block:'nearest'});
 const id=slides[cur].id;if(id==='mensaje')typeText();FX.show(3);
 const ms=id==='mensaje'?$('.type').dataset.text.length*40+4000:DUR[cur];
 clearTimeout(timer);$('#menu').style.setProperty('--d',ms+'ms');timer=setTimeout(()=>go(cur+1),ms)}
btns.forEach((b,k)=>b.onclick=()=>go(k));

// Abrir invitación
let abierta=0;
function abrir(){if(abierta)return;abierta=1;$('#intro').classList.add('open');FX.show(8);FX.auto(1);play();go(0)}
$('.seal').onclick=abrir;
setTimeout(abrir,2000); // se abre sola a los 2 segundos$('.seal').onkeydown=e=>(e.key==='Enter'||e.key===' ')&&abrir();

// Música
function play(){const p=music.play();if(p&&p.then)p.then(ok).catch(()=>{snd.classList.add('muted');$('#tapmusic').classList.add('show')})}
function ok(){snd.classList.add('playing');snd.classList.remove('muted');$('#tapmusic').classList.remove('show')}
// Desbloqueo: el navegador permite el sonido con el primer toque, clic o tecla
['pointerdown','touchend','click','keydown'].forEach(ev=>addEventListener(ev,e=>{if(music.paused&&!snd.dataset.off&&e.target!==snd)play()},{capture:true}));
snd.onclick=()=>{if(music.paused){delete snd.dataset.off;play()}else{music.pause();snd.dataset.off=1;snd.classList.remove('playing');snd.classList.add('muted')}};

// Deslizar / teclado / rueda (sin scroll)
let sx=0,sy=0;addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;
 if(Math.max(Math.abs(dx),Math.abs(dy))>50&&!e.target.closest('#menu,.map'))go(cur+((Math.abs(dx)>Math.abs(dy)?dx:dy)<0?1:-1))});
let lock=0;addEventListener('wheel',e=>{if(lock||Math.abs(e.deltaY)<20)return;lock=1;go(cur+(e.deltaY>0?1:-1));setTimeout(()=>lock=0,900)},{passive:true});
addEventListener('keydown',e=>{if(['ArrowRight','ArrowDown'].includes(e.key))go(cur+1);if(['ArrowLeft','ArrowUp'].includes(e.key))go(cur-1)});

// Toque en pantalla = fuego artificial
addEventListener('click',e=>{if(!e.target.closest('button,a,.seal,iframe'))FX.burst(e.clientX,e.clientY,'#b65cff')});

// Texto máquina de escribir
let typing;function typeText(){const el=$('.type'),t=el.dataset.text.replace(/\|/g,'\n\n');clearInterval(typing);el.textContent='';let i=0;
 typing=setInterval(()=>{el.textContent=t.slice(0,++i);if(i>=t.length)clearInterval(typing)},40)}

// Cuenta regresiva
function count(){let d=EVENTO-new Date();if(d<0){$('#count').innerHTML='<div><b>¡Hoy!</b><small>es el día</small></div>';return}
 const u=[['Días',864e5],['Horas',36e5],['Min',6e4],['Seg',1e3]];$('#count').innerHTML=u.map(([n,ms])=>{const v=Math.floor(d/ms);d%=ms;return`<div><b>${v}</b><small>${n}</small></div>`}).join('')}
count();setInterval(count,1000);

// Compartir
$('#share').onclick=async()=>{const data={title:'Baby Shower · Valentina',text:'Te invitamos al baby shower de Valentina 🦋',url:location.href};
 if(navigator.share)try{await navigator.share(data)}catch{}else open('https://wa.me/?text='+encodeURIComponent(data.text+' '+data.url))};

// Rosas con brillo en las esquinas
$$('.roses').forEach(b=>b.innerHTML='<svg viewBox="0 0 200 200"><use href="#leaf" x="70" y="120" width="80" height="40" transform="rotate(35 110 140)"/><use href="#leaf" x="110" y="20" width="70" height="35" transform="rotate(-20 145 37)"/><use href="#rose" x="-5" y="-5" width="120" height="120"/><use href="#rose" x="95" y="35" width="80" height="80"/><use href="#rose" x="30" y="100" width="70" height="70"/></svg>');

// Mariposas que vuelan por la pantalla
for(let i=0;i<5;i++){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 100 80');s.setAttribute('class','fly');
 s.innerHTML='<use href="#bfly"/>';document.body.appendChild(s);
 const mover=()=>{s.style.transition='left 9s ease-in-out, top 9s ease-in-out';s.style.left=Math.random()*90+'vw';s.style.top=Math.random()*80+'vh'};
 s.style.left=Math.random()*90+'vw';s.style.top=Math.random()*80+'vh';setTimeout(mover,100);setInterval(mover,9000)}
