// Fuegos artificiales + destellos + pétalos en canvas
const FX=(()=>{const c=document.getElementById('fx'),x=c.getContext('2d');let W,H,D=Math.min(devicePixelRatio||1,2),P=[],R=[],S=[],auto=0;
const COL=['#b65cff','#e0b3ff','#ffffff','#ff7fc4','#d9a8ff','#9b5cf6'];
function size(){W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0)}size();addEventListener('resize',size);
for(let i=0;i<45;i++)S.push({x:Math.random(),y:Math.random(),r:Math.random()*2+.5,p:Math.random()*6,petal:i<14});
function launch(tx){R.push({x:tx??W*(.2+Math.random()*.6),y:H,vy:-(H*.012+Math.random()*3),ty:H*(.15+Math.random()*.3),c:COL[Math.random()*COL.length|0]})}
function burst(px,py,col){const n=70+Math.random()*40|0,heart=Math.random()<.25;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;let vx,vy;
 if(heart){vx=16*Math.sin(a)**3/6;vy=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/6}else{const s=Math.random()*5+1;vx=Math.cos(a)*s;vy=Math.sin(a)*s}
 P.push({x:px,y:py,vx,vy,l:1,c:Math.random()<.3?'#fff':col})}}
function show(n=6){for(let i=0;i<n;i++)setTimeout(()=>launch(),i*260)}
function loop(){x.clearRect(0,0,W,H);const t=performance.now()/1000;
 for(const s of S){if(s.petal){s.y+=.0008;s.x+=Math.sin(t+s.p)*.0006;if(s.y>1.05)s.y=-.05;x.save();x.translate(s.x*W,s.y*H);x.rotate(t+s.p);x.fillStyle='rgba(200,150,255,.55)';x.beginPath();x.ellipse(0,0,7,4,0,0,7);x.fill();x.restore()}
 else{const a=.4+.6*Math.abs(Math.sin(t*1.5+s.p));x.fillStyle=`rgba(255,255,255,${a})`;x.shadowBlur=10;x.shadowColor='#fff';x.beginPath();x.arc(s.x*W,s.y*H,s.r,0,7);x.fill();x.shadowBlur=0}}
 x.globalCompositeOperation='lighter';
 for(let i=R.length;i--;){const r=R[i];r.y+=r.vy;r.vy*=.99;x.fillStyle=r.c;x.beginPath();x.arc(r.x,r.y,2.5,0,7);x.fill();
  for(let k=0;k<2;k++)P.push({x:r.x,y:r.y,vx:(Math.random()-.5),vy:1,l:.5,c:'#efd9ff',trail:1});if(r.y<=r.ty){burst(r.x,r.y,r.c);R.splice(i,1)}}
 for(let i=P.length;i--;){const p=P[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.vx*=.985;p.l-=p.trail?.04:.011;if(p.l<=0){P.splice(i,1);continue}
  x.globalAlpha=p.l;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.trail?1.2:2,0,7);x.fill()}
 x.globalAlpha=1;x.globalCompositeOperation='source-over';
 if(auto&&Math.random()<.012)launch();requestAnimationFrame(loop)}
loop();return{show,launch,burst,auto:v=>auto=v}})();
