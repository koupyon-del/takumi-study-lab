'use strict';
/* Storybook art direction: illustrated, alpha-preserving character and food
   sprites on a layered kitchen set. The existing game controller is unchanged. */
(function(){
const ROOT='handdrawn/';
const known=new Set(['chef','customer','bowl','oven','whisk','cake','cookie','tart','roll','macaron','pudding','pancake','parfait','coffee','chocolate','brownie','mousse','bonbon','sponge','egg','grandma','boy','man','girl','chefwork','chef-notes','chef-measure','chef-stir','chef-bake','chef-decor','chef-serve']);
const GUESTS=['customer','grandma','boy','man','girl'];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pic=(id,cls,style='',alt='')=>'<img class="'+cls+'" src="'+ROOT+(known.has(id)?id:'cake')+'.webp" alt="'+esc(alt)+'" style="'+style+'" draggable="false" decoding="async">';
const colors=['#f69cb7','#ffd873','#8cd7c4','#bda4ef','#88cdea'];
function confetti(count=26){
 return '<div class="sb-confetti" aria-hidden="true">'+Array.from({length:count},(_,i)=>'<i style="--x:'+(3+(i*37)%94)+'%;--y:'+(i*13%39)+'%;--delay:'+(i%6*.08)+'s;--drift:'+((i%5-2)*17)+'px;--spin:'+(i%2===0?220:-180)+'deg;--color:'+colors[i%colors.length]+'"></i>').join('')+'</div>';
}
function chef(active=false,working=false,pose=''){return '<div class="sb-chef-slot '+(working?'is-working':active?'is-cheering':'')+'">'+pic(pose||(working?'chef-stir':'chef'),'sb-chef')+'</div>';}
function customer(active=false,id='customer'){return '<div class="sb-customer-slot '+(active?'is-cheering':'')+'">'+pic(id,'sb-customer')+'</div>';}
function stageKind(r,key,action){
 if(action==='serve')return 'serve';
 if(r.phase==='ready')return 'ready';
 if(action==='bake'||['oven','steam','pan'].includes(key))return key==='pan'?'pan':key==='steam'?'steam':'bake';
 if(action==='cool'||key==='cool')return 'cool';
 if(action==='decor'||['berry','cocoa','blueberry','fruit','mint','gold','ganache','ice','custard'].includes(key))return 'decor';
 return 'mix';
}
function stageName(kind,r){
 return {mix:'材料を合わせる',bake:'オーブンで焼く',pan:'フライパンで焼く',steam:'湯せんで加熱',cool:'冷やす',decor:'飾り付け',ready:'完成！',serve:'お客さまへ'}[kind]||'調理中';
}
function droplets(icon,key){
 if(/egg/.test(key))return '<div class="sb-ingredient sb-egg">'+pic('egg','sb-egg-sprite')+'</div><span class="sb-yolk" aria-hidden="true"></span>';
 const liquid=['milk','cream','water'].includes(key);
 return '<div class="sb-ingredient"><div class="sb-food-token">'+esc(icon)+'</div></div><div class="sb-pour '+(liquid?'liquid':'powder')+'">'+Array.from({length:12},(_,i)=>'<i style="--d:'+(i*.06)+'s;--dx:'+((i%5-2)*5)+'px;--c:'+(['chocolate','cocoa'].includes(key)?'#966047':key==='matcha'?'#92cb78':liquid?'#fffbee':'#ffe7ad')+'"></i>').join('')+'</div>';
}
function bubbles(kind){
 let icons=kind==='cool'?['❄','❅','❄','❅','❄']:['◦','◦','〇','◦','〇'];
 return '<div class="sb-bubbles '+kind+'" aria-hidden="true">'+icons.map((x,i)=>'<span style="--i:'+i+'">'+x+'</span>').join('')+'</div>';
}
function toppings(icon){
 return '<div class="sb-toppings" aria-hidden="true">'+Array.from({length:5},(_,i)=>'<span style="--i:'+i+';--x:'+(30+i*11)+'%;--turn:'+((i%3-1)*18)+'deg">'+esc(icon)+'</span>').join('')+'</div>';
}
function materialRail(rc,r){
 return '<div class="sb-material-rail" aria-label="進んだ工程">'+rc.steps.map((st,i)=>'<span title="'+esc(st[2])+'" class="'+(i<r.stage?'done':i===r.stage?'now':'waiting')+'">'+esc(st[1])+'</span>').join('')+'</div>';
}
function cooking(state,recipes,stores,count,anim){
 const r=state.run,rc=recipes[r.rid],st=rc.steps[Math.min(r.stage,4)],key=st[0],action=anim?.type,kind=stageKind(r,key,action);
 const active=!!anim,name=stageName(kind,r);let layers='';
 if(kind==='mix'){
  layers=chef(active,true,active?(/egg|sugar|flour|milk|butter|cream/.test(key)?'chef-measure':'chef-stir'):'chef-notes')+'<div class="sb-bowl-slot">'+pic('bowl','sb-bowl')+'<span class="sb-closeup-tag">手元アップ</span></div>'+(active?'<div class="sb-whisk-slot">'+pic('whisk','sb-whisk')+'</div>':'')+(active?droplets(st[1],key)+bubbles('mix'):'');
 }else if(kind==='bake'||kind==='pan'||kind==='steam'){
  layers=chef(active,false,active?'chef-bake':'chef-notes')+(kind==='bake'?'<div class="sb-oven-slot">'+pic('oven','sb-oven')+'<span class="sb-oven-glow"></span></div>':'<div class="sb-stove-slot"><div class="sb-stove-base"></div><div class="sb-pan"><div class="sb-pan-handle"></div></div>'+pic(r.rid==='pancake'?'pancake':'pudding','sb-pan-food')+'</div>')+(active?bubbles('heat')+'<div class="sb-baked-out">'+pic(r.rid==='cake'?'sponge':r.rid,'sb-baked-food')+'</div>':'');
 }else if(kind==='cool'){
  layers=chef(active,false,'chef-notes')+'<div class="sb-cool-slot"><div class="sb-cool-glass"></div>'+pic(r.rid,'sb-cool-food')+'</div>'+(active?bubbles('cool'):'');
 }else if(kind==='decor'){
  layers=chef(active,false,active&&r.rid==='cake'?'chef-decor':'chef-notes')+'<div class="sb-plate"></div>'+(r.rid==='cake'||r.rid==='tart'||r.rid==='roll'?pic('sponge','sb-main-dish sb-plain') :pic(r.rid,'sb-main-dish sb-prepared'))+(active?pic(r.rid,'sb-main-dish sb-finished')+toppings(st[1]):'');
 }else if(kind==='ready'){
  layers=chef(true,false,r.rid==='cake'?'chef-serve':'chef')+'<div class="sb-plate"></div>'+pic(r.rid,'sb-main-dish sb-hero')+customer(false,GUESTS[state.served%GUESTS.length])+confetti(22)+'<div class="sb-message">'+(r.correct===5?'PERFECT!':'できあがり！')+'</div>';
 }else if(kind==='serve'){
  layers=chef(false,false,r.rid==='cake'?'chef-serve':'chef')+customer(true,GUESTS[state.served%GUESTS.length])+pic(r.rid,'sb-main-dish sb-delivered')+'<div class="sb-coins" aria-hidden="true"><span>＋'+Number(anim.sales).toLocaleString('ja-JP')+'円</span><i>¥</i><i>¥</i><i>¥</i></div>';
 }
 const label=anim?anim.label:r.phase==='ready'?'完成！':name;
 return '<div class="cu-ribbon sb-ribbon"><span>'+esc(rc.name)+'</span><span>行列 '+count+'人　'+Math.min(5,r.stage+1)+'/5</span></div><div class="storybook-stage sb-'+kind+(active?' sb-active':'')+'" role="img" aria-label="'+esc(label)+'"><div class="sb-backdrop"></div><div class="sb-light"></div><div class="sb-shadow"></div>'+layers+(active&&kind!=='serve'?confetti(15)+'<div class="sb-nice">NICE!</div>':'')+materialRail(rc,r)+'<div class="sb-stage-label">'+name+'</div></div>';
}
function orderScene(state,recipes,stores,count,anim,last){
 const menu=Object.entries(recipes).filter(([id,r])=>r.store===state.store&&state.served>=(r.unlock||0)).slice(0,5);
 return '<div class="cu-ribbon sb-ribbon"><span>'+esc(stores[state.store].name)+'</span><span>行列 '+count+'人</span></div><div class="storybook-stage sb-order" role="img" aria-label="お客さまをお迎えするイラスト"><div class="sb-backdrop"></div>'+chef(false)+'<div class="sb-order-welcome">'+(last?'ありがとう！':'いらっしゃいませ！')+'</div><div class="sb-showcase">'+menu.map(([id,r],i)=>'<div class="sb-display-item" style="--i:'+i+'">'+pic(id,'sb-display-food')+'</div>').join('')+'</div><div class="sb-line">'+Array.from({length:Math.min(5,count)},(_,i)=>'<div class="sb-line-guest" style="--i:'+i+'">'+pic(GUESTS[(state.served+i)%GUESTS.length],'sb-line-customer')+'</div>').join('')+'</div></div>';
}
window.KitchenScene.dishIcon=id=>pic(id,'menu-dish sb-menu-dish');
window.KitchenScene.scene=orderScene;
window.CinematicKitchen.render=cooking;
})();
