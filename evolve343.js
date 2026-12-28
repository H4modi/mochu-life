p.xp??={};p.style??={};p.perfects??=0
tools.push('Eclipse • Gravity','Tempest • Wind');speed.push(.31,.17);power.push(6,2)
const levels=[0,50,200,500,1000],colors=['','#72f6ff','#ff9ee7','#ffe263','#c09aff']
function stage(i=p.pet){return levels.filter(n=>n<=(p.xp[i]||0)).length}
function unlockGear(i){if(!p.tools.includes(i)){p.tools.push(i);pop(tools[i].split(' ')[0]+' unlocked!', '#ffde78')}}
function grow(){
 let old=stage();p.xp[p.pet]=(p.xp[p.pet]||0)+1
 if(stage()!=old)pop('STAGE '+stage()+'!',colors[stage()-1])
 if(depth>=300)unlockGear(6)
}
function styleMenu(){
 let s=p.style[p.pet]??=[0,0,0],n=stage()
 show('<small>'+pets[p.pet]+' • STAGE '+n+'/5</small><p>'+(p.xp[p.pet]||0)+(n===5?' • MAX':' / '+levels[n]+' floors')+'</p><canvas id=look width=460 height=420 style="width:80%;height:auto;margin:auto"></canvas>'+[['No hat','Cap','Crown'],['Bare','Shades','Visor'],['No wings','Angel','Bat']].map((a,k)=>'<nav>'+a.map((v,i)=>'<button class="'+(s[k]===i?'yellow':'')+'" onclick="dress('+k+','+i+')">'+v+'</button>').join('')+'</nav>').join('')+'<button onclick="locker(0)">Heroes</button><button class=yellow onclick="panel.close()">Done</button>')
 let g=$('look').getContext('2d');g.translate(230,405);g.scale(1.85,1.85);costume(g,true);g.drawImage(pics[p.pet],-106,-205,212,212);costume(g,false)
}
function dress(k,i){p.style[p.pet][k]=i;save();styleMenu()}
function costume(g,behind){
 let [hat,lens,wings]=p.style[p.pet]||[],n=stage(),c=colors[n-1]
 g.save()
 function path(s,f){g.fillStyle=f;g.fill(new Path2D(s))}
 function disk(x,y,r,f){g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
 if(behind){
 if(n>1){g.shadowColor=c;g.shadowBlur=15;disk(0,-97,83,c+'70');g.shadowBlur=0}
 for(let j of [-1,1]){g.save();g.scale(j,1);g.translate(38,-58);g.rotate(.11*Math.sin(time*5))
 if(wings===1)path('M0 0Q18 -32 75 -54Q73 -27 53 -24L69 -23Q56 0 39 0L54 4Q34 24 0 11','#e6fbff')
 if(wings===2)path('M0 0Q30 -47 75 -49Q52 -24 76 3Q48 -9 50 16Q24 2 12 23Z','#773dc1')
 g.restore()}
 if(n>=3)for(let i=0;i<10;i++){let a=i*TAU/10+time;disk(Math.cos(a)*90,-95+Math.sin(a)*79,2.8,c)}
 }else{
 if(n>=4){g.strokeStyle=c;g.lineWidth=5;g.beginPath();g.ellipse(0,-178,53,11,0,0,TAU);g.stroke()}
 if(n===5){g.rotate(0);for(let i=-2;i<=2;i++)disk(i*9,-49+Math.abs(i)*-2,5,i%2?'#ffd965':c)}
 if(!hat&&p.pet>=18){g.textAlign='center';g.font='42px system-ui';g.fillText(p.pet===18?'👑':'⭐',0,-145)}
 if(hat===1){path('M-48 -146Q-44 -203 16 -182Q44 -174 44 -146Z','#ed456e');path('M-45 -146Q-3 -164 62 -143Q54 -128 -45 -146','#a42d61')}
 if(hat===2){path('M-32 -146L-42 -182L-17 -167L0 -196L17 -167L42 -182L32 -146Z','#ffce41');disk(0,-162,7,'#fa507b')}
 if(lens){g.translate(0,p.pet===4?-88:-93);g.fillStyle='#241a46';g.fillRect(-19,-4,38,5)
 for(let j of [-1,1]){disk(j*31,0,17,'#32234d');disk(j*31,0,14,lens===1?'#242b4e':'#6ae8ee88');disk(j*31-5,-6,3,'#fff')}}
 }
 g.restore()
}
function weather(){
 let m=Math.floor(depth/40)%4;if(!m)return
 ctx.save();ctx.strokeStyle='#afefff99';ctx.lineWidth=1.5
 for(let i=0;i<65;i++){
 let x=((i*173+time*(m===3?250:32))%W),y=(i*i*43+time*(m===1?430:43))%H
 if(m===1){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-5,y+17);ctx.stroke()}
 else oval(x+Math.sin(i+time)*10,y,m===2?2:6,2,m===2?'#ffffffcb':'#ffd681aa')
 }
 if(m===1&&time%6<.11){ctx.beginPath();ctx.moveTo(W*.8,0);ctx.lineTo(W*.64,H*.14);ctx.lineTo(W*.72,H*.13);ctx.lineTo(W*.55,H*.3);ctx.strokeStyle='white';ctx.lineWidth=3;ctx.stroke()}
 ctx.restore()
}
function soundID(i){return i<6?i:i<8?i+5:i-2}
function clang(i){
 let [a,b,t,w,f,h]=[
 [1620,760,.19,'triangle',2350,2010],[145,32,.36,'sine',590,940],[2480,2100,.24,'sine',3310,3050],[920,72,.08,'square',1900,320],[3100,1520,.18,'sine',4150,3760],[140,730,.28,'triangle',1600,50],
 [2400,90,.1,'sawtooth',4100,320],[2250,62,.33,'triangle',640,32],[340,36,.26,'sawtooth',175,48],[74,23,.45,'sine',225,32],[500,3200,.38,'sine',2280,980],[380,42,.4,'triangle',90,180],[250,1380,.14,'triangle',1500,360]
 ][i]
 tone(a,b,t,w==='square'?.043:.12,w);tone(f,h,t*.81,.066,'sine',.024);tone(i===9?86:165,34,.14,.18)
}
function secret(g,i){
 g.save();g.fillStyle=i===6?'#9e72ed':'#40d5c6';g.fillRect(-6,-100,12,123);g.translate(0,-98)
 if(i===6){g.beginPath();g.arc(0,0,40,0,TAU);g.fill();g.fillStyle='#201838';g.beginPath();g.arc(7,-6,31,0,TAU);g.fill();g.strokeStyle='#ffd073';g.lineWidth=4;g.beginPath();g.ellipse(0,0,59,12,-.4,0,TAU);g.stroke()}
 else for(let j=0;j<4;j++){g.rotate(TAU/4);g.fillStyle=j%2?'#46dcc9':'#d3ffff';g.fill(new Path2D('M0 0Q-42 -23 -8 -48L-12 -29Q10 -38 0 0'))}
 g.restore()
}
