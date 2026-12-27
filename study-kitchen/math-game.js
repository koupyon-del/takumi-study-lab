'use strict';
const subject=new URLSearchParams(location.search).get('subject')==='geometry'?'geometry':'quantity';
const CFG={
 quantity:{name:'La Maison Verte',jp:'ラ・メゾン・ヴェルト',sub:'数量 · 高級フレンチ',class:'french',unit:'数量',shop:'本店 レストラン',branch:['本店 レストラン','プティ・ビストロ','グランメゾン'],menus:[
 {id:'filet',name:'牛フィレのロースト',need:0,branch:0,steps:['肉を整える','香味野菜を仕込む','フライパンで焼く','ソースを仕上げる','皿に盛り付ける'],ingredients:['牛フィレ','ローズマリー','バター','香味野菜','赤いソース']},
 {id:'salmon',name:'サーモンのポワレ',need:0,branch:0,steps:['魚を下ごしらえ','野菜を切る','皮目を焼く','レモンソースを作る','盛り付ける'],ingredients:['サーモン','レモン','アスパラガス','バター']},
 {id:'duck',name:'鴨のロティ',need:1,branch:0,steps:['皮に切れ目を入れる','香草を合わせる','鴨をローストする','ソースを煮詰める','美しく盛り付ける'],ingredients:['鴨','ハーブ','オレンジ','じゃがいも']},
 {id:'soup',name:'季節野菜のポタージュ',need:2,branch:1,steps:['野菜を切る','じっくり炒める','スープを煮る','なめらかにする','器に注ぐ'],ingredients:['玉ねぎ','かぼちゃ','生クリーム']},
 {id:'lobster',name:'オマール海老の一皿',need:4,branch:2,steps:['海老を準備する','野菜を仕込む','海老に火を入れる','ビスクソースを仕上げる','コースの皿に盛る'],ingredients:['オマール海老','トマト','ハーブ','クリーム']} ]},
 geometry:{name:'鉄板屋台 まるまる',jp:'鉄板屋台 まるまる',sub:'図形 · にぎやかな鉄板屋台',class:'festival',unit:'図形',shop:'お祭り屋台',branch:['お祭り屋台','鉄板横丁','バーガーショップ'],menus:[
 {id:'tako',name:'ころころたこ焼き',need:0,branch:0,steps:['生地を流す','たこを入れる','くるっと返す','丸く焼き上げる','ソースをかける'],ingredients:['生地','たこ','ねぎ','ソース','青のり']},
 {id:'okono',name:'ふわふわお好み焼き',need:0,branch:0,steps:['生地を混ぜる','キャベツを加える','鉄板で焼く','くるっと裏返す','ソースで仕上げる'],ingredients:['キャベツ','豚肉','卵','ソース','マヨネーズ']},
 {id:'yakisoba',name:'香ばしソース焼きそば',need:1,branch:0,steps:['肉を焼く','野菜を炒める','麺を加える','ソースを絡める','お皿に盛る'],ingredients:['麺','豚肉','キャベツ','紅しょうが']},
 {id:'hotdog',name:'屋台ホットドッグ',need:2,branch:1,steps:['パンを焼く','ソーセージを焼く','具を挟む','ソースをかける','商品を包む'],ingredients:['パン','ソーセージ','ピクルス']},
 {id:'burger',name:'特製ダブルバーガー',need:4,branch:2,steps:['バンズを焼く','パティを焼く','チーズをのせる','野菜と重ねる','包んで提供する'],ingredients:['バンズ','ビーフ','チーズ','レタス','トマト']} ]}
}[subject];
const bank=MATH_BANK[subject],topics=[...new Set(bank.map(q=>q.topic))],KEY='study-kitchen-math-v12-'+subject,PRICE=subject==='quantity'?360:120;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[c]));
const nowDate=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const init=()=>({gross:0,cash:0,served:0,correct:0,attempts:0,topic:'all',owned:[0],round:0,records:[],run:null});
let state=init(),view='kitchen',last=null,lessonTopic=topics[0],anim=false,solution=false;
try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&Array.isArray(x.records)&&Array.isArray(x.owned))state={...state,...x};}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}};
const money=n=>n.toLocaleString('ja-JP')+'円';
const ratio=(c,n)=>n?Math.round(100*c/n):null;
const cs=()=>ratio(state.correct,state.attempts);
const recipe=id=>CFG.menus.find(m=>m.id===id);
const eligible=m=>state.served>=m.need&&state.owned.includes(m.branch);
const ingredients=()=>[...new Set(CFG.menus.filter(eligible).flatMap(m=>m.ingredients))];
const app=document.getElementById('app'),shell=document.getElementById('shell');
shell.classList.add(CFG.class);document.getElementById('title').textContent=CFG.jp;document.getElementById(subject==='quantity'?'qnav':'gnav').setAttribute('aria-current','page');
document.title=CFG.sub+' | Study Kitchen';
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function question(){return bank.find(q=>q.id===state.run.ids[state.run.stage])}
function dataFor(topic){return topic==='all'?bank:bank.filter(q=>q.topic===topic)}
function options(q){const count=state.served>=2?2:1;return shuffle([...q.steps,...q.wrong.slice(0,count)].map((text,i)=>({text,i})))}
function setupQuestion(){let r=state.run,q=question();r.options=options(q);r.selected=[];r.first=null;r.hinted=false;r.feedback='';r.phase='quiz';solution=false}
function start(id){let menu=recipe(id);if(!menu||!eligible(menu)||state.run)return;const pool=dataFor(state.topic),latest=new Map(),today=new Set(); for(const record of state.records){for(const a of record.answers||[]){if(!latest.has(a.id))latest.set(a.id,a);if(a.date===nowDate())today.add(a.id)}} const priority=q=>{const a=latest.get(q.id);return (today.has(q.id)?40:0)+(a&&!a.first?0:a?20:10)}; const ranked=[...pool].sort((a,b)=>priority(a)-priority(b));const picked=ranked.slice(0,5).map(q=>q.id);for(const q of [...bank].sort((a,b)=>priority(a)-priority(b))){if(picked.length>=5)break;if(!picked.includes(q.id))picked.push(q.id);}
state.run={rid:id,ids:picked,stage:0,correct:0,n:0,answers:[],phase:'quiz'};last=null;setupQuestion();render();document.querySelector('.stage')?.scrollIntoView({block:'start'});}
function selectedText(){const r=state.run;return r.selected.map(id=>r.options.find(o=>o.i===id)?.text)}
const FLEX={q01:[[1,2]],q05:[[0,1]],q06:[[0,1]],q11:[[2,3]],q15:[[0,1]],q18:[[0,1,2]],g02:[[0,1]],g06:[[0,1,2]],g07:[[0,1,2]],g13:[[0,1]],g14:[[1,2]],g15:[[1,2]],g20:[[0,1,2]]};
function grade(){const r=state.run,q=question();if(r.phase!=='quiz'||r.selected.length!==q.steps.length)return;const submitted=selectedText(),matches=(x,i)=>x===q.steps[i]||(FLEX[q.id]||[]).some(g=>g.includes(i)&&g.some(j=>q.steps[j]===x)),ok=submitted.every(matches);
if(r.first===null){r.first=ok&&!r.hinted;r.n++;if(r.first)r.correct++;r.answers.push({id:q.id,topic:q.topic,first:r.first,hint:r.hinted,selected:submitted,date:nowDate()});}
if(ok){r.phase='cooking';r.feedback='';solution=false;render();finishAnimation();}
else{let i=submitted.findIndex((x,i)=>!matches(x,i));r.feedback='手順 '+(i+1)+' を見直そう。'+q.why;r.selected=[];render();}
}
function finishAnimation(){if(anim)return;anim=true;render();setTimeout(()=>{const r=state.run;if(!r||r.phase!=='cooking'){anim=false;return}r.stage++;anim=false;if(r.stage===r.ids.length){r.phase='ready';r.options=[];r.selected=[]}else setupQuestion();render();},subject==='quantity'?2250:1650)}
function serve(){const r=state.run;if(!r||r.phase!=='ready')return;const n=r.n,c=r.correct,sales=PRICE*c;
last={rid:r.rid,correct:c,n,sales,cs:ratio(c,n),date:nowDate(),answers:r.answers};state.gross+=sales;state.cash+=sales;state.served++;state.correct+=c;state.attempts+=n;state.round++;state.records.unshift(last);state.records=state.records.slice(0,100);state.run=null;render();}
function branchInfo(i){return i===1?{need:3,gross:PRICE*11,cost:PRICE*5,cs:60}:{need:5,gross:PRICE*19,cost:PRICE*8,cs:70}}
function canBuy(i){let b=branchInfo(i);return !state.owned.includes(i)&&state.served>=b.need&&state.gross>=b.gross&&state.cash>=b.cost&&(cs()||0)>=b.cs}
function buy(i){if(canBuy(i)&&!state.run){state.cash-=branchInfo(i).cost;state.owned.push(i);render();}}
function plateFood(id,stage=5){
 const plate=subject==='quantity'?'<ellipse cx="135" cy="99" rx="119" ry="51" fill="#bbb6a7" opacity=".35"/><ellipse cx="135" cy="94" rx="111" ry="49" fill="#ffffed" stroke="#bfa875" stroke-width="3"/><ellipse cx="135" cy="94" rx="92" ry="37" fill="#fffdf7" stroke="#dfd5bc" stroke-width="2"/>':'<path d="M24 77 Q17 68 38 63 L232 63 Q252 67 246 86 L225 130 Q217 137 204 137 L55 137 Q40 136 34 124Z" fill="#f5e2bd" stroke="#8d6849" stroke-width="3"/><path d="M36 83 L234 83 M45 126 L221 126" stroke="#c49d78" stroke-width="2"/>';
 const herb='<g stroke="#557d46" stroke-width="3" stroke-linecap="round"><path d="M183 83l18 -13m-10 8 8 2m-14 0 0 -9 M80 106l-14 6m5 -2 -4 -7"/></g>';
 const sauce='<g fill="#9d573e"><ellipse cx="79" cy="100" rx="33" ry="7"/><ellipse cx="177" cy="117" rx="27" ry="5" opacity=".8"/></g>';
 let f='';
 if(id==='filet'||id==='duck'){
 f='<g stroke="#68422d" stroke-width="3"><path d="M63 88Q72 58 116 58Q165 52 185 78Q193 101 169 112Q134 126 85 111Q62 105 63 88Z" fill="#986043"/><path d="M66 84Q70 61 118 62Q158 58 179 78Q164 95 135 97Q96 105 66 84Z" fill="#c48765"/><path d="M83 77l16 13m13 -21 18 16m15 -19 17 16" stroke="#75442d" opacity=".75"/><ellipse cx="205" cy="94" rx="16" ry="11" fill="#d5ac59"/><ellipse cx="204" cy="103" rx="13" ry="7" fill="#e5bb7a"/></g>'+(stage>=3?sauce:'')+(stage>=4?herb:'');
 }else if(id==='salmon'){
 f='<path d="M73 75Q120 55 191 79L178 112Q115 134 67 104Z" fill="#dd8d67" stroke="#8c523d" stroke-width="3"/><g stroke="#fff0d9" stroke-width="4" opacity=".8"><path d="M93 75q-12 20 1 36m26 -42q-12 24 3 45m27 -41q-12 22 2 38"/></g><path d="M191 69l15 14-23 5Z" fill="#f5d35a" stroke="#be9848" stroke-width="2"/>'+herb;
 }else if(id==='soup'){
 f='<ellipse cx="135" cy="92" rx="69" ry="37" fill="#f4e6d4" stroke="#bca589" stroke-width="3"/><ellipse cx="135" cy="87" rx="57" ry="26" fill="#e5a04b" stroke="#c67f31" stroke-width="2"/><path d="M99 85q18-18 40 0t30 0" fill="none" stroke="#fff5d9" stroke-width="5"/>'+herb;
 }else if(id==='lobster'){
 f='<g fill="#bc5239" stroke="#8c3d30" stroke-width="3"><path d="M74 92q-17-24 18-34q32 3 41 38q-26 21-59-4Z"/><path d="M112 78q35-20 74 6q9 22-38 36l-24-9Z"/><path d="M176 87l30-20 5 20 13 15-39 7Z"/><path d="M82 65Q50 26 39 70L60 74Z M84 64Q106 27 119 50L107 73Z"/></g><path d="M134 83l12 30m12-31 9 26m10-21 5 19" stroke="#f5a182" stroke-width="4"/>'+herb;
 }else if(id==='tako'){
 f='<g stroke="#835131" stroke-width="2.4">'+Array.from({length:6},(_,i)=>{let x=73+(i%3)*59,y=76+Math.floor(i/3)*39;return '<circle cx="'+x+'" cy="'+y+'" r="23" fill="#dda25e"/><ellipse cx="'+(x-5)+'" cy="'+(y-5)+'" rx="16" ry="13" fill="#efbf75"/><path d="M'+(x-16)+' '+y+'q15-10 31 0" stroke="#925335" fill="none" stroke-width="4"/>'+(stage>=4?'<path d="M'+(x-10)+' '+(y-5)+'l20 8m-18 3 15-13" stroke="#fff1c9" stroke-width="3"/><path d="M'+(x-7)+' '+(y-9)+'l3 4m9 5 3 2" stroke="#4d8243" stroke-width="3"/>':'');}).join('')+'</g>';
 }else if(id==='okono'){
 f='<ellipse cx="135" cy="91" rx="86" ry="40" fill="#d69a54" stroke="#875333" stroke-width="4"/><ellipse cx="135" cy="83" rx="81" ry="35" fill="#e5bb70" stroke="#b1763b" stroke-width="3"/>'+Array.from({length:10},(_,i)=>'<path d="M'+(73+i*13)+' '+(67+(i%3)*12)+'l12 7" stroke="#87a457" stroke-width="5" stroke-linecap="round"/>').join('')+(stage>=4?'<path d="M62 84q35-23 72 0t72 0M75 98q29-17 60 0t60 0" stroke="#78422b" stroke-width="8" fill="none"/><path d="M71 75l130 24M78 99l119-28M98 55l54 57" stroke="#fff6cf" stroke-width="4" fill="none"/>':'');
 }else if(id==='yakisoba'){
 f='<g stroke="#ac713e" stroke-width="5" fill="none" stroke-linecap="round">'+Array.from({length:12},(_,i)=>'<path d="M'+(55+i*12)+' '+(78+i%4*11)+'q-20 -26 12-22t15 44t19-22"/>').join('')+'</g><path d="M89 79l19 -15 17 18-18 12Z M168 100l22-15 15 12-18 13Z" fill="#87a95b" stroke="#5d8647" stroke-width="2"/><path d="M140 64l20 -5m-17 10 19 -4" stroke="#c84936" stroke-width="5"/>';
 }else if(id==='burger'||id==='hotdog'){
 f=id==='burger'?'<g stroke="#854c30" stroke-width="3"><path d="M64 103Q61 124 92 128L182 128Q209 122 207 104Z" fill="#db9c4e"/><path d="M62 100q17-15 37 0t36 0t39 0t40 0l-4 12H63Z" fill="#83ad54"/><path d="M67 92q64-12 139 0l-3 13H69Z" fill="#80503c"/><path d="M69 85l141 4-42 13-36-11-40 8Z" fill="#edc95c"/><path d="M63 83Q63 42 130 40Q201 44 213 83Z" fill="#dfaa5f"/><path d="M80 72Q102 45 146 47" stroke="#f5d08c" stroke-width="5" fill="none"/></g><g stroke="#fff0cd" stroke-width="3" stroke-linecap="round"><path d="M116 52l4 2m28 0 6 2m22 10 5 1m-63 8 5 1"/></g>':'<path d="M60 79Q100 58 201 78Q222 91 206 109Q140 127 66 110Q39 96 60 79Z" fill="#e3ae68" stroke="#966044" stroke-width="3"/><path d="M70 87q64-25 130 0" stroke="#ab4d35" stroke-width="24" stroke-linecap="round" fill="none"/><path d="M70 86q20-18 35 0t35 0t35 0t29 0" stroke="#f4ca54" stroke-width="5" fill="none"/>';
 }
 let base=plate,food=f;
 if(stage<=1){
  if(id==='tako'){base='<rect x="28" y="57" width="214" height="83" rx="16" fill="#414541" stroke="#202b28" stroke-width="4"/><g fill="#282b27" stroke="#858681" stroke-width="2">'+Array.from({length:6},(_,i)=>'<ellipse cx="'+(73+(i%3)*60)+'" cy="'+(80+Math.floor(i/3)*34)+'" rx="24" ry="15"/>').join('')+'</g>';food=stage===1?'<g fill="#f3d9a6">'+Array.from({length:6},(_,i)=>'<ellipse cx="'+(73+(i%3)*60)+'" cy="'+(80+Math.floor(i/3)*34)+'" rx="20" ry="12"/>').join('')+'</g>':'';}
  else if(stage===0){base='<rect x="35" y="63" rx="12" width="200" height="72" fill="#c49d68" stroke="#876344" stroke-width="3"/><path d="M44 82h181M45 116h178" stroke="#a67e55" stroke-width="2"/>';food='<g fill="#5e904d" stroke="#3f6d39" stroke-width="2"><path d="M169 83q21-27 36 1q-19 8-36-1Z"/><path d="M174 99q28-15 32 6q-21 5-32-6Z"/></g>'+ (subject==='quantity'?'<path d="M65 106Q62 78 110 78Q153 82 148 105Q114 127 65 106Z" fill="#bb6660" stroke="#7d4637" stroke-width="3"/>':'<ellipse cx="110" cy="95" rx="39" ry="25" fill="#edddb1" stroke="#a58256" stroke-width="3"/>');}
  else{base='<ellipse cx="132" cy="100" rx="96" ry="39" fill="#464b45" stroke="#242c28" stroke-width="4"/><path d="M218 96l47-12v14l-47 9Z" fill="#5c4836" stroke="#39322b" stroke-width="3"/>';food=f;}
 }else if(stage===2||stage===3){
  base='<ellipse cx="132" cy="100" rx="115" ry="45" fill="#454b44" stroke="#222c27" stroke-width="4"/><ellipse cx="131" cy="96" rx="103" ry="33" fill="#5c6258" stroke="#888b7f" stroke-width="2"/><path d="M225 97l43-14v14l-43 12Z" fill="#65503a" stroke="#302d24" stroke-width="3"/>';
 }
 return '<svg viewBox="0 0 270 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+esc(recipe(id)?.name||id)+'">'+base+food+'</svg>';
}
function diagram(id){
 if(!id)return '';
 const line=(x1,y1,x2,y2)=>'<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="#375345" stroke-width="2.4" fill="none"/>';
 const t=(x,y,s)=>'<text x="'+x+'" y="'+y+'" font-size="13" font-weight="700" fill="#324c3e">'+s+'</text>';
 let a='';
 if(id==='iso'||id==='mid'){a='<path d="M140 12L50 126H230Z" stroke="#375345" stroke-width="2.6" fill="#e9efe2"/>'+t(137,12,'A')+t(35,132,'B')+t(235,132,'C');if(id==='iso')a+=line(90,75,230,126)+line(190,75,50,126)+t(75,72,'D')+t(195,72,'E')+t(141,111,'F');else a+=line(140,12,140,126)+t(144,139,'M');}
 else if(id==='angle')a='<path d="M140 15L48 120H231Z" stroke="#375345" stroke-width="2.5" fill="#e8eee4"/>'+line(231,120,272,120)+line(48,120,190,73)+t(136,14,'A')+t(35,134,'B')+t(227,134,'C')+t(195,69,'D')+t(245,115,'124°');
 else if(id==='hole')a='<path d="M65 40L153 11L233 40L145 72Z M65 40V119L145 145V72 M145 145L233 113V40" stroke="#375345" stroke-width="2.5" fill="#e8eee4"/><ellipse cx="149" cy="42" rx="27" ry="10" fill="#889a85" stroke="#375345" stroke-width="2"/><path d="M122 42V99 M176 42V99" stroke="#375345" stroke-dasharray="5 4" fill="none"/><ellipse cx="149" cy="99" rx="27" ry="10" fill="none" stroke="#375345" stroke-dasharray="5 4"/>'+t(175,33,'r=2')+t(181,82,'7cm')+t(65,140,'8cm')+t(236,84,'10cm');
 else if(id==='sphere')a='<circle cx="140" cy="72" r="58" fill="#e2ebe0" stroke="#375345" stroke-width="2.6"/><ellipse cx="140" cy="72" rx="58" ry="20" fill="none" stroke="#375345" stroke-dasharray="5 4"/>'+line(140,72,197,72)+t(155,64,'6cm');
 else if(id==='coord'){for(let n=30;n<270;n+=20){a+='<path d="M'+n+' 7V142" stroke="#d9e1d5"/>'}for(let n=12;n<150;n+=20)a+='<path d="M20 '+n+'H270" stroke="#d9e1d5"/>';a+=line(20,72,270,72)+line(140,5,140,142)+t(144,84,'O')+t(267,67,'x')+t(145,12,'y');}
 else if(id==='parallel')a=line(28,24,254,24)+line(28,120,254,120)+line(80,24,155,59)+line(155,59,58,120)+'<path d="M30 59H255" stroke="#a27b45" stroke-dasharray="6 4"/>'+t(63,40,'25°')+t(73,112,'30°')+t(162,62,'x');
 else if(id==='para')a='<path d="M90 20H250L196 126H36Z" fill="#e8eee4" stroke="#375345" stroke-width="2.5"/>'+line(90,20,196,126)+line(250,20,36,126)+t(83,15,'A')+t(254,18,'B')+t(200,139,'C')+t(22,139,'D')+t(141,68,'O');
 else if(id==='tri'||id==='right'){const y=id==='right'?'<path d="M48 126V114H60V126" stroke="#a27b45" stroke-width="2" fill="none"/>':'';a='<path d="M'+(id==='right'?48:125)+' 15 L48 126H230Z" fill="#e8eee4" stroke="#375345" stroke-width="2.5"/>'+y+t(id==='right'?35:125,14,'A')+t(35,140,'B')+t(232,140,'C');}
 return '<div class="diagram"><svg viewBox="0 0 280 150" aria-label="解法の模式図">'+a+'</svg></div>';
}
const lessons={
 '数の文章題':['位取りと条件の翻訳','十の位a、一の位bなら10a＋b。入れ替えは10b＋a。差は大きい方から小さい方を引く。割り算は「割られる数＝割る数×商＋余り」、余りは割る数未満。','対象を文字で定める → 2つの条件を別々の式にする → 解く → 元の条件に代入。'],
 '式の計算':['符号・指数・分数','割り算は割る式全体の逆数をかける。負の数の個数を確認し、同じ文字は因数として約分する。通分したとき引く分子をかっこで囲む。','累乗→乗除→加減。最後に係数と文字を別々に検算。'],
 '不等式':['等式との決定的な違い','正の数で両辺を割ると向きはそのまま。負の数で両辺を割ると不等号を反転。以上≧、超える＞を区別する。','展開 → 移項 → 整理 → 係数で両辺を割る → 具体的な値で確かめる。'],
 '一次関数':['折れ線グラフと時間の範囲','位置は速さ×経過時間＋開始位置。休んでいる間は位置一定。再出発は全経過時間xではなく、x−再出発時刻。先にいる人から後ろの人を引く。','区間を分ける → 各位置の式 → 差の不等式 → 指定区間と重ねる。'],
 '連立方程式':['二つの条件を一組の解へ','加減法は係数をそろえて一方の文字を消す。共通の解をもつ問題では、未知の係数を含まない式からx,yを求め、残りの式へ代入。','変数の意味を決める → 二式 → 加減・代入 → もとの両方の式で検算。'],
 '合同証明':['仮定と結論を分ける','等しい辺・角は仮定、共通、錯角、既知の性質などで根拠をつける。普通の三角形の合同条件は3辺、2辺と間の角、1辺と両端の角。直角三角形は斜辺と他の1辺または斜辺と1つの鋭角。','対応する三角形を選ぶ → 根拠を3つそろえる → 合同条件 → 合同を書く → 対応する辺角から目的の結論。'],
 '角度':['角の関係を順に使う','一直線は180°、三角形の内角の和180°。平行線の同位角・錯角は等しい。二等辺三角形の底角は等しい。','知っている角に印をつける → 根拠を一つずつ適用 → 求める角のある三角形で計算する。'],
 '立体':['体積と表面積の違い','柱体の体積は底面積×高さ。錐体はその1/3。球の体積は(4/3)πr³、表面積は4πr²。穴の体積は引き、露出した面積は足す。','どの面・どの体積かを図で見る → 公式 → 代入 → 単位（cm²、cm³）を確認。'],
 '図形の移動':['移動を一つずつ分ける','平行移動は座標に一定値を足す。原点まわり反時計回り90°は(x,y)→(−y,x)。180°は(−x,−y)。原点以外なら中心からの差に直し、回転後に中心を足す。','基準点 → 1回目の移動 → 座標 → 次の移動。'],
 '図形の性質':['定義・性質・なるための条件','平行四辺形は2組の対辺が平行。性質は対辺・対角が等しい、対角線が互いに二等分。なるための条件の一つは1組の対辺が平行で長さも等しい。','与えられた条件が何か → 使える定理 → 必要なら合同 → 結論。']
};
const pupils=['girl','man','boy','grandma','customer'];
const queue=()=>Math.min(8,1+Math.floor(state.gross/(PRICE*5))+(state.served>0&&(cs()||0)>=80?1:0));
function art(menu,stage){
 let id=menu?.id||CFG.menus[0].id;
 const isFrench=subject==='quantity';
 const poseIndex=state.run?.phase==='cooking'?state.run.stage:stage;const pose=isFrench?(id==='filet'?(poseIndex<=1?'prep':poseIndex===2?'stove':poseIndex===3?'plate':'serve'):(poseIndex<=1?'prep':'watch')):(id==='tako'?(poseIndex===0?'pour':poseIndex<=3?'flip':'serve'):id==='okono'?'griddle':'watch');
 const costume=isFrench?'巧澄：白いフレンチのコック服と深緑のエプロン':'巧澄：白い鉢巻き、藍色の法被と赤い前掛け';
 const banner=isFrench?'LA MAISON VERTE · CUISINE':'鉄板屋台 · 営業中';
 const activity=state.run?.phase==='ready'?'お料理を提供':state.run?menu?.steps?.[Math.min(state.run.stage,4)]||'開店準備':'本日のおすすめ';
 const phaseIndex=state.run?.phase==='cooking'?state.run.stage:stage;const phase=phaseIndex<=1?'prep':phaseIndex===2?'heat':phaseIndex===3?'finish':'serve';
 const fx='<div class="cooking-fx '+phase+'" aria-hidden="true">'+Array.from({length:8},(_,i)=>'<i style="--i:'+i+'"></i>').join('')+'</div>';
 return '<div class="art pose-'+pose+' phase-'+phase+'"><span class="store-sign">'+banner+'</span><div class="line" aria-label="行列">'+Array.from({length:queue()},(_,i)=>'<img style="--i:'+i+'" src="handdrawn/'+pupils[i%pupils.length]+'.webp" alt="">').join('')+'<b>'+(isFrench?'お待ち ':'行列 ')+queue()+'組</b></div><img class="chef chef-'+pose+'" src="culinary/'+(isFrench?'french':'festival')+'-takumi-'+pose+'.webp" alt="'+costume+'"><div class="dish">'+plateFood(id,stage)+'</div>'+fx+'<span class="steam"><i style="--n:0"></i><i style="--n:1"></i><i style="--n:2"></i></span><span class="food-label"><small>'+esc(activity)+'</small>'+esc(menu?.name||CFG.jp)+'</span></div>'
}
function topicsHTML(){return '<div class="topic-grid"><button data-topic="all" class="'+(state.topic==='all'?'active':'')+'">今日のおすすめ</button>'+topics.map(t=>'<button data-topic="'+esc(t)+'" class="'+(state.topic===t?'active':'')+'">'+esc(t)+'</button>').join('')+'</div>'}
function menuHTML(){return '<div class="menu">'+CFG.menus.map(m=>'<button data-start="'+m.id+'" '+(eligible(m)?'':'disabled')+'>'+plateFood(m.id)+'<b>'+esc(m.name)+'</b><small>'+(eligible(m)?'5問で完成 · 最大'+money(PRICE*5):'🔒 '+m.need+'品提供'+(m.branch?'・支店開店':'')+'で解放')+'</small></button>').join('')+'</div>'}
function kitchen(){
 const r=state.run;if(!r){if(last)return '<div class="stage">'+art(recipe(last.rid),5)+'<div class="panel result">'+'<h2>ご注文ありがとうございました！</h2><div class="summary-grid"><div>今回の売上<br><b>'+money(last.sales)+'</b></div><div>今回のCS<br><b>'+last.cs+'%</b></div></div><p>初回正答 '+last.correct+' / '+last.n+'問</p><button class="primary" data-next>次の注文へ</button></div></div>';
 return '<div class="stage"><div class="prompt"><small>'+CFG.sub+'</small><h2>本日の営業をはじめよう</h2></div>'+art(CFG.menus[0],5)+'<div class="instrument"><div class="instrument-head"><b>今日の学習単元</b><span>5問で1品</span></div><p class="hint">中学数学の学習進度に合わせた単元。前日までの誤答と未出題を優先。単元別では不足分を他の復習問題で補うよ。</p>'+topicsHTML()+'<h3 style="margin-top:18px">お客さまの注文を選ぶ</h3>'+menuHTML()+'<p class="hint">材料コレクション '+ingredients().length+'種類：'+ingredients().join('・')+'</p></div></div>'}
 const m=recipe(r.rid),q=r.phase==='ready'?null:question(),isCook=r.phase==='cooking',ready=r.phase==='ready';
 let title=ready?'完成！ お客さまに提供しよう':isCook?'正解！ '+m.steps[r.stage]+'…':q.p;
 let body='';
 if(ready)body='<div class="result"><h2>'+esc(m.name)+' 完成！</h2><p>初回正答 '+r.correct+'/'+r.n+'問 · CS '+ratio(r.correct,r.n)+'%</p><button class="primary" data-serve>お客さんに提供する</button></div>';
 else if(isCook)body='<div class="feedback good"><strong>正解！</strong><br>'+esc(q.why)+'</div><div class="meter"><div style="width:100%"></div></div><p class="hint">調理中… '+esc(m.steps[r.stage])+'</p>';
 else{
 const selected=r.selected,txt=selectedText();
 body='<div class="instrument-head"><span>解法カードを選んで並べる</span><span>'+selected.length+'/'+q.steps.length+'</span></div><p class="hint">指定された解き方の順番に並べよう。不要なカードもあるよ。選んだカードはタップで戻せます。</p>'+diagram(q.diagram)+'<div class="slotbar" aria-label="選択した解法">'+(txt.length?txt.map((x,i)=>'<button class="slot" data-remove="'+i+'"><b>'+(i+1)+'</b><span>'+esc(x)+'</span><i>×</i></button>').join(''):'<span class="hint">ここに解法を並べる</span>')+'</div><div class="bank">'+r.options.map((v,i)=>'<button class="option '+(selected.includes(v.i)?'used':'')+'" style="--i:'+i+'" data-pick="'+v.i+'" '+(selected.includes(v.i)||selected.length>=q.steps.length?'disabled':'')+'>'+esc(v.text)+'</button>').join('')+'</div><div class="actions"><button class="secondary" data-clear>やり直し</button><button class="primary" data-check '+(selected.length!==q.steps.length?'disabled':'')+'>答え合わせ</button></div>'+(r.feedback?'<div class="feedback" role="status">'+esc(r.feedback)+'</div>':'')+'<details '+(solution?'open':'')+'><summary data-hint>考え方・理由を見る（ヒント）</summary><p>'+esc(q.why)+'</p><button class="secondary" data-show>解法の順を確認する</button>'+(solution?'<ol>'+q.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>':'')+'</details><button class="secondary" style="width:100%" data-lesson="'+esc(q.topic)+'">解法教室で詳しく学ぶ</button>';
 }
 return '<div class="stage '+(isCook?'cooking':'')+'"><div class="prompt"><small>'+CFG.unit+' · '+(q?esc(q.topic):'全工程完了')+' · '+Math.min(r.stage+1,5)+'/5問 ・ 初回 '+r.correct+'/'+r.n+'問</small><h2>'+esc(title)+'</h2><div class="progress">'+Array.from({length:5},(_,i)=>'<i class="'+(i<r.stage?'done':i===r.stage?'now':'')+'"></i>').join('')+'</div></div>'+art(m,ready?5:isCook?r.stage+1:r.stage)+'<div class="instrument">'+body+'</div></div>';
}
function classroom(){let examples=bank.filter(q=>q.topic===lessonTopic),l=lessons[lessonTopic];return '<div class="panel"><h2>解法教室 · '+CFG.unit+'</h2><p class="hint">なぜその手順を選ぶのか、理由と式を確認しよう。ゲームの売上には影響しない練習ページです。</p><div class="topic-grid">'+topics.map(t=>'<button data-class="'+esc(t)+'" class="'+(lessonTopic===t?'active':'')+'">'+esc(t)+'</button>').join('')+'</div><div class="lesson"><h3>'+esc(l[0])+'</h3><p>'+esc(l[1])+'</p><p><b>手順：</b>'+esc(l[2])+'</p></div>'+examples.map((q,i)=>'<details '+(i===0?'open':'')+'><summary>例題 '+(i+1)+' '+esc(q.p.slice(0,42))+(q.p.length>42?'…':'')+'</summary><div class="lesson"><p>'+esc(q.p)+'</p>'+diagram(q.diagram)+'<ol>'+q.steps.map(step=>'<li>'+esc(step)+'</li>').join('')+'</ol><p><b>なぜ？</b> '+esc(q.why)+'</p><p class="wrong"><b>よくある間違い：</b> '+q.wrong.map(esc).join(' ／ ')+'</p></div></details>').join('')+'<button class="primary" data-view="kitchen">キッチンに戻る</button></div>'}
function shops(){return '<div class="panel"><h2>店舗を育てる</h2><p class="hint">売上・正答率・提供した品数で支店が解放。すべてゲームのお金で、学習単元は最初から選べます。</p>'+CFG.branch.map((b,i)=>{let own=state.owned.includes(i),z=branchInfo(i);return '<div class="record"><div><b>'+esc(b)+'</b><br><span class="count">'+(own?'営業中':'提供 '+z.need+'品以上・売上 '+money(z.gross)+'・CS '+z.cs+'%・出店費 '+money(z.cost))+'</span></div>'+(own?'<span class="label">営業中</span>':'<button class="secondary" data-buy="'+i+'" '+(canBuy(i)&&!state.run?'':'disabled')+'>出店</button>')+'</div>'}).join('')+'<h3 style="margin-top:14px">メニューと材料</h3>'+menuHTML()+'<p>'+ingredients().map(esc).join('・')+'</p></div>'}
function report(){let a=state.records.flatMap(r=>r.answers||[]),today=a.filter(x=>x.date===nowDate());return '<div class="panel"><h2>'+CFG.unit+'の学習記録</h2><p>今日 '+today.length+'問 · 自力正解 '+today.filter(x=>x.first).length+'問。累計 '+state.attempts+'問（'+state.correct+'正答）</p><p class="hint">初回・ヒントなしで正解した場合を自力正答とし、やり直しで正解しても調理は進むよ。</p>'+topics.map(t=>{let x=a.filter(q=>q.topic===t),n=x.length,c=x.filter(q=>q.first).length;return '<div class="record"><span>'+esc(t)+'</span><b>'+(n?c+'/'+n+'（'+ratio(c,n)+'%）':'未実施')+'</b></div>'}).join('')+'<h3 style="margin-top:12px">注文履歴</h3>'+state.records.map(r=>'<div class="record"><div><b>'+esc(recipe(r.rid).name)+'</b><br>'+r.date+'　'+r.correct+'/'+r.n+'問</div><b>'+money(r.sales)+'</b></div>').join('')+'</div>'}
function render(){document.getElementById('stats').innerHTML='<div class="stat"><small>累計売上</small><b>'+money(state.gross)+'</b><small>'+state.served+'品提供</small></div><div class="stat"><small>顧客満足度CS</small><b>'+(cs()===null?'—':cs()+'%')+'</b><small>初回の自力正答率</small></div><div class="stat"><small>お店の資金</small><b>'+money(state.cash)+'</b><small>'+state.owned.length+'店舗</small></div>';
 document.querySelectorAll('#tabs button').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);b.disabled=!!anim;b.setAttribute('aria-current',b.dataset.view===view?'page':'false')});
 app.innerHTML=view==='kitchen'?kitchen():view==='classroom'?classroom():view==='shops'?shops():report();window.StudyReputation.render(state);save();}
