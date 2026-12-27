'use strict';
/* A standalone, no-stakes classroom. Its progress is separate from kitchen sales. */
(function() {
const STORAGE='study-kitchen-grammar-class-v1';
const R={S:'主語',V:'動詞',O:'目的語',C:'補語',M:'修飾語',X:'導入'};
const ROLES=['S','V','O','C','M'];
const PATTERNS=['SV','SVC','SVO','SVOO','SVOC'];
const initial=()=>({tab:'roles',group:'all',index:0,answer:null,records:{}});
let state=initial();
try{if(typeof localStorage!=='undefined'){const saved=JSON.parse(localStorage.getItem(STORAGE));if(saved&&saved.records&&typeof saved.records==='object')state={...state,...saved};}}catch{}
const save=()=>{try{if(typeof localStorage!=='undefined')localStorage.setItem(STORAGE,JSON.stringify(state));}catch{}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pair=(word,role)=>[word,role];
const row=(chunks,roles,ja,why)=>({chunks,roles,ja,why});
const ROLE_LESSONS=[
 {key:'S',title:'S 主語｜誰・何が',ask:'この文は誰・何について話している？',intro:'動作の主体や、状態を説明される人・物。文の主役で、名詞や代名詞が中心。1語だけとは限らない。',find:'Vを見つけたら「誰が・何がその動作をする？」「何がその状態？」と考える。疑問文ではVの一部より後ろにSが来ることもある。',example:row(['The little chef','bakes','cookies.'],['S','V','O'],'小さなパティシエがクッキーを焼く。','The little chef の3語が一つのS。little だけをMに分けないよ。'),warn:'「私は」「彼は」だけがSではない。The cake のような物もSになる。'},
 {key:'V',title:'V 動詞｜どうする・どういう状態か',ask:'動作や状態を表す中心は？',intro:'文の骨組み。動作（make, buy, eat）や状態（is, seems）を表す。助動詞＋本動詞、否定のまとまりもまとめてVとして扱う。',find:'時制や主語で形が変わる語を探す。be動詞、一般動詞、助動詞＋原形の区別を考える。',example:row(['She','has to wash','the bowls.'],['S','V','O'],'彼女はボウルを洗わなければならない。','has to wash がVのまとまり。has と wash を別々の述語と考えない。'),warn:'一文に動詞らしい語が複数あってもOK。助動詞や不定詞、別の節の動詞が含まれることがある。'},
 {key:'O',title:'O 目的語｜何を・誰に',ask:'Vの動作の対象となるものは？',intro:'動詞が表す動作や気持ちの対象。人、物、動名詞などの名詞相当のまとまり。give などの動詞にはOが2つ並ぶこともある。',find:'「何を作る？」「誰に渡す？」「何が好き？」とVから質問する。SやOの状態を説明するCとは区別する。',example:row(['He','gave','me','a cookie.'],['S','V','O','O'],'彼は私にクッキーをくれた。','me は誰に、a cookie は何を。どちらもO。'),warn:'Oは必ず1つとは限らない。「me＝a cookie」ではないので2つ目はCではなくO。'},
 {key:'C',title:'C 補語｜SやOを説明する',ask:'誰・何が、どんな状態／何者なのか？',intro:'SまたはOについて、その正体・呼び名・状態を説明し、文の意味を補う。形容詞や名詞などがCになれる。',find:'SVCはSについて、SVOCはOについて説明しているか考える。S＝C、O＝Cは「同じ人・物の説明」という関係を見つける目安。',example:row(['The cake','looks','delicious.'],['S','V','C'],'そのケーキはおいしそうに見える。','delicious はケーキの状態。look の対象Oではない。'),warn:'名詞でもCになる（He became a chef.）。形容詞でも名詞の中に入っていれば独立したCではない。'},
 {key:'M',title:'M 修飾語｜いつ・どこ・どのように・なぜ',ask:'動作や状態に、どんな情報が加わる？',intro:'時間・場所・方法・理由などを付け足す役割。副詞、前置詞＋名詞のまとまり、理由を表す節などがMになる。',find:'Vや文全体を説明している付け足しを探す。五文型の骨格を数えるときはMを除いて考える。意味上必要な情報の場合もあるので「消せるか」だけで決めない。',example:row(['We','bake','bread','every morning.'],['S','V','O','M'],'私たちは毎朝パンを焼く。','every morning は焼く時を表すM。骨格はSVO。'),warn:'「a big cake」のbigは名詞cakeを説明するが、文全体では a big cake が一つのO。語の品詞と文中の役割は別。'}
];
const PATTERN_LESSONS=[
 {pattern:'SV',title:'第1文型｜主語＋動詞',why:'Vだけで骨組みが成り立つ。Mが付いても第1文型。',example:row(['Customers','arrived','early.'],['S','V','M'],'お客さんが早く到着した。','early は時のM。arrived にOは不要。')},
 {pattern:'SVC',title:'第2文型｜主語＋動詞＋補語',why:'CがSを説明する。be, become, look, feel, smellなどでよく出る。',example:row(['The pudding','smells','good.'],['S','V','C'],'プリンはいいにおいがする。','good はプリンの状態。SについてのC。')},
 {pattern:'SVO',title:'第3文型｜主語＋動詞＋目的語',why:'Vの対象となるOが1つ。SとOは別の役割。',example:row(['I','bought','some flour.'],['S','V','O'],'私は小麦粉を買った。','some flour が買う対象O。')},
 {pattern:'SVOO',title:'第4文型｜主語＋動詞＋目的語＋目的語',why:'受け取る人（誰に）と物（何を）。2つのOが別のもの。',example:row(['My sister','gave','me','a recipe.'],['S','V','O','O'],'妹は私にレシピをくれた。','me と a recipe は同じものではない（OとO）。')},
 {pattern:'SVOC',title:'第5文型｜主語＋動詞＋目的語＋補語',why:'CがOを説明する。OとCは同じ人・物に関わる（O＝Cの関係）。',example:row(['The news','made','him','happy.'],['S','V','O','C'],'その知らせは彼をうれしくさせた。','happy は him の状態。him＝happyな状態、だからC。')}
];
const CONTRASTS=[
 {title:'OとCを混同しない',lead:'「何を・誰に」と「どんな状態や呼び名」を比べよう。',examples:[
 row(['I','like','a sweet cake.'],['S','V','O'],'私は甘いケーキが好きだ。','a sweet cake 全体が好きな対象O。sweet はこの名詞のまとまりの一部。'),
 row(['The cake','is','sweet.'],['S','V','C'],'そのケーキは甘い。','sweet は主語の状態C。'), 
 row(['She','gave','him','a cake.'],['S','V','O','O'],'彼女は彼にケーキをあげた。','him と a cake は別のもの。OとO。'),
 row(['She','made','him','happy.'],['S','V','O','C'],'彼女は彼を喜ばせた。','happy は him の状態C。')]},
 {title:'決まった言い回しをVのまとまりで覚える',lead:'単語ごとにバラバラに訳さず、助動詞や決まった表現をまとめよう。',examples:[
 row(['I','have to buy','eggs.'],['S','V','O'],'私は卵を買わなければならない。','have to ＋動詞の原形＝～しなければならない。'),
 row(['My sister',"doesn't have to do",'her homework','today.'],['S','V','O','M'],'妹は今日宿題をする必要がない。',"doesn't have to ＝しなくてもよい。禁止ではない。doesn't の後は have。"),
 row(['You','must not touch','the oven.'],['S','V','O'],'オーブンに触れてはいけない。','must not ＋原形＝～してはいけない。'),
 row(['They','will make','cookies','tomorrow.'],['S','V','O','M'],'彼らは明日クッキーを作る予定だ。','will ＋動詞の原形をVのまとまりとして見る。')]},
 {title:'疑問文・there構文・節',lead:'並びがいつものSVOと違っても、役割は意味から見分けられる。',examples:[
 row(['What','did','you','make?'],['O','V','S','V'],'あなたは何を作ったの？','What は make のO。did と make は離れているがVの一部。you がS。'),
 row(['There','are','three cups','on the table.'],['X','V','S','M'],'テーブルの上にカップが3つある。','There は導入（形式的な主語として扱うこともある）。three cups が本来の主語。ゲームでは導入は判定外。'),
 row(['She','likes','making cookies.'],['S','V','O'],'彼女はクッキーを作るのが好きだ。','making cookies 全体が likes の対象O。making は動名詞。'),
 row(['I','bought','bread','because I was busy.'],['S','V','O','M'],'私は忙しかったのでパンを買った。','because以下の節全体が理由のM。その節の中では I がS、was がV、busy がC。')]}
];
const Q=(id,group,chunks,roles,ja,target,why)=>({id,group,type:'role',chunks,roles,ja,target,why,answer:roles[target]});
const P=(id,chunks,roles,ja,answer,why)=>({id,group:'patterns',type:'pattern',chunks,roles,ja,answer,why});
const EXERCISES=[
 Q('b1','basic',['The little chef','smiled','happily.'],['S','V','M'],'小さなパティシエはうれしそうに笑った。',0,'The little chef が笑った主体。3語全体がS。'),
 Q('b2','basic',['My brother','will bake','cookies','tomorrow.'],['S','V','O','M'],'兄は明日クッキーを焼く予定だ。',1,'will bake はVのまとまり。will の後は動詞の原形。'),
 Q('b3','basic',['She','bought','some flour.'],['S','V','O'],'彼女は小麦粉を買った。',2,'some flour は買った対象なのでO。'),
 Q('b4','basic',['The pudding','was','delicious.'],['S','V','C'],'プリンはおいしかった。',2,'delicious はプリンの状態を表すのでC。'),
 Q('b5','basic',['We','eat','lunch','at noon.'],['S','V','O','M'],'私たちは正午に昼食を食べる。',3,'at noon は食べる時を表すM。lunch がO。'),
 Q('b6','basic',['The children','arrived','early.'],['S','V','M'],'子どもたちは早く到着した。',2,'early は到着した時を表すM。骨格はSV。'),
 Q('p1','patterns',['I','sent','my friend','a message.'],['S','V','O','O'],'私は友達にメッセージを送った。',2,'my friend は受け取る人なのでO。a message もO。'),
 Q('p2','patterns',['The chef','made','the cake','beautiful.'],['S','V','O','C'],'パティシエはケーキを美しく仕上げた。',3,'beautiful は the cake の状態を説明するC。'),
 Q('p3','patterns',['The cake','looks','beautiful.'],['S','V','C'],'そのケーキは美しく見える。',2,'beautiful は主語the cakeの状態C。'),
 Q('p4','patterns',['We','like','the beautiful cake.'],['S','V','O'],'私たちはその美しいケーキが好きだ。',2,'the beautiful cake 全体が like のO。beautiful だけをCにしない。'),
 Q('p5','patterns',['They','named','the dog','Pochi.'],['S','V','O','C'],'彼らは犬をポチと名付けた。',3,'Pochi は the dog の名（C）。第5文型。'),
 Q('p6','patterns',['She','gave','him','some bread.'],['S','V','O','O'],'彼女は彼にパンをあげた。',3,'some bread は渡す物O。him は受け取る人O。別々の対象。'),
 P('p7',['My friends','laughed','at the party.'],['S','V','M'],'友達はパーティーで笑った。','SV','at the party は場所のM。骨格はSV。'),
 P('p8',['My brother','became','a chef.'],['S','V','C'],'兄は料理人になった。','SVC','a chef は主語の正体を説明するC。'),
 P('p9',['The boy','made','a paper flower.'],['S','V','O'],'少年は紙の花を作った。','SVO','a paper flower は作った物O。'),
 P('p10',['My mother','bought','me','a new bag.'],['S','V','O','O'],'母は私に新しいバッグを買ってくれた。','SVOO','me と a new bag は受け取る人と物。2つのO。'),
 P('p11',['The story','made','us','sad.'],['S','V','O','C'],'その話は私たちを悲しませた。','SVOC','sad は us の状態を説明するC。'),
 Q('a1','advanced',['I','have to wash','the bowls','now.'],['S','V','O','M'],'今ボウルを洗わなければならない。',1,'have to wash＝洗わなければならない。このまとまりがV。'),
 Q('a2','advanced',['You',"don't have to bring",'a notebook.'],['S','V','O'],'ノートを持ってくる必要はない。',1,"don't have to bring はVのまとまり。しなくてもよい、の意味。"),
 Q('a3','advanced',['We','must not use','the oven.'],['S','V','O'],'私たちはオーブンを使ってはいけない。',1,'must not use＝使ってはいけない。禁止を表すVのまとまり。'),
 Q('a4','advanced',['She','likes','making cookies.'],['S','V','O'],'彼女はクッキーを作るのが好きだ。',2,'making cookies 全体が likes の対象O。'),
 Q('a5','advanced',['He','stayed','at home','because it rained.'],['S','V','M','M'],'雨が降ったので彼は家にいた。',3,'because it rained 全体は理由のM。中の it と rained は別の節のS・V。'),
 Q('a6','advanced',['What','did','you','buy?'],['O','V','S','V'],'あなたは何を買ったの？',0,'What はbuyの対象O。疑問文では前に出ている。'),
 Q('a7','advanced',['There','are','three cups','on the table.'],['X','V','S','M'],'机の上にカップが3つある。',2,'three cups は本来の主語S。There は導入、are はV。')
];
const GROUPS={all:'全24問',basic:'基本 6問',patterns:'文型 11問',advanced:'発展 7問'};
const TABS={roles:'基本の5つ',patterns:'五文型',tricky:'つまずき対策',practice:'練習問題'};
function chunks(ex,opts={}){
 const target=opts.target??-1,show=opts.show!==false;
 return '<div class="gc-chunks" aria-label="例文の語句">'+ex.chunks.map((w,i)=>{const role=ex.roles[i];const cls=show?'role-'+role:target===i?'gc-target':'role-blank';return '<div class="gc-chip '+cls+'"><span>'+esc(w)+'</span>'+(show?'<b>'+(role==='X'?'導入':role)+'</b>':target===i?'<b>？</b>':'')+'</div>';}).join('')+'</div>';
}
function example(ex){return '<div class="gc-example">'+chunks(ex)+'<p class="gc-ja">'+esc(ex.ja)+'</p><p class="gc-explain">'+esc(ex.why)+'</p></div>';}
function roleLessons(){return '<section class="gc-card gc-start"><h2>英文の骨組みをつかむ4つの手順</h2><ol><li><b>V</b> を探す。時制・助動詞を含めて、動詞のまとまりを読む。</li><li><b>S</b> を探す。誰・何がその動作や状態の主役か。</li><li>動作の対象は <b>O</b>、SやOの説明は <b>C</b>。</li><li>時・場所・理由などの付け足しを <b>M</b> として見る。</li></ol><p class="gc-note">単語の品詞（名詞・形容詞など）と、文中の役割（SVOCM）は別。語句を意味のまとまりで見るのがコツ。</p></section>'+ROLE_LESSONS.map(l=>'<section class="gc-card gc-role-lesson"><div class="gc-role-heading"><span class="gc-role-badge role-'+l.key+'">'+l.key+'</span><div><h2>'+esc(l.title)+'</h2><p>'+esc(l.ask)+'</p></div></div><p>'+esc(l.intro)+'</p><div class="gc-find"><b>見分け方</b><p>'+esc(l.find)+'</p></div>'+example(l.example)+'<p class="gc-warning"><b>注意</b> '+esc(l.warn)+'</p></section>').join('')+'<button class="primary gc-next-tab" data-study-action="tab" data-study-value="patterns">五文型を見比べる</button>'}
function patternLessons(){return '<section class="gc-card gc-start"><h2>五文型は、Mを除いた文の骨組み</h2><p>SとVが中心。OやCの数・関係で五つの文型に分かれる。Mがいくつ付いても、それだけで別の文型にはならないよ。</p><div class="gc-pattern-index">'+PATTERN_LESSONS.map(x=>'<span>'+x.pattern+'</span>').join('')+'</div></section>'+PATTERN_LESSONS.map(l=>'<section class="gc-card"><h2>'+esc(l.title)+'</h2><p>'+esc(l.why)+'</p>'+example(l.example)+'</section>').join('')+'<section class="gc-card"><h2>第4文型と第5文型の決定的な違い</h2><p><b>SVOO</b>：二つのOは「誰に・何を」。別の人や物。</p><p><b>SVOC</b>：後ろのCがOの様子や正体を説明する。</p>'+example(CONTRASTS[0].examples[2])+example(CONTRASTS[0].examples[3])+'</section><button class="primary gc-next-tab" data-study-action="tab" data-study-value="tricky">つまずき対策へ</button>'}
function trickyLessons(){return CONTRASTS.map(l=>'<section class="gc-card"><h2>'+esc(l.title)+'</h2><p>'+esc(l.lead)+'</p>'+l.examples.map(example).join('')+'</section>').join('')+'<button class="primary gc-next-tab" data-study-action="tab" data-study-value="practice">練習問題に挑戦する</button>'}
function listFor(group){return group==='all'?EXERCISES:EXERCISES.filter(x=>x.group===group);}
function gradeAnswer(q,value){return value===q.answer;}
function score(){const records=Object.values(state.records);return {n:records.length,ok:records.filter(x=>x.firstCorrect===true).length,mastered:records.filter(x=>x.everCorrect===true).length};}
function getQuestion(){const bank=listFor(state.group);return bank.length?bank[Math.min(Math.max(0,state.index),bank.length-1)]:EXERCISES[0];}
function practice(){
 const bank=listFor(state.group),q=getQuestion(),answered=state.answer!==null,result=gradeAnswer(q,state.answer),sc=score(),opts=q.type==='pattern'?PATTERNS:ROLES;
 const complete=state.index>=bank.length;
 if(complete)return '<section class="gc-card gc-finished"><h2>練習おつかれさま！</h2><p>ここまでの初回答え合わせ：'+sc.ok+' / '+sc.n+'問　正解できた問題：'+sc.mastered+' / '+EXERCISES.length+'問。</p><p>初回の記録は残しているよ。間違えた問題はもう一度ゆっくり確認しよう。</p><button class="primary" data-study-action="restart">もう一度練習する</button><button class="secondary" data-study-action="tab" data-study-value="roles">基本を復習する</button></section>';
 return '<section class="gc-card gc-practice"><div class="gc-practice-head"><h2>答え合わせつき練習</h2><span class="badge">'+(state.index+1)+' / '+bank.length+'</span></div><div class="gc-groups">'+Object.entries(GROUPS).map(([id,name])=>'<button data-study-action="group" data-study-value="'+id+'" class="'+(id===state.group?'active':'')+'">'+name+'</button>').join('')+'</div><p class="gc-progress-text">教室の初回正解 '+sc.ok+'/'+sc.n+'問　正解できた問題 '+sc.mastered+'/'+EXERCISES.length+'問</p><progress max="'+bank.length+'" value="'+Math.min(state.index+(answered?1:0),bank.length)+'"></progress><div class="gc-task"><h3>'+(q.type==='pattern'?'この英文は何文型？（Mを除く）':'枠で囲んだ語句はどの役割？')+'</h3>'+chunks(q,{target:q.target,show:answered})+'<p class="gc-ja">'+esc(q.ja)+'</p></div><div class="gc-options '+(q.type==='pattern'?'pattern-options':'')+'">'+opts.map(k=>'<button class="'+(q.type==='role'?'role-'+k:'')+(answered&&k===q.answer?' gc-correct':'')+(answered&&k===state.answer&&!result?' gc-incorrect':'')+'" data-study-action="answer" data-study-value="'+k+'" '+(answered?'disabled':'')+'><b>'+k+'</b>'+(q.type==='role'?'<small>'+R[k]+'</small>':'')+'</button>').join('')+'</div>'+(answered?'<div class="gc-feedback '+(result?'right':'wrong')+'" role="status"><b>'+(result?'正解！':'今回は '+q.answer+(q.type==='role'?'（'+R[q.answer]+'）':'')+' が正解')+'</b><p>'+esc(q.why)+'</p></div><div class="gc-practice-actions"><button class="secondary" data-study-action="retry">同じ問題を考え直す</button><button class="primary" data-study-action="next">'+(state.index===bank.length-1?'結果を見る':'次の問題へ')+'</button></div>':'<p class="gc-note">ゲームの売上には関係しないよ。間違っても安心して答えてみよう。</p>')+'</section>';
}
function render(){
 const sc=score(),tab=Object.hasOwn(TABS,state.tab)?state.tab:'roles';
 return '<div class="grammar-classroom" id="grammar-classroom"><section class="gc-hero"><div><span class="gc-eyebrow">PATISSERIE STUDY LAB</span><h1>文法教室</h1><p>英文を「意味のまとまり」と「役割」で理解しよう。S・V・O・C・Mを使える力に。</p><button class="secondary" data-nav="kitchen">厨房に戻る</button></div><img src="handdrawn/chef-notes.webp" alt="レシピノートを読むパティシエ"></section><nav class="gc-tabs" aria-label="文法教室メニュー">'+Object.entries(TABS).map(([id,n])=>'<button data-study-action="tab" data-study-value="'+id+'" class="'+(tab===id?'active':'')+'">'+n+'</button>').join('')+'</nav><div class="gc-small-progress">学習記録（ゲームとは別）　初回正解 '+sc.ok+' / '+sc.n+' 問　<span>全'+EXERCISES.length+'問</span></div>'+(tab==='roles'?roleLessons():tab==='patterns'?patternLessons():tab==='tricky'?trickyLessons():practice())+'</div>';
}
function act(action,value){
 if(action==='tab'&&Object.hasOwn(TABS,value))state.tab=value;
 else if(action==='group'&&Object.hasOwn(GROUPS,value)){state.group=value;state.index=0;state.answer=null;}
 else if(action==='answer'){
  if(state.answer!==null||state.index>=listFor(state.group).length)return;
  const q=getQuestion(),opts=q.type==='pattern'?PATTERNS:ROLES;if(!opts.includes(value))return;state.answer=value;
  const ok=gradeAnswer(q,value),old=state.records[q.id];state.records[q.id]=old?{...old,attempts:old.attempts+1,everCorrect:old.everCorrect||ok}:{firstCorrect:ok,everCorrect:ok,attempts:1};
 }else if(action==='retry'){state.answer=null;}
 else if(action==='next'&&state.answer!==null){state.index++;state.answer=null;}
 else if(action==='restart'){state.index=0;state.answer=null;}
 save();
}
if(typeof module!=='undefined'&&module.exports)module.exports={R,ROLE_LESSONS,PATTERN_LESSONS,CONTRASTS,EXERCISES,TABS,GROUPS,gradeAnswer,render,act,score,initial};
if(typeof window!=='undefined')window.GrammarClassroom={render,act};
})();
