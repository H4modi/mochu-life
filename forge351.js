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
 clang(i)
 let n=tier(i)
 if(n>1)tone(450+n*150+i*31,100+n*70,.11+n*.024,.052,'triangle',.02)
 if(n>=4)tone(120,28,.24,.14,'sine',.045)
 if(n===5)tone(2500,430,.14,.04,'sine',.08)
}
function forged(g,i){
 let n=tier(i),c=trim[n]
 g.save()
 if(n>1){g.shadowColor=c;g.shadowBlur=n*2}
 if(i>10)secret(g,i-5);else hammer(g,i)
 if(n>1){
 g.fillStyle=c;g.strokeStyle=c;g.lineWidth=3
 for(let j=0;j<n-1;j++){g.fillRect(-10,-61-j*7,20,4)}
 g.translate(0,-[99,104,94,103,94,106,94,99,104,103,104,98,98][i])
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
