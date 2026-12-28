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
 if(i>=13)oddHammer(g,i);else if(i>10)secret(g,i-5);else hammer(g,i)
 if(n>1){
 g.fillStyle=c;g.strokeStyle=c;g.lineWidth=3
 for(let j=0;j<n-1;j++){g.fillRect(-10,-61-j*7,20,4)}
 g.translate(0,-[99,104,94,103,94,106,94,99,104,103,104,98,98,98,98,98,98,98,98][i])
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
 let [a,b,d,w]=[[880,480,.09,'square'],[230,1040,.14,'sine'],[310,35,.2,'sawtooth'],[1120,270,.05,'triangle'],[500,2100,.2,'sine'],[290,24,.34,'triangle']][i]
 tone(a,b,d,.065,w);tone(b,a,d*.55,.05,'triangle',d*.65);tone(145,36,.16,.15)
}

soundID=i=>i<6?i:i<14?i+5:i-8
