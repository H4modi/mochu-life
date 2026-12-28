let m=document.createElement('div');m.id='mock';document.body.append(m);m.innerHTML=`<div class=row><img class=avatar><div class=player><b></b><div class=tiny>STAGE 03</div></div><div class=money><i class=coin></i> <span></span></div><div class=sound></div></div>
<div class=title><div>MOCHU</div>SMASH!</div>
<div class=bottom><div class=stats><div><span class=tiny>BEST</span><b>0</b></div><div><span class=tiny>FLOOR</span><b>0</b></div><div><span class=tiny>LIVES</span><b style="color:#ff7e9d">♥♥♥</b></div></div>
<div class=play>▶　HOLD TO SMASH</div><div class=nav></div></div>
`;let skin=document.createElement('style');skin.textContent=`body.home header,body.home #hud,body.home footer,body.home #cue{display:none}
#mock{pointer-events:none;position:fixed;inset:0;background:linear-gradient(#1a143d77,transparent 36%,transparent 53%,#120f33e8 86%,#100f2b);font-family:system-ui;color:white}
.row{display:flex;align-items:center;gap:9px;margin:23px 20px;text-align:left}
.avatar{background:#e0d2ff;border:2px solid white;border-radius:17px;width:47px}
.player{flex:1;font-size:17px}.tiny{font-size:10px;font-weight:800;color:#c3bfea;letter-spacing:1.6px}
.money,.sound{border:1px solid #fff3;border-radius:18px;background:#13153999;padding:10px 13px;display:flex;align-items:center;gap:7px}
.coin{background:#ffc33f;border:3px solid #ffeb89;border-radius:50%;width:17px;height:17px;box-shadow:0 2px #ee872f}
.title{font-size:67px;line-height:.9;color:#ffda53;font-weight:1000;letter-spacing:-4px;transform:rotate(-5deg) skew(-7deg);text-shadow:0 4px #fa7b39,0 8px #31204b,0 10px 15px #322247;-webkit-text-stroke:2px #322047;margin-top:41px}
.title div{color:white;font-size:35px;letter-spacing:4px;text-shadow:0 4px #453072}
.bottom{position:absolute;bottom:max(26px,env(safe-area-inset-bottom));left:18px;right:18px}
.stats{display:flex;justify-content:space-evenly;align-items:center;padding:14px;background:#171533cc;border:1px solid #ffffff29;border-radius:23px;margin-bottom:18px;backdrop-filter:blur(8px)}
.stats b{display:block;font-size:23px}.stats div{width:33%}.stats div+div{border-left:1px solid #fff3}
.play{background:linear-gradient(#afffdf,#55eac2);color:#102944;border-radius:23px;padding:16px;box-shadow:inset 0 3px #fff8,0 6px #229e94;font-size:22px;font-weight:1000;letter-spacing:.5px}
.nav{display:flex;justify-content:space-around;margin-top:32px;font-size:12px;color:#f0edff}
.nav svg{display:block;margin:0 auto 7px;color:#b8adff}

body:not(.home) #mock{display:none}
#mock .row>*,#mock .nav>div{pointer-events:auto;cursor:pointer}
#mock .player{min-width:0}#mock .player b{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#mock .nav>div{min-width:60px;padding:4px 0}#mock .row{max-width:490px;margin:max(19px,env(safe-area-inset-top)) auto 0;padding:0 17px}
#mock .bottom{max-width:450px;margin:auto}
#mock .title{font-size:min(17vw,8vh,74px)}.sound{padding:9px}.money{padding:10px;font-size:13px}
#mock .stats b{font-size:clamp(15px,5.3vw,22px)}
@media(max-height:760px){#mock .title{margin-top:18px}#mock .nav{margin-top:16px}#mock .stats{padding:8px;margin-bottom:10px}#mock .play{padding:12px}#mock .bottom{bottom:max(12px,env(safe-area-inset-bottom))}}
@media(max-height:630px){#mock .stats{display:none}#mock .title{margin-top:8px}#mock .title div{font-size:20px}#mock .row{margin-top:7px}}
@media(orientation:landscape) and (max-height:540px){#mock .title{position:absolute;left:4%;top:29%}#mock .bottom{bottom:10px}#mock .nav{margin-top:10px}#mock .play{padding:5px;font-size:15px}#mock .row{max-width:none}}
`;document.head.append(skin);
let icon=d=>'<svg width="25" height="25" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="'+d+'"/></svg>';m.querySelector('.sound').innerHTML=icon('M3 9H7L13 4V20L7 15H3Z M17 8Q21 12 17 16 M20 5Q26 12 20 19');m.querySelector('.nav').innerHTML=['Locker','Daily','Ranks','Guide'].map((s,i)=>'<div>'+icon(['M4 3H20V21H4Z M12 3V21 M7 7H9 M15 7H17 M8 12V14 M16 12V14','M2 8H22V12H2Z M4 12V21H20V12 M12 8V21 M12 8C0 8 7 -4 12 8C17 -4 24 8 12 8','M6 3H18V9Q18 16 12 16T6 9Z M6 5H2Q2 12 7 12 M18 5H22Q22 12 17 12 M12 16V21 M7 21H17','M12 21Q8 18 2 19V4Q8 3 12 6Q16 3 22 4V19Q16 18 12 21V6'][i])+s+'</div>').join('')
let speaker=m.querySelector('.sound'),soundIcon=speaker.innerHTML
function homeData(){
 if(mode!=='ready')return
 m.querySelector('.avatar').src=pics[p.pet].src
 m.querySelector('.player b').textContent=p.nick||'Guest'
 m.querySelector('.tiny').textContent='STAGE 0'+stage()
 m.querySelector('.money span').textContent=p.money.toLocaleString()
 speaker.innerHTML=p.mute?icon('M3 9H7L13 4V20L7 15H3Z M17 9L23 15 M23 9L17 15'):soundIcon
 let scores=m.querySelectorAll('.stats b');scores[0].textContent=p.best.toLocaleString();scores[1].textContent=p.deep||0
}
function action(el,fn){el.onclick=fn;el.tabIndex=0;el.setAttribute('role','button');el.onkeydown=e=>{if(e.key==='Enter')fn()}}
action(speaker,()=>$('audio').click());action(m.querySelector('.player'),profile);action(m.querySelector('.avatar'),profile);action(m.querySelector('.money'),()=>locker(1))
m.querySelectorAll('.nav>div').forEach((e,i)=>action(e,[()=>locker(1),chest.bind(null,false),ranksView,pause][i]))
function vinylCity(ctx,zone){
ctx.save();ctx.scale(W/390,H/844)
let sky=[['#372e79','#8271cf','#ed9fd0','#ffcc9f','#ffeeb6'],['#183767','#378ab1','#78d6df','#b5fff1','#e5ffff'],['#100c3e','#382379','#7044b4','#b06fcb','#efafff'],['#481e56','#a13961','#f07157','#ffb75d','#ffe19c']][zone]
function grad(x,y,a,b,...cs){let g=ctx.createLinearGradient(x,y,a,b);cs.forEach((c,i)=>g.addColorStop(i/(cs.length-1),c));return g}
function block(x,y,w,h,r,f){ctx.fillStyle=f;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
function ball(x,y,r,c){let g=ctx.createRadialGradient(x-r*.36,y-r*.5,0,x,y,r);g.addColorStop(0,'#fffbef');g.addColorStop(.35,c);g.addColorStop(1,'#9a6cae');block(x-r,y-r,r*2,r*2,r,g)}
block(0,0,390,844,0,grad(0,0,0,590,...sky))
ctx.shadowColor='#fffab5';ctx.shadowBlur=40;block(269,296,94,94,47,grad(0,296,0,390,'#ffffe1','#ffce86'));ctx.shadowBlur=0
for(let [x,y,s] of [[20,253,1],[373,233,.75],[74,319,.52],[323,387,.85]]){
ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=.74
let cloud=grad(0,-25,0,13,'#fffbfc','#ffc4d5')
for(let [a,b,r] of [[-21,-12,12],[0,-22,22],[24,-10,12]])block(a-r,b,r*2,r*2,r,cloud)
block(-45,-1,91,16,8,cloud);ctx.restore()}
for(let [x,y] of [[68,221],[324,261],[30,315],[361,154],[124,254],[48,115],[285,213]]){ctx.save();ctx.translate(x,y);ctx.fillStyle='#fffac6';ctx.fill(new Path2D('M0 -8Q1 -1 5 0Q1 1 0 8Q-1 1 -5 0Q-1 -1 0 -8'));ctx.restore()}
for(let i=0;i<15;i++){let x=i*31-16,y=370+Math.sin(i*3.8)*42;block(x,y,41,330,18,'#ca8cb7');block(x+5,y+12,6,110,3,'#f6b8c2')}
for(let [x,y,w,c,d,style] of [[49,366,60,'#ffb2a4','#b35c97',1],[277,370,58,'#9af2dd','#6287be',0],[-20,339,74,'#b49afa','#6c5db3',2],[339,323,68,'#fdacb7','#b45e9c',1],[14,447,77,'#79e5db','#4c70ae',0],[310,465,68,'#ffc36b','#bd6689',2],[-41,520,83,'#ffc987','#c37088',1],[363,503,68,'#978ef4','#6054a4',0]]){
let mid=x+w/2
if(style===1){block(mid-2,y-37,4,45,2,d);ball(mid,y-36,8,'#ffcc64');block(x+10,y-15,w-20,42,18,grad(x+10,0,x+w-10,0,'#ffe8bc',c,d))}
if(style===2){for(let j of [-1,1])ball(mid+j*20,y+4,13,c)}
block(x,y,w,400,23,grad(x,0,x+w,0,d,c,c,d))
block(x+5,y+10,4,232,2,'#ffffff42')
block(x+12,y+4,w-25,4,2,'#ffffff65')
for(let j=0;j<10;j++){let yy=y+19+j*32;for(let k of [-1,1]){let xx=mid+k*12-8;block(xx,yy,16,21,7,d);block(xx+1,yy+2,14,18,6,(j+k+style)%3?grad(0,yy,0,yy+20,'#534686','#9896d2'):grad(0,yy,0,yy+20,'#fffbd1','#ffbf56'));block(xx+3,yy+4,8,3,2,'#ffffff66')}
if(j%3===1)block(x-3,yy+25,w+6,7,4,grad(0,yy+25,0,yy+32,'#fff1d9',c,d))}
}

ctx.restore()
if(zone){ctx.fillStyle=['','#59edff40','#6721ae50','#ff622741'][zone];ctx.fillRect(0,0,W,H)}
}