document.body.addEventListener('click',e=>{const b=e.target.closest('button,summary');if(!b||b.disabled||anim)return;let d=b.dataset,r=state.run;
 if('hint'in d){if(r&&r.phase==='quiz'){r.hinted=true;save()}return}
 if(d.view){if(d.view==='classroom'&&r?.phase==='quiz'){r.hinted=true;save()}view=d.view;render();return}if(d.class){lessonTopic=d.class;render();return}if(d.lesson){lessonTopic=d.lesson;if(r&&r.phase==='quiz'){r.hinted=true;save()}view='classroom';render();return}if(d.topic){state.topic=d.topic;render();return}if(d.start){if(view!=='kitchen')view='kitchen';if(state.run){render();return}start(d.start);return}if(d.buy){buy(+d.buy);return}if('next'in d){last=null;render();return}if('serve'in d){serve();return}if(!r||r.phase!=='quiz')return;
 if('pick'in d){let i=+d.pick;if(!r.selected.includes(i)&&r.selected.length<question().steps.length)r.selected.push(i);}
 if('remove'in d)r.selected.splice(+d.remove,1);if('clear'in d){r.selected=[];r.feedback='';}if('show'in d){r.hinted=true;solution=true;}if('check'in d){grade();return}render();
});
render();if(state.run?.phase==='cooking')finishAnimation();
