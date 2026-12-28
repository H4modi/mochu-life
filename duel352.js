let duel=null
const raceBox=document.createElement('div')
raceBox.style='position:fixed;pointer-events:none;top:10%;left:50%;transform:translateX(-50%);width:min(88%,390px);background:#171239eb;padding:7px 13px;border-radius:18px;text-align:left;line-height:1.1;font-size:13px'
raceBox.hidden=true;document.body.append(raceBox)
let raceButton=document.createElement('button')
raceButton.textContent='Duel';raceButton.style='font-size:13px;padding:8px 13px;box-shadow:none;background:#cbb7ff;color:#28194a'
toggle.after(raceButton)
function addRace(){toggle.append(raceButton)}
let oldChoose=chooseMode
chooseMode=v=>{oldChoose(v);addRace()}
addRace()
raceButton.onclick=()=>raceMenu()
function raceMenu(){
 show('<small>FRIEND DUEL</small><h2>Race to 500</h2><p>Same Steel hammer and traps. First to 500 wins. Lose your last life and you’re out.</p><small>HOST A ROOM</small><button class=yellow id=normal>Classic · 3 lives</button><button id=hard>Hardcore · 1 life</button><hr><input id=code maxlength=8 placeholder="Room code" style="font-size:17px;width:65%;padding:12px;border-radius:12px;user-select:text;-webkit-user-select:text"><button id=join>Join</button><p>Direct connection • Your opponent sees your nickname and hero. Keep both games open.</p><button onclick="panel.close()">Back</button>')
 $('normal').onclick=()=>connectRace(true,false);$('hard').onclick=()=>connectRace(true,true)
 let invite=location.hash.slice(1).toUpperCase()
 if(/^[A-Z0-9]{8}$/.test(invite))$('code').value=invite
 $('join').onclick=()=>{let c=$('code').value.trim().toUpperCase();if(/^[A-Z0-9]{8}$/.test(c))connectRace(false,false,c);else $('code').placeholder='8 characters'}
}
const leaveBtn='<button onclick="leaveRace()">Leave room</button>'
function leaveRace(){
 let d=duel;if(!d)return
 duel=null;clearInterval(d.timer);clearTimeout(d.guard);raceBox.hidden=true
 d.peer?.destroy();panel.close();hard=d.prev;ready();chooseMode(hard)
}
function failRace(d,msg='Connection lost'){
 if(d!==duel||d.done)return
 d.done=true;clearInterval(d.timer);mode='end';raceBox.hidden=true;show('<h2>'+msg+'</h2><p>Check your connection and try a new room.</p>'+leaveBtn)
}
function sendRace(d,msg){if(d.link?.open)d.link.send(msg)}
function liveRow(name,id,n){
 let row=document.createElement('div');row.style='display:flex;align-items:center;gap:8px'
 row.innerHTML='<img width=31><div style="flex:1"><b></b><span style="float:right"></span><div style="margin-top:3px;background:#504970;border-radius:6px"><div style="height:5px;border-radius:6px"></div></div></div>'
 row.querySelector('img').src=pics[id].src;row.querySelector('b').textContent=name;row.querySelector('span').textContent=n+' / 500'
 return row
}
function lanes(d){
 let rows=[liveRow(p.nick||'Guest',p.pet,depth),liveRow(d.name,d.id,d.other)]
 rows.forEach((e,i)=>{let bar=e.querySelector('div div div');bar.style.background=i?'#ff96bc':'#62fbd5';bar.style.width=((i?d.other:depth)/5)+'%'})
 raceBox.replaceChildren(...rows)
}
function lobby(d){
 show('<small>RACE TO 500</small><h2>'+(d.hard?'Hardcore • 1 life':'Classic • 3 lives')+'</h2><div id=pair></div><p id=their></p><button class=yellow id=go>Ready</button>'+leaveBtn)
 $('pair').append(liveRow(p.nick||'Guest',p.pet,0),liveRow(d.name,d.id,0))
 $('their').textContent=d.them?'Opponent ready':'Waiting for opponent'
 $('go').onclick=()=>{unlock();d.me=true;$('go').disabled=true;$('go').textContent='Ready ✓';sendRace(d,{t:'ready'});syncRace(d)}
}
function syncRace(d){
 if(d.host&&d.me&&d.them&&!d.sync){d.sync=Date.now();sendRace(d,{t:'ping'})}
}
function countdown(d,wait){
 if(d.at||d.done)return
 d.at=performance.now()+wait
 show('<small>RACE TO 500</small><h1 id=count>3</h1>')
 d.timer=setInterval(()=>{
 if(duel!==d||d.done)return
 if(!d.live){
 let left=d.at-performance.now()
 if(left>0){$('count').textContent=Math.ceil(left/1000);return}
 panel.close();hard=d.hard;d.live=true;start();$('pause').textContent='Forfeit';raceBox.hidden=false;lanes(d);d.seen=Date.now()
 }
 if(Date.now()-d.seen>15000)return failRace(d)
 if(d.last!==depth||Date.now()-d.sent>1500){d.last=depth;d.sent=Date.now();sendRace(d,{t:'step',n:depth});lanes(d)}
 },60)
}
function finishRace(d,won){
 if(d.done)return
 d.done=true;clearInterval(d.timer);mode='end';raceBox.hidden=true;clearRelic();save()
 show('<small>FRIEND DUEL</small><h2>'+(won?'You win!':'Opponent wins')+'</h2><div id=result></div><button class=yellow onclick="leaveRace()">Home</button>')
 $('result').append(liveRow(p.nick||'Guest',p.pet,depth),liveRow(d.name,d.id,d.other))
}
function decide(d,hostWins){sendRace(d,{t:'result',won:!hostWins,n:depth});finishRace(d,hostWins)}
function raceEnd(won){
 let d=duel;if(!d||d.done||d.waiting)return
 if(d.host)return decide(d,won)
 d.waiting=true;mode='end';show('<h2>Checking result…</h2>');sendRace(d,{t:'finish',won,n:depth})
}
function linkRace(d,l){
 if(d!==duel||d.link){l.close();return}
 d.link=l;clearTimeout(d.guard);d.guard=setTimeout(()=>failRace(d),20000)
 l.on('open',()=>{if(duel===d&&!d.done)sendRace(d,{t:'hello',name:p.nick||'Guest',id:p.pet,hard:d.hard})})
 l.on('close',()=>failRace(d));l.on('error',()=>failRace(d))
 l.on('data',q=>{
 if(duel!==d||d.done||!q||typeof q!=='object')return
 d.seen=Date.now()
 if(q.t==='hello'&&!d.name){
 clearTimeout(d.guard);d.name=String(q.name||'Guest').slice(0,18);d.id=Number.isInteger(q.id)&&pics[q.id]?q.id:0
 if(!d.host)d.hard=!!q.hard
 lobby(d)
 }else if(q.t==='ready'&&d.name&&!d.at){d.them=true;$('their').textContent='Opponent ready';syncRace(d)}
 else if(q.t==='ping'&&!d.host&&d.me&&d.them)sendRace(d,{t:'pong'})
 else if(q.t==='pong'&&d.host&&d.sync&&!d.at){sendRace(d,{t:'go',wait:Math.max(1000,3000-(Date.now()-d.sync)/2)});countdown(d,3000)}
 else if(q.t==='go'&&!d.host&&d.me&&d.them&&q.wait>=1000&&q.wait<=3000)countdown(d,q.wait)
 else if(d.live){
 if(Number.isInteger(q.n)&&q.n>=d.other&&q.n<=500)d.other=q.n
 if(q.t==='step')lanes(d)
 if(q.t==='finish'&&d.host)decide(d,!(q.won&&d.other===500))
 if(q.t==='result'&&!d.host)finishRace(d,!!q.won)
 }
 })
}
async function connectRace(host,hardMode,code){
 if(duel)return
 code=code||Array.from(crypto.getRandomValues(new Uint8Array(8)),v=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v%32]).join('')
 let d=duel={host,code,hard:hardMode,prev:hard,other:0,rand:Array.from(code).reduce((a,c)=>Math.imul(a,31)+c.charCodeAt(0),1)}
 show('<h2>Connecting…</h2>'+leaveBtn)
 d.guard=setTimeout(()=>failRace(d,'Could not connect'),20000)
 try{
 if(!window.Peer)await new Promise((ok,no)=>{let s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js';s.integrity='sha384-x0YgkOr/3UOZP2CRDxGW9e0Q+2Qjyr3uJrm4xU32Y7ZCNAo7Cc7bjhrZMi/dwczu';s.crossOrigin='anonymous';s.onload=ok;s.onerror=no;document.head.append(s)})
 if(duel!==d||d.done)return
 let id='mochu352-'+code
 let peer=d.peer=new Peer(host?id:crypto.randomUUID(),{secure:true})
 peer.on('error',()=>failRace(d,'Room unavailable'))
 peer.on('connection',l=>host?linkRace(d,l):l.close())
 peer.on('open',()=>{
 if(duel!==d||d.done)return
 if(!host)return linkRace(d,peer.connect(id,{reliable:true}))
 clearTimeout(d.guard)
 show('<small>'+(d.hard?'HARDCORE':'CLASSIC')+' • ROOM CODE</small><h2 style="user-select:text;-webkit-user-select:text">'+code+'</h2><button class=yellow id=share>Invite a friend</button><p>Waiting for a friend…</p>'+leaveBtn)
 $('share').onclick=async()=>{let url=location.href.split('#')[0]+'#'+code;try{if(navigator.share)await navigator.share({title:'Mochu Smash',url});else{await navigator.clipboard.writeText(url);$('share').textContent='Copied!'}}catch{}}
 })
 }catch{failRace(d)}
}
function duelTrap(){
 let r=()=>((duel.rand=(Math.imul(1664525,duel.rand)+1013904223)>>>0)/4294967296)
 next=depth+4+Math.floor(r()*5)
 let t=r();t=t<.2&&depth>=20?'tnt':t<.55?'green':'red'
 if(prior&&t===prior&&last!==t)t=last
 prior=last;last=t;signal(t)
}
if(/^#[A-Z0-9]{8}$/.test(location.hash))setTimeout(()=>{if(panel.open)panel.addEventListener('close',raceMenu,{once:true});else raceMenu()},50)
