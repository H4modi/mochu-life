cost[18]=110;cost[19]=120
const friends=[
['Milo Mouse',100,'#aaa1f5','#6655aa'],['Marsh Pup',125,'#ffce88','#b76a42'],['Luna Owl',150,'#819bff','#504eaa'],['Pip Chick',175,'#ffdf62','#e99724'],['Mint Dino',200,'#5ce5bd','#148e93'],['Berry Pig',225,'#ff97bf','#d95086'],['Mochi Seal',250,'#c6ebff','#638dc3'],['Cocoa Cow',275,'#fff0dc','#ad7769'],['Ember Bat',300,'#9879d8','#4e356d'],['Sky Narwhal',350,'#72d6ff','#476acd']]
function vinylPet(i,c,d){
let e=(x,y,a,b,f='url(#v)')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"/>',path=(s,f='url(#v)')=>'<path d="'+s+'" fill="'+f+'"/>',mirror=s=>s+'<g transform="translate(150 0) scale(-1 1)">'+s+'</g>',cream='#fff3de',ink='#41273f',pink='#ff94a8'
let ears=[e(34,43,25,25)+e(34,43,16,16,pink),e(29,67,19,35,d),path('M25 65Q9 4 59 46Z'),'',e(49,38,10,16,'#ffba56'),path('M27 53Q10 6 58 39Z')+path('M32 45L27 29L47 40Z',d),e(30,86,13,19),e(48,34,8,15,'#edbc63')+e(28,49,15,10,d),path('M28 59Q-1 -8 59 38Z')+path('M31 46L22 23L48 37Z',pink),''][i]
let crest=[null,null,null,path('M66 37Q47 8 74 25Q92 1 84 36Z'),e(75,30,12,20,'#ffa354'),null,null,null,null,path('M62 41L75 3Q78 1 88 41Z','url(#h)')][i]||''
let mask=['',e(45,74,16,21,'#c58a58'),e(54,78,23,24,cream),'',e(41,61,5,7,d)+e(50,52,3,4,d),'','','','',''][i]
let nose=e(75,89,8,5,cream)+e(75,86,4,3,ink)
if(i===2||i===3)nose=path('M67 85Q75 79 83 85L75 94Z','#ef8827')
if(i===5||i===7)nose=e(75,90,14,9,i===5?'#ffaaca':'#ffc5b4')+mirror(e(70,89,2,3,d))
if(i===6)nose+=mirror(path('M68 89L49 87L67 91L49 95L69 93Z',d))
let s='<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 150 150"><defs><radialGradient id="v" cx=".35" cy=".2" r=".84"><stop stop-color="#fff"/><stop offset=".16" stop-color="'+c+'"/><stop offset=".65" stop-color="'+c+'"/><stop offset="1" stop-color="'+d+'"/></radialGradient><linearGradient id="h"><stop stop-color="#ffbc4d"/><stop offset=".5" stop-color="#fff4c5"/><stop offset="1" stop-color="#eb8940"/></linearGradient></defs>'
s+=mirror(ears)+crest+mirror(e(40,117,9,15))+e(75,117,32,27)+e(75,123,16,19,cream)+mirror(e(55,137,14,8))
s+='<rect x="23" y="33" width="104" height="80" rx="38" fill="url(#v)"/>'
s+=i===1||i===7?mask:mirror(mask)
if(i===7)s+=path('M24 69Q27 30 65 34Q73 52 51 55Q35 57 24 69Z',d)
if(i===1)s+=mirror(e(27,67,9,21,d))
s+=mirror(e(54,79,6.6,8,ink)+e(52,76,2.3,2.3,'white')+e(56,81,1,1,'#ffc3dc')+e(41,89,7,3.6,pink))+nose
return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s+'</svg>')
}
friends.forEach(([name,price,c,d],i)=>{let im=new Image;im.src=vinylPet(i,c,d);pics.push(im);pets.push(name);cost.push(price)})
