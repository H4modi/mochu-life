p.mastery??={}
let hard=false
const steps=[0,50,200,500,1000],trim=['','#6cfbff','#ea8aff','#ffe35c','#ff82ad']
function tier(i){return steps.filter(v=>v<=(p.mastery[i]||0)).length}
function train(i){
 let n=tier(i)
 p.mastery[i]=(p.mastery[i]||0)+1
 if(tier(i)>n)pop('HAMMER LV '+(n+1),trim[n])
}
function hitSound(i){
 if(i>=13)oddSound(i-13);else clang(i)
 let n=tier(i)
 if(n>1)tone(450+n*150+i*31,100+n*70,.11+n*.024,.052,'triangle',.02)
 if(n>=4)tone(120,28,.24,.14,'sine',.045)
 if(n===5)tone(2500,430,.14,.04,'sine',.08)
}
function forged(g,i){
 let n=tier(i),c=trim[n]
 g.save()
 if(n>1){g.shadowColor=c;g.shadowBlur=n*2}
 if(i>=19)newHead(g,i-19);else if(i>=13)oddHammer(g,i);else if(i>10)secret(g,i-5);else hammer(g,i)
 if(n>1){
 g.fillStyle=c;g.strokeStyle=c;g.lineWidth=3
 for(let j=0;j<n-1;j++){g.fillRect(-10,-61-j*7,20,4)}
 g.translate(0,-[99,104,94,103,94,106,94,99,104,103,104,98,98,98,98,98,98,98,98,98,98,98,98,98,98][i])
 if(n>=3)for(let j of [-1,1]){g.save();g.scale(j,1);g.fill(new Path2D('M12 -18L38 -46L33 -20L19 -12Z'));g.restore()}
 if(n>=4){g.beginPath();g.ellipse(0,0,57,20,-.36,0,TAU);g.stroke()}
 if(n===5)for(let j=0;j<8;j++){let a=time*4+j*TAU/8;g.save();g.translate(55*Math.cos(a),46*Math.sin(a));g.rotate(.78);g.fillStyle=j%2?'#fff':c;g.fillRect(-3,-3,6,6);g.restore()}
 }
 g.restore()
}
let toggle=document.createElement('div')
toggle.style='display:flex;justify-content:center;gap:4px;background:#161233ee;padding:4px;border-radius:20px;margin:0 auto 10px;width:fit-content;pointer-events:auto'
m.querySelector('.bottom').prepend(toggle)
function chooseMode(v){
 if(mode!=='ready')return
 hard=v
 toggle.innerHTML=['Classic','Hardcore ×2'].map((s,i)=>'<button style="border:0;padding:8px 16px;box-shadow:none;font-size:13px;background:'+(i===+hard?(hard?'#ff83a6':'#87f2d8'):'transparent')+';color:'+(i===+hard?'#211942':'#fff')+'" onclick="chooseMode('+!!i+')">'+s+'</button>').join('')
 m.querySelector('.stats div:last-child b').textContent=hard?'♥':'♥♥♥'
 m.querySelector('.play').textContent=hard?'1 LIFE • HOLD TO SMASH':'▶　HOLD TO SMASH'
}
chooseMode(false)
const oddities=[
['Quack Attack',120,1,.16,'Glass • 110 ms squeak'],
['Jelly Pop',165,2,.22,'Double power on repeat hits'],
['Chomp',210,3,.32,'Bites through armor'],
['Lucky Six',250,1,.21,'Rolls 1–6 power per hit'],
['UFO',310,4,.29,'+1 coin every 5 floors'],
['Vortex',400,5,.35,'Every 5th hit breaks 3 floors']]
oddities.forEach(([name,cost,damage,pace],i)=>{tools.push(name);prices[8+i]=cost;power.push(damage);speed.push(pace)})
function oddHammer(g,id){
let i=id-13,c=['#ffbe16','#ff73ac','#64bcf9','#ff5347','#67efcf','#c285ff'][i]
g.save()
function G(x,y,r,a,b){let f=g.createRadialGradient(x-r*.32,y-r*.42,1,x,y,r);f.addColorStop(0,'#fff');f.addColorStop(.27,a);f.addColorStop(1,b);return f}
function O(x,y,a,b,f){g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fill()}
function P(d,f){g.fillStyle=f;g.fill(new Path2D(d))}
function R(x,y,w,h,r,f){g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
R(-8,-100,16,127,6,'#37255e');R(-5,-100,10,124,4,c)
for(let k=-49;k<23;k+=9)R(-8,k,16,5,2,'#443470')
O(0,26,9,7,c);g.translate(0,-98)
if(!i){
P('M-24 25Q-52 16 -53 -10L-12 3Z','#ffa219')
O(-5,5,40,25,G(-6,4,36,'#ffdd35','#f6890a'));O(17,-16,23,23,G(16,-17,24,'#ffe85e','#ffae00'))
O(42,-11,14,7,'#ff7032');O(24,-19,4,5,'#321b47');O(25,-21,1.5,1.5,'white');O(18,-9,5,3,'#ff9a56');O(-13,7,18,10,'#ffe563')
}else if(i===1){
P('M-45 18L-32 -20Q-28 -34 0 -34Q30 -34 33 -18L45 18Z',G(0,0,44,'#ff9cac','#cf2b93'))
for(let j=-3;j<=3;j++)O(j*12,17,10,12,G(j*12,17,14,'#ff98cf','#dd3684'))
for(let j of [-1,1])O(j*14,0,4,6,'#3d2254')
O(0,6,5,4,'#863367');O(0,-34,10,10,G(0,-34,11,'#ff6a56','#cd1957'))
}else if(i===2){
P('M-29 2L-58 -23L-53 21ZM-18 -11L-14 -41L12 -21Z','#327cd4')
O(3,0,46,26,G(3,0,42,c,'#28569a'));P('M-6 1L50 -4L39 18L6 20Z','#531c42')
for(let j=0;j<5;j++)P('M'+(j*9)+' 1l5 10 4 -11Z','#fff')
O(23,-11,5,5,'#132446');O(24,-13,2,2,'white')
}else if(i===3){
R(-35,-34,70,70,15,'#99133d');R(-35,-35,67,63,14,G(0,0,47,c,'#d41e49'))
for(let j of [-1,1])for(let k of [-1,0,1])O(j*15,k*17-3,5,5,'#fff4cb')
}else if(i===4){
O(0,9,46,18,'#48378b');O(0,-4,29,31,G(0,-4,32,c,'#1883ac'));O(0,5,59,14,'#8277ce');O(0,1,56,10,'#ccedff')
for(let k=-2;k<=2;k++)O(k*19,11-k*k,4,4,'#faff64')
}else{
g.rotate(time*2);for(let j=0;j<5;j++){g.rotate(TAU/5);P('M0 0Q-60 -18 -17 -49Q-36 -23 7 -19Z',j%2?'#fa88ee':c)}
O(0,0,29,29,'#ffe1ff');O(0,0,26,26,'#130b30');O(-6,-4,12,12,'#21124b')}
g.restore()}
function oddSound(i){
 let [a,b,d,w]=[[880,480,.09,'square'],[230,1040,.14,'sine'],[310,35,.2,'sawtooth'],[1120,270,.05,'triangle'],[500,2100,.2,'sine'],[290,24,.34,'triangle'],[350,1450,.055,'sine'],[1520,430,.17,'square'],[3800,460,.09,'triangle'],[115,510,.26,'sine'],[820,1650,.075,'square'],[2450,2210,.29,'sine']][i]
 tone(a,b,d,.065,w);tone(b,a,d*.55,.05,'triangle',d*.65);tone(145,36,.16,.15)
}

soundID=i=>i<6?i:i<20?i+5:i-14
const more=[
['Popcorn',450,2,.18,'Pop • Rapid double grains'],
['Disco',500,4,.26,'Prismatic dance beams'],
['Cactus',550,3,.19,'Needle burst'],
['Kraken',600,6,.34,'Inky tidal splash'],
['Pixel',650,2,.145,'Retro pixel burst'],
['Chrono',725,7,.39,'Time ripple']]
more.forEach(([n,c,v,s],j)=>{oddities.push(more[j]);tools.push(n);prices[j+14]=c;power.push(v);speed.push(s)})
let signature=null
function newHead(g,j){
g.save();let c=['#ff4349','#b37afe','#55d493','#a45fea','#4edfee','#edb945'][j]
function oval(x,y,r,f){g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function box(x,y,w,h,r,f){g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
box(-8,-100,16,128,6,'#332355');box(-5,-100,10,125,5,c)
for(let k=-50;k<16;k+=9)box(-7,k,14,4,2,'#43255d')
g.translate(0,-98)
if(j===0){
box(-32,-20,64,54,7,c);for(let x=-24;x<30;x+=16)box(x,-18,8,50,2,'#fff2cc')
for(let k=0;k<12;k++)oval(-30+k%6*12,-21-12*Math.floor(k/6)+Math.sin(k)*4,10,k%3?'#ffde74':'#fff7cf')
box(-37,-22,74,9,4,'#db2d51')
}else if(j===1){
oval(0,0,38,'#403b8b')
for(let x=-32;x<=32;x+=8)for(let y=-32;y<=32;y+=8)if(x*x+y*y<1280)box(x-3.5,y-3.5,7,7,1,'hsl('+(x*4+y*2+230)+' 93% '+(65+15*Math.sin(x+y))+'%)')
oval(-12,-16,7,'#fff')
}else if(j===2){
for(let a of [-1,1]){box(16*a-22,0,43,16,8,'#188565');box(a*35-9,-24,18,39,9,c)}
box(-17,-40,34,74,16,'#188565');box(-13,-39,21,71,10,c)
for(let y=-29;y<31;y+=12)for(let x of [-7,4])oval(x,y,2,'#ffefa4')
for(let k=0;k<5;k++)oval(10+7*Math.cos(k*1.26),-36+7*Math.sin(k*1.26),5,'#ff5995')
oval(10,-36,4,'#ffe44a')
}else if(j===3){
for(let k=-2;k<=2;k++){g.strokeStyle=k%2?'#7838c7':c;g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(k*10,0);g.quadraticCurveTo(k*18,42,k*21,17);g.stroke();oval(k*21,17,3,'#ffaee9')}
oval(0,-9,32,c);oval(-10,-24,7,'#deaeff')
for(let x of [-13,13]){oval(x,-6,9,'white');oval(x,-5,6,'#24143d')}
}else if(j===4){
for(let [y,row] of ['011111110','111111111','110111011','111111111','001010100','011000110'].entries())for(let k=0;k<9;k++)if(+row[k])box(k*10-45,y*10-30,10,10,0,y<2?'#c6fffe':y>3?'#247cc9':c)
}else{
oval(0,0,40,'#a35c36');oval(0,0,37,c);oval(0,0,31,'#292049')
for(let k=0;k<12;k++){g.rotate(TAU/12);box(-1,-28,3,6,1,'#fff6ce')}
g.rotate(time*2);box(-2,-23,4,26,2,'#fff');box(0,-2,17,4,2,c);oval(0,0,5,'#ff9a56')
}
g.restore()}
function stamp(i){
 signature={i,t:time}
}
function trail(){
 if(!signature)return
 let {i,t}=signature,u=(time-t)/.34
 if(u>=1||i===1||i>=6&&i<=10)return
 let c=['#daefff','#ffd056','#f689ff','#ff694f','#99f6ff','#b089ff','','','','','','#dd99ff','#89ffe2','#ffd743','#ff83bd','#71cbff','#ff5d65','#80ffd8','#b17bff','#ffdf78','#f994ff','#77ef96','#a45aea','#44f0ff','#f7cb62'][i]
 ctx.save();ctx.translate(102,6);ctx.globalAlpha=1-u;ctx.lineWidth=3;ctx.lineCap='round'
 for(let k=0;k<12;k++){
 let a=k*TAU/12+i*.2,r=(18+u*(55+k%3*20)),x=Math.cos(a)*r-60*u,y=Math.sin(a)*r*.7-35*u
 ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.strokeStyle=ctx.fillStyle=c;ctx.beginPath()
 if(i===0||i===3||i===15||i===21){let n=i===0?17:i===3?26:i===15?13:32;ctx.moveTo(0,-(i===15?8:3));ctx.lineTo(n,0);ctx.lineTo(0,i===15?8:3);ctx.fill()}
 else if(i===2||i===5||i===16||i===23){if(i===2)ctx.rotate(time*7);if(i===5)ctx.fillStyle='hsl('+(220+8*k)+' 95% 75%)';if(i===23)ctx.rotate(-a);ctx.fillRect(-5,-5,10,10);if(i===16)oval(0,0,2,2,'white')}
 else if(i===4||i===24){for(let j=0;j<(i===4?3:1);j++){ctx.rotate(Math.PI/3);ctx.moveTo(-7,0);ctx.lineTo(7,0)}ctx.stroke();if(i===24){ctx.rotate(-a);ctx.font='bold 12px sans-serif';ctx.fillText(k+1,0,-7)}}
 else if(i===11||i===12||i===18){ctx.arc(0,0,i===18?26:16,0,i===12?1.3:2.5);ctx.stroke();if(i===11)oval(0,0,6,6,'#301d5b')}
 else if(i===17||i===20){ctx.strokeStyle=i===20?'hsl('+k*30+' 95% 65%)':c;ctx.moveTo(0,0);ctx.lineTo(r*.8,0);ctx.stroke()}
 else if(i===13||i===14){ctx.arc(0,0,i===13?7:11,0,TAU);ctx.stroke();oval(-2,-2,2,2,'white')}
 else if(i===19){for(let j=-1;j<=1;j++)oval(j*4,Math.abs(j)*4,5,5,j?c:'#fff7cc')}
 else if(i===22){oval(0,0,10,6,c);oval(15,0,4,3,'#7022ba')}
 ctx.restore()
 }
 ctx.restore()
}
