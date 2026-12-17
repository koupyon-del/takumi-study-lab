/* Daily bilingual word order. Private cloud reporting; still separate from quiz history. */
(function(root){
'use strict';
const labels={S:'S（主語）',V:'V（動詞）',O:'O（目的語）',C:'C（補語）',M:'M（修飾語）'};
const gloss={S:'誰・何について述べるか。',V:'何をするか、どんな状態かを述べる中心。',O:'動作の対象や相手。「何を」「誰に」。',C:'主語や目的語が何か、どんな状態かを説明する語句。',M:'時・場所・方法などを付け足す語句。'};
// Japanese tiles correspond to the English roles; ja order is a model, not a claim of unique Japanese order.
const rows=[
['SVOM','I|ate|an apple|yesterday','私は|食べました|りんごを|昨日'],
['SVC','Mia|is|a student','ミアは|です|生徒'],
['SVM','Ken|runs|every morning','健は|走ります|毎朝'],
['SVOM','My sister|reads|books|after dinner','姉は|読みます|本を|夕食のあとに'],
['SVC','The soup|is|delicious','そのスープは|です|おいしい'],
['SVOM','We|will visit|the museum|tomorrow','私たちは|訪ねるつもりです|その博物館を|明日'],
['SVOO','Yui|gave|Ken|a book','由衣は|あげました|健に|本を'],
['SVOC','The news|made|me|happy','その知らせは|しました|私を|うれしく'],
['SVO','My brother|can cook|dinner','弟は|作れます|夕食を'],
['SVOM','They|are playing|tennis|now','彼らは|しています|テニスを|今'],
['SVOM','I|found|my keys|in the kitchen','私は|見つけました|鍵を|台所で'],
['SVCM','Leo|was|a student|last year','レオは|でした|生徒|去年'],
['SVO','She|does not like|milk','彼女は|好きではありません|牛乳が'],
['SVM','The birds|flew|over the lake','鳥たちは|飛びました|湖の上を'],
['SVOO','Dad|told|us|a story','父は|聞かせました|私たちに|お話を'],
['SVOC','We|named|the dog|Pochi','私たちは|名づけました|その犬を|ポチと'],
['SVOM','Aya|practices|the piano|after school','彩は|練習します|ピアノを|放課後に'],
['SVC','You|look|tired','あなたは|見えます|疲れているように'],
['SVOM','Tom|did not watch|TV|last night','トムは|見ませんでした|テレビを|昨夜'],
['SVOM','I|am making|a cake|now','私は|作っています|ケーキを|今'],
['SVM','The baby|slept|for two hours','赤ちゃんは|眠りました|２時間'],
['SVOM','My friend|will bring|a camera|tomorrow','友だちは|持ってくる予定です|カメラを|明日'],
['SVOC','She|painted|the door|blue','彼女は|塗りました|そのドアを|青く'],
['SVC','The room|became|quiet','部屋は|なりました|静かに'],
['SVOO','The teacher|showed|us|a picture','先生は|見せました|私たちに|写真を'],
['SVO','We|must finish|the work','私たちは|終えなければなりません|その作業を'],
['SVM','Sara|walks|to school','サラは|歩きます|学校まで'],
['SVOM','I|bought|a notebook|yesterday','私は|買いました|ノートを|昨日'],
['SVCM','The students|were|quiet|this morning','生徒たちは|でした|静か|今朝'],
['SVOM','Naomi|does not eat|breakfast|at home','ナオミは|食べません|朝食を|家で'],
['SVOC','His words|made|her|sad','彼の言葉は|しました|彼女を|悲しく'],
['SVOO','I|sent|Mia|a message','私は|送りました|ミアに|メッセージを'],
['SVM','My parents|arrived|at noon','両親は|着きました|正午に'],
['SVOM','The boys|are studying|English|now','少年たちは|勉強しています|英語を|今'],
['SVO','I|can make|cookies','私は|作れます|クッキーを'],
['SVC','My aunt|is|a doctor','おばは|です|医者'],
['SVOM','She|washed|the dishes|after lunch','彼女は|洗いました|食器を|昼食のあとに'],
['SVOC','This song|makes|me|sleepy','この歌は|します|私を|眠く'],
['SVOO','Grandpa|gave|me|a pen','祖父は|くれました|私に|ペンを'],
['SVOM','We|did not use|the computer|yesterday','私たちは|使いませんでした|そのコンピューターを|昨日'],
['SVOM','My sister|opened|the window|this morning','姉は|開けました|窓を|今朝'],
['SVC','The sky|became|dark','空は|なりました|暗く'],
['SVOO','Our coach|gave|us|some advice','コーチは|くれました|私たちに|アドバイスを'],
['SVOM','We|are cleaning|the classroom|now','私たちは|掃除しています|教室を|今'],
['SVM','The train|stopped|at the station','その電車は|停まりました|駅で'],
['SVOC','They|called|the cat|Tama','彼らは|呼びました|その猫を|タマと'],
['SVOM','Ben|will read|the letter|tonight','ベンは|読むつもりです|その手紙を|今夜'],
['SVCM','My brother|was|angry|yesterday','弟は|でした|不機嫌|昨日'],
['SVO','I|did not find|the answer','私は|見つけられませんでした|答えを'],
['SVM','Nana|laughed|at the party','奈々は|笑いました|パーティーで'],
['SVOC','We|kept|the room|clean','私たちは|保ちました|その部屋を|きれいに'],
['SVOO','My uncle|bought|me|a bag','おじは|買ってくれました|私に|かばんを'],
['SVOM','She|can play|the guitar|at home','彼女は|弾けます|ギターを|家で'],
['SVC','The test|was|a challenge','そのテストは|でした|難問'],
['SVOM','I|am writing|a letter|now','私は|書いています|手紙を|今'],
['SVOC','The joke|made|him|angry','その冗談は|しました|彼を|怒った状態に'],
['SVOM','We|grow|tomatoes|in the garden','私たちは|育てます|トマトを|庭で'],
['SVOO','Emma|showed|Dad|her notebook','エマは|見せました|父に|自分のノートを'],
['SVM','He|swims|on Fridays','彼は|泳ぎます|金曜日に'],
['SVOM','Lisa|did not finish|the book|last week','リサは|読み終えませんでした|その本を|先週'],
['SVC','We|are|friends','私たちは|です|友だち'],
['SVOC','The cold air|made|my hands|cold','冷たい空気は|しました|私の手を|冷たく'],
['SVOM','She|wrote|her name|on the card','彼女は|書きました|自分の名前を|カードに'],
['SVM','They|live|near the park','彼らは|住んでいます|公園の近くに'],
['SVOO','Mom|made|us|lunch','母は|作ってくれました|私たちに|昼食を'],
['SVOM','John|will clean|his room|tomorrow','ジョンは|掃除するつもりです|自分の部屋を|明日'],
['SVOM','We|are watching|a movie|now','私たちは|見ています|映画を|今'],
['SVC','Sam|became|a doctor','サムは|なりました|医者に'],
['SVOC','They|painted|the wall|white','彼らは|塗りました|その壁を|白く'],
['SVM','The dog|barked|at night','その犬は|ほえました|夜に'],
['SVOO','She|lent|me|an umbrella','彼女は|貸してくれました|私に|傘を'],
['SVO','They|do not need|a map','彼らは|必要としません|地図を'],
['SVCM','Kate|was|happy|this morning','ケイトは|でした|ご機嫌|今朝'],
['SVOM','Aki|read|a book|at the library','明は|読みました|本を|図書館で'],
['SVM','Yui|waited|at the bus stop','由衣は|待ちました|バス停で'],
['SVOC','This movie|made|us|sad','この映画は|しました|私たちを|悲しく'],
['SVOO','Tom|taught|me|a song','トムは|教えてくれました|私に|歌を'],
['SVOM','The children|can see|the mountain|from here','子どもたちは|見ることができます|その山を|ここから'],
['SVC','The leaves|turned|red','葉は|なりました|赤く'],
['SVOM','I|lost|my wallet|yesterday','私は|なくしました|財布を|昨日']
];
const expandedRows=[
['SVOM','Mina|finished|her homework|before dinner','ミナは|終えました|宿題を|夕食の前に'],
['SVCM','The movie|was|exciting|last night','その映画は|でした|わくわくする内容|昨夜'],
['SVM','My brother|laughed|during the show','弟は|笑いました|公演中に'],
['SVOO','My mother|bought|me|a notebook','母は|買ってくれました|私に|ノートを'],
['SVOC','We|called|our hamster|Momo','私たちは|呼びました|飼っているハムスターを|モモと'],
['SVOM','I|did not hear|the bell|this morning','私は|聞きませんでした|ベルの音を|今朝'],
['SVC','The cake|smells|good','そのケーキは|がします|いいにおい'],
['SVOMM','We|ate|sandwiches|at the park|at noon','私たちは|食べました|サンドイッチを|公園で|正午に'],
['SVOOM','The librarian|showed|me|a map|after lunch','司書さんは|見せてくれました|私に|地図を|昼食後に'],
['SVOC','The ending|made|us|happy','その結末は|しました|私たちを|うれしく'],
['SVOM','They|will practice|the song|tomorrow','彼らは|練習する予定です|その歌を|明日'],
['SVCM','The street|became|quiet|after sunset','その通りは|なりました|静かに|日が沈んだあとに'],
['SVMM','The players|ran|around the field|before practice','選手たちは|走りました|グラウンドの周りを|練習前に'],
['SVOO','Saki|gave|her brother|two tickets','咲は|渡しました|弟に|チケットを２枚'],
['SVOCM','Dad|painted|the shelf|green|last weekend','父は|塗りました|棚を|緑に|先週末'],
['SVOM','My cousin|is reading|a magazine|right now','いとこは|読んでいます|雑誌を|今'],
['SVC','Their plan|sounds|interesting','彼らの計画は|聞こえます|面白そうに'],
['SVM','The bus|arrives|at seven','そのバスは|到着します|７時に'],
['SVOO','Haru|sent|his friend|an email','ハルは|送りました|友だちに|メールを'],
['SVOC','The team|kept|the door|open','チームは|しておきました|ドアを|開けたままに'],
['SVOM','Kota|washed|his hands|before lunch','コウタは|洗いました|手を|昼食前に'],
['SVCM','The children|were|sleepy|after the trip','子どもたちは|でした|眠そう|遠足のあとに'],
['SVM','The dancers|practiced|until five','ダンサーたちは|練習しました|５時まで'],
['SVOO','I|lent|Aya|my dictionary','私は|貸しました|彩に|自分の辞書を'],
['SVOC','The game|made|the children|excited','そのゲームは|させました|子どもたちを|わくわく'],
['SVOM','Rina|does not play|the piano|on Sundays','リナは|弾きません|ピアノを|日曜日には'],
['SVC','The tea|tastes|bitter','そのお茶は|です|苦い味'],
['SVMM','They|waited|outside the hall|before the concert','彼らは|待ちました|ホールの外で|コンサートの前に'],
['SVOOM','We|sent|our teacher|a card|last month','私たちは|送りました|先生に|カードを|先月'],
['SVOC','We|named|the puppy|Sora','私たちは|名づけました|子犬を|ソラと'],
['SVOMM','I|met|a friend|near the station|after school','私は|会いました|友だちに|駅の近くで|放課後に'],
['SVC','The water|became|warm','その水は|なりました|温かく'],
['SVM','The baby|smiled|in the photo','赤ちゃんは|笑っていました|写真の中で'],
['SVOO','The guide|told|us|a funny story','ガイドさんは|話しました|私たちに|面白い話を'],
['SVOCM','We|painted|the signs|yellow|this afternoon','私たちは|塗りました|看板を|黄色に|今日の午後'],
['SVOM','Aki|did not bring|his umbrella|yesterday','アキは|持ってきませんでした|傘を|昨日'],
['SVCM','The garden|looked|beautiful|in the morning','その庭は|見えました|美しく|朝に'],
['SVM','The band|played|on the stage','そのバンドは|演奏しました|舞台で'],
['SVOO','My sister|made|me|tea','姉は|いれてくれました|私に|お茶を'],
['SVOC','This music|makes|me|calm','この音楽は|させます|私を|落ち着いた気持ちに']
];
const count=20, startExpanded='2026-12-19', expandedRevision='20261219bank2', legacyRevision='20261213q14';
const key='takumi-daily-order-v1';
function day(){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(p=>[p.type,p.value]));
 return parts.year+'-'+parts.month+'-'+parts.day;
}
function revisionFor(date){return date>=startExpanded?expandedRevision:legacyRevision;}
function skill(row){
 const [code,en]=row, core=code.replace(/M+$/,'');
 if (/\|(did|does|do) not /.test(en))return 'negative';
 return core==='SVOO'?'two-objects':core==='SVOC'?'object-state':core==='SVC'?'subject-state':code.endsWith('MM')?'two-modifiers':core==='SV'?'no-object':'object';
}
const skillTexts={
 negative:['否定文','did not / does not の直後は、動詞の原形。時制は did や does が引き受ける。'],
 'two-objects':['渡す相手と物','人と物に分けよう。例：gave / her / a book の her は相手、a book は物。どちらも O（目的語）。'],
 'object-state':['目的語の状態','O（目的語）の人や物が、どんな状態かを説明するのが C（補語）。'],
 'subject-state':['主語の説明','主語が何か・どんな様子かを言う語は C（補語）。動作の対象とは違うよ。'],
 'two-modifiers':['時と場所','文の骨組みの後ろに場所と時を加える。どちらも M（修飾語）。'],
 'no-object':['目的語のない文','その動詞だけで動作が伝わる文。どこで・いつを表す語は O（目的語）ではなく M（修飾語）。'],
 object:['動作の対象','V（動詞）のあとで「何を？」に答えるのが O（目的語）。いつ・どこでは M（修飾語）。']
};
function deck(date,revision=revisionFor(date)){
 const n=Math.floor(Date.parse(date+'T00:00:00Z')/86400000);
 const modern=revision===expandedRevision;
 const source=modern?[...expandedRows,...rows]:rows;
 const seed=modern?n-Math.floor(Date.parse(startExpanded+'T00:00:00Z')/86400000):n;
 const blocks=source.length/count;
 const group=((seed%blocks)+blocks)%blocks, cycle=Math.floor(seed/blocks);
 const offset=((cycle*7)%count+count)%count;
 return Array.from({length:count},(_,i)=>{
  const ix=(offset+i*7)%count+group*count, row=source[ix];
  const [code,en,ja]=row;
  const id=modern?(ix<expandedRows.length?rows.length+ix:ix-expandedRows.length):ix;
  return {id,code,en:en.split('|'),ja:ja.split('|'),forward:(i+cycle)%2===0,topic:skill(row),expanded:id>=rows.length};
 });
}
function model(q){
 const indices=q.ja.map((_,i)=>i);
 return [...indices.filter(i=>q.code[i]==='M'),...indices.filter(i=>!['M','V'].includes(q.code[i])),1];
}
function check(q,phase,order){
 const indices=q.ja.map((_,i)=>i);
 if(order.length!==indices.length || new Set(order).size!==indices.length) return false;
 if(order.some(i=>!indices.includes(i)))return false;
 const modifiers=indices.filter(i=>q.code[i]==='M');
 const core=indices.filter(i=>q.code[i]!=='M');
 if(phase!=='ja'){
  if(!q.expanded)return indices.every((i,p)=>i===order[p]);
  return core.every((i,p)=>i===order[p])&&order.slice(core.length).every(i=>modifiers.includes(i));
 }
 const sameCore=order.at(-1)===1 && order.filter(i=>q.code[i]!=='M' && i!==1).join(',')===core.filter(i=>i!==1).join(',');
 if(!q.expanded||!sameCore)return sameCore;
 // Keep a predicate's complementary phrase together in Japanese (e.g. 静かに＋なりました).
 const last=q.code.includes('C')?q.code.indexOf('C'):-1;
 return last<0||order.at(-2)===last;
}
function japanese(q){
 return model(q).map(i=>q.ja[i]).join('')+'。';
}
function english(q){return q.en.join(' ')+'.';}
// Only the dragged tile moves. An invalid/cancelled drop returns the exact prior order.
function moveTile(order, tile, drop, size){
 if(!Number.isInteger(tile)||tile<0||tile>=size||!drop)return order;
 if(drop.kind==='bank')return order.includes(tile)?order.filter(i=>i!==tile):order;
 if(drop.kind!=='end'&&(drop.kind!=='before'&&drop.kind!=='after'||tile===drop.anchor||!order.includes(drop.anchor)))return order;
 const next=order.filter(i=>i!==tile);
 const pos=drop.kind==='end'?next.length:next.indexOf(drop.anchor)+(drop.kind==='after'?1:0);
 next.splice(pos,0,tile);
 return next.length===order.length&&next.every((i,j)=>i===order[j])?order:next;
}
function validRun(s){
 return !!s && /^\d{4}-\d{2}-\d{2}$/.test(s.date) && Number.isFinite(Date.parse(s.date+'T00:00:00Z'))
   && Array.isArray(s.answers) && s.answers.length<=count && s.answers.every(x=>typeof x==='boolean');
}
function pendingRows(run,uid){
 if(!validRun(run)||!uid||run.owner!==uid)return [];
 const items=deck(run.date,run.revision);
 const synced=Number.isInteger(run.synced)?Math.max(0,run.synced):0;
 return run.answers.slice(synced).map((result,i)=>({
  user_id:uid,study_date:run.date,run_id:run.id,question_no:synced+i+1,
  bank_item:items[synced+i].id,bank_revision:run.revision,independent_correct:result
 }));
}
// Offline tutor helper. Pass one learner's first run per date from the authorized sync.
 // A false first-pass flag is not an observed wrong answer: it also includes viewing/skipping.
function reviewTopics(records){
 const known=new Set([legacyRevision,expandedRevision]);
 const grouped=new Map(), seen=new Set();
 for(const record of records){
  const {study_date:date,bank_revision:revision,bank_item:id,independent_correct:ok}=record;
  if(!known.has(revision)||typeof ok!=='boolean'||!/^\d{4}-\d{2}-\d{2}$/.test(date))continue;
  const q=deck(date,revision).find(item=>item.id===id), key=date+':'+id;
  if(!q||seen.has(key))continue;
  seen.add(key);
  if(!grouped.has(q.topic))grouped.set(q.topic,{attempted:0,independent:0,checkDays:new Set(), distinct:new Set()});
  const group=grouped.get(q.topic);
  group.attempted++;
  if(ok)group.independent++;
  else{group.checkDays.add(date);group.distinct.add(id);}
 }
 return [...grouped].map(([topic,g])=>({
  topic,label:skillTexts[topic][0],attempted:g.attempted,independent:g.independent,
  checkDays:g.checkDays.size,distinctNonIndependent:g.distinct.size,
  priority:g.checkDays.size>=2&&g.distinct.size>=2
 })).sort((a,b)=>Number(b.priority)-Number(a.priority)||b.checkDays-a.checkDays||
  b.distinctNonIndependent-a.distinctNonIndependent||a.topic.localeCompare(b.topic));
}
if(typeof module==='object'&&module.exports){module.exports={deck,model,check,labels,rows,expandedRows,revisionFor,skill,skillTexts,reviewTopics,validRun,pendingRows,moveTile};return;}
const wrap=document.querySelector('.wrap');
if(!wrap||typeof show!=='function')return;
const make=(tag,text,cls)=>{const el=document.createElement(tag); if(text)el.textContent=text;if(cls)el.className=cls;return el;};
const screen=make('section',null,'screen ts-role-screen'); screen.id='ts-role-daily';wrap.append(screen);
let state, batch, date, back, backLabel, phase, placed, picked, dirty, note, reveal, q;
let tapMode=false, clearDrag=null;
const draftPrefix=key+':draft:';
const runPrefix=key+':run:', activePrefix=key+':active:', migratedKey=key+':legacy-copied';
let owner=null, authKnown=false, flight=false, rerun=false, lastSync='', retryTimer;
const client=typeof sb!=='undefined'?sb:null;
function get(k){try{return root.localStorage.getItem(k);}catch(_){return null;}}
function put(k,v){try{root.localStorage.setItem(k,v);return true;}catch(_){return false;}}
function json(value){try{return JSON.parse(value);}catch(_){return null;}}
function legacy(){
 const old=json(get(key));
 if(validRun(old)&&old.answers.length&&!get(migratedKey))return old;
 return null;
}
function getRun(id){
 if(!id)return null;
 const found=json(get(runPrefix+id));
 return found?.id===id&&validRun(found)?found:null;
}
function saveRun(run){
 const old=getRun(run.id);
 if(old){
  const earlier=old.answers.length>run.answers.length?old.answers:run.answers;
  run={...run,answers:earlier,owner:old.owner||run.owner,synced:Math.max(old.synced||0,run.synced||0)};
 }
 return put(runPrefix+run.id,JSON.stringify(run));
}
function allRuns(){
 const found=[];
 try{
  for(let i=0;i<root.localStorage.length;i++){
   const k=root.localStorage.key(i);
   if(k?.startsWith(runPrefix)){
    const run=getRun(k.slice(runPrefix.length));
    if(run?.answers.length)found.push(run);
   }
  }
 }catch(_){}
 return found;
}
function makeRun(d,answers=[],revision=revisionFor(d)){
 const id=root.crypto.randomUUID();
 return {date:d,answers,id,revision,owner,synced:0};
}
function importLegacy(){
 const old=legacy();
 if(!old)return null;
 const run=makeRun(old.date,old.answers.slice(),'legacy-v1');
 if(saveRun(run)){
  put(migratedKey,run.id);
  if(!get(activePrefix+run.date))put(activePrefix+run.date,run.id);
 }
 return run;
}
function saved(d){
 const current=getRun(get(activePrefix+d));
 if(current&&(!authKnown||!current.owner||current.owner===owner))return current;
 const old=legacy();
 if(old?.date===d)return importLegacy()||makeRun(d);
 return makeRun(d);
}
function paintSync(message){
 lastSync=message;
 for(const el of document.querySelectorAll('[data-daily-order-sync]'))el.textContent=message;
}
async function sync(){
 if(!client)return;
 if(flight){rerun=true;return;}
 flight=true;
 try{
  const {data,error}=await client.auth.getSession();
  if(error)throw error;
  owner=data?.session?.user?.id||null;authKnown=true;
  if(!owner){paintSync('語順ドリル：未ログイン。この端末に保存');return;}
  const uid=owner;
  importLegacy();
  // Include the visible run if localStorage is full or unavailable.
  const map=new Map(allRuns().map(run=>[run.id,run]));
  if(state?.answers.length&&!map.has(state.id))map.set(state.id,state);
  for(const run of map.values()){
   if(run.owner&&run.owner!==uid)continue;
   if(!run.owner){run.owner=uid;saveRun(run);if(state?.id===run.id)state.owner=uid;}
   const batch=pendingRows(run,uid);
   if(!batch.length)continue;
   paintSync('語順ドリル：クラウドに保存中…');
   const {error:failure}=await client.from('daily_order_answers').upsert(batch,{
    onConflict:'user_id,study_date,run_id,question_no',ignoreDuplicates:true
   });
   if(failure)throw failure;
   run.synced=run.answers.length;
   saveRun(run);
   if(state?.id===run.id)state.synced=Math.max(state.synced||0,run.synced);
  }
  clearTimeout(retryTimer);
  paintSync('語順ドリル：クラウド同期済み');
 }catch(_){
  paintSync('語順ドリル：同期保留。接続が戻ると再試行します');
  clearTimeout(retryTimer);
  retryTimer=setTimeout(sync,15000);
 }finally{
  flight=false;
  if(rerun){rerun=false;void sync();}
 }
}
function syncLine(){
 const el=make('p',lastSync,'ts-role-help');
 el.dataset.dailyOrderSync='';
 return el;
}
function button(text,fn,primary=false){
 const b=make('button',text,primary?'ts-role-primary':'ts-role-secondary');b.type='button';b.onclick=fn;return b;
}
function h(text){screen.append(make('h3',text));}
function p(text,cls){screen.append(make('p',text,cls));}
function start(parent,label='← 語順と文の役割'){
 back=parent;backLabel=label;date=day();state=saved(date);batch=deck(date,state.revision);load();show(screen.id);void sync();
}
function stash(){
 // Leave completed answers and their sync untouched. Only the current board is saved locally.
 saveRun(state);put(activePrefix+state.date,state.id);
 put(draftPrefix+state.id,JSON.stringify({n:state.answers.length,id:q.id,phase,placed,picked,dirty,reveal,note}));
}
function setPhase(value){phase=value;placed=[];picked=null;note='';reveal=false;stash();render();}
function load(){
 dirty=false;
 if(state.answers.length>=count){results();return;}
 q=batch[state.answers.length];
 const savedDraft=json(get(draftPrefix+state.id));
 const allowed=q.forward?['bridge','en']:['ja'];
 if(savedDraft?.n===state.answers.length&&savedDraft.id===q.id&&allowed.includes(savedDraft.phase)
    &&Array.isArray(savedDraft.placed)&&new Set(savedDraft.placed).size===savedDraft.placed.length
    &&savedDraft.placed.every(i=>Number.isInteger(i)&&i>=0&&i<q.ja.length)){
  phase=savedDraft.phase;placed=savedDraft.placed;picked=Object.hasOwn(labels,savedDraft.picked)?savedDraft.picked:null;
  dirty=savedDraft.dirty===true;reveal=savedDraft.reveal===true;
  note=typeof savedDraft.note==='string'?savedDraft.note:'';
  render();return;
 }
 setPhase(allowed[0]);
}
function rotateIndices(n,seed){
 const a=Array.from({length:n},(_,i)=>i);for(let j=n-1;j>0;j--){const k=((seed*(j+3)+11*j)%997)%(j+1);[a[j],a[k]]=[a[k],a[j]];}
 if(a.every((v,i)=>v===i))a.reverse();return a;
}
function shell(title){clearDrag?.();clearDrag=null;screen.replaceChildren(button(backLabel,back),make('h2',title));}
function saveAnswer(){
 try{root.localStorage.removeItem(draftPrefix+state.id);}catch(_){}
 state.answers.push(!dirty);
 saveRun(state);
 put(activePrefix+state.date,state.id);
 load();show(screen.id);void sync();
}
function announce(message){note=message;stash();render();screen.querySelector('[role=status]')?.focus({preventScroll:true});}
function renderBoard(pieces){
 const board=make('div',null,tapMode?'ts-order-board ts-order-tap':'ts-order-board');
 const pool=make('div',null,'ts-order-bank');
 const list=make('div',null,'ts-order-answer');
 pool.setAttribute('role','group');pool.setAttribute('aria-label','語句の置き場');
 list.setAttribute('role','group');list.setAttribute('aria-label','並べた順');
 const help=make('p',tapMode?'語句をタップして置く・戻す。並べた順は矢印で変えられます。':'語句を指でつかみ、「並べた順」へ。置いた語句もドラッグで移動・返却できます。','ts-role-help');
 const mode=button(tapMode?'ドラッグ操作に戻す':'ドラッグしづらいときはタップで操作',()=>{
  tapMode=!tapMode;render();screen.querySelector('.ts-order-mode')?.focus({preventScroll:true});
 });
 mode.classList.add('ts-order-mode');
 function move(i,where,focus=false){
  const next=moveTile(placed,i,where,pieces.length);
  if(next===placed)return;
  placed=next;note='';stash();render();
  if(focus)screen.querySelector('[data-order-tile="'+i+'"]')?.focus({preventScroll:true});
 }
 function neighbor(i,dir){
  const anchor=placed[placed.indexOf(i)+dir];
  if(anchor!==undefined)move(i,{kind:dir<0?'before':'after',anchor},true);
 }
 function tile(i,onBoard){
  const b=button(pieces[i],e=>{
   if(e.detail!==0&&!tapMode)return;
   move(i,{kind:onBoard?'bank':'end'},e.detail===0);
  });
  b.classList.add('ts-order-tile');b.dataset.orderTile=String(i);
  b.dataset[onBoard?'placed':'tile']=String(i);if(phase==='en')b.lang='en';
  if(onBoard)b.onkeydown=e=>{
   const dir={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[e.key];
   if(dir){e.preventDefault();neighbor(i,dir);}
  };
  return b;
 }
 for(const i of rotateIndices(pieces.length,q.id+1+(phase==='en'?47:0))){
  const cell=make('div',null,'ts-order-bank-cell');
  const b=tile(i,false);
  if(placed.includes(i)){b.classList.add('ts-order-placeholder');b.disabled=true;b.removeAttribute('data-order-tile');b.removeAttribute('data-tile');b.setAttribute('aria-hidden','true');}
  cell.append(b);pool.append(cell);
 }
 for(const i of placed){
  const row=make('div',null,'ts-order-row');row.dataset.orderAnchor=String(i);
  row.append(tile(i,true));
  if(tapMode){
   for(const [label,dir] of [['↑',-1],['↓',1]]){
    const arrow=button(label,()=>neighbor(i,dir));
    arrow.setAttribute('aria-label',pieces[i]+(dir<0?'を前へ':'を後ろへ'));
    arrow.disabled=placed[placed.indexOf(i)+dir]===undefined;row.append(arrow);
   }
  }
  list.append(row);
 }
 const end=make('div',placed.length?'ここに置くと末尾へ':'ここに語句を置く','ts-order-end');list.append(end);
 board.append(help,mode,make('h3','語句の置き場'),pool,make('h3','並べた順'),list);
 screen.append(board);
 if(tapMode)return;
 let drag=null;
 function locate(x,y){
  const el=document.elementFromPoint(x,y);
  if(!el)return null;
  if(pool.contains(el))return {kind:'bank',el:pool};
  if(!list.contains(el))return null;
  const row=el.closest('[data-order-anchor]');
  if(!row)return {kind:'end',el:end};
  const rect=row.getBoundingClientRect();
  return {kind:y<rect.top+rect.height/2?'before':'after',anchor:Number(row.dataset.orderAnchor),el:row};
 }
 function clear(){
  if(!drag)return;
  const prev=drag;drag=null;
  prev.ghost?.remove();prev.from.classList.remove('ts-order-source');
  if(prev.mark)delete prev.mark.dataset.orderDrop;
  if(board.hasPointerCapture(prev.id))board.releasePointerCapture(prev.id);
 }
 clearDrag=clear;
 board.addEventListener('pointerdown',e=>{
  const from=e.target.closest('[data-order-tile]');
  if(drag||!from||!board.contains(from)||e.button!==0)return;
  drag={id:e.pointerId,tile:Number(from.dataset.orderTile),from,x:e.clientX,y:e.clientY};
  board.setPointerCapture(e.pointerId);
 });
 board.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  if(!drag.ghost){
   if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;
   drag.ghost=make('div',pieces[drag.tile],'ts-order-ghost');
   drag.ghost.setAttribute('aria-hidden','true');document.body.append(drag.ghost);
   drag.from.classList.add('ts-order-source');
  }
  if(e.cancelable)e.preventDefault();
  drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px';
  if(drag.mark)delete drag.mark.dataset.orderDrop;
  const at=locate(e.clientX,e.clientY);
  drag.mark=at?.el;if(at)at.el.dataset.orderDrop=at.kind;
 });
 board.addEventListener('pointerup',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const i=drag.tile,at=drag.ghost?locate(e.clientX,e.clientY):null;
  clear();
  if(at)move(i,at);
 });
 for(const type of ['pointercancel','lostpointercapture'])
  board.addEventListener(type,e=>{if(drag?.id===e.pointerId)clear();});
}
const orderStyle=make('style');
orderStyle.textContent=`
#ts-role-daily .ts-order-bank{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;padding:6px;border-radius:10px;background:#f4f6f9}
#ts-role-daily .ts-order-bank-cell{display:flex;min-width:0}
#ts-role-daily .ts-order-tile{touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;min-height:44px;overflow-wrap:anywhere;flex:1;min-width:0;width:100%;margin:0}
#ts-role-daily .ts-order-tap .ts-order-tile{touch-action:auto;cursor:pointer}
#ts-role-daily .ts-order-placeholder{visibility:hidden;pointer-events:none}
#ts-role-daily .ts-order-answer{display:grid;gap:4px;min-height:48px;padding:5px;border:2px dashed #748397;border-radius:10px;background:#fff}
#ts-role-daily .ts-order-row{position:relative;display:flex;gap:4px;min-width:0}
#ts-role-daily .ts-order-row[data-order-drop="before"]::before,#ts-role-daily .ts-order-row[data-order-drop="after"]::after{content:'';position:absolute;left:0;right:0;height:3px;background:#18795f;z-index:1;pointer-events:none}
#ts-role-daily .ts-order-row[data-order-drop="before"]::before{top:-2px}
#ts-role-daily .ts-order-row[data-order-drop="after"]::after{bottom:-2px}
#ts-role-daily .ts-order-end{display:grid;place-items:center;min-height:36px;color:#475769;font-size:.9rem}
#ts-role-daily [data-order-drop="end"],#ts-role-daily [data-order-drop="bank"]{background:#d9f3e9}
#ts-role-daily .ts-order-source{opacity:.45}
#ts-role-daily .ts-order-mode{font-size:.85rem;min-height:44px}
.ts-order-ghost{position:fixed;transform:translate(-50%,-125%);z-index:2147483647;pointer-events:none;padding:8px 12px;border-radius:8px;background:#195e50;color:white;box-shadow:0 2px 8px #0004;max-width:85vw;overflow-wrap:anywhere}
`;
document.head.append(orderStyle);
function render(){
 shell('毎日の語順ドリル');
 p('今日の '+(state.answers.length+1)+'／'+count+'問　｜　'+(q.forward?'日本語 → 英語':'英語 → 日本語'),'ts-role-help');
 if(q.forward){
  p(japanese(q),'ts-role-prompt');
  p(phase==='bridge'?'① 日本語の語句を英語の順に置こう。この練習では時・場所のまとまりは文の骨組みのあとに。':'② 同じ文を英語にしよう。この練習では時・場所のまとまりは文の骨組みのあとに。','ts-role-help');
 }else{
  p(english(q),'ts-role-prompt');screen.querySelector('.ts-role-prompt').lang='en';
  p('英語の意味どおり、自然な日本語に。動作・状態を述べる語句は最後に。','ts-role-help');
 }
 if(reveal){
  if(placed.length)p('あなたが並べた順：'+placed.map(i=>(phase==='en'?q.en:q.ja)[i]).join(' ／ '),'ts-role-help');
  h('見本の文の骨組み');
  p(q.en.map((x,i)=>x+'［'+labels[q.code[i]]+'］').join(' ／ '),'ts-role-help');
  p('和訳：'+japanese(q));
  const [topic,idea]=skillTexts[q.topic];
  p(topic+'：'+idea,'ts-role-help');
  screen.append(button(state.answers.length+1===count?'今日の結果を見る':'次の問題へ',saveAnswer,true));
 }else{
  const pieces=phase==='en'?q.en:q.ja;
  renderBoard(pieces);
  if(phase==='bridge')p(q.code.split('').map(c=>labels[c]).join(' → '),'ts-role-help');
  const roleIx=[...new Set(q.code)].map(c=>q.code.indexOf(c))[(state.answers.length+Math.floor(Date.parse(date+'T00:00:00Z')/86400000))%new Set(q.code).size];
  if(phase!=='bridge'){
   h('英文の「'+q.en[roleIx]+'」の役割は？');
   if(phase==='ja')p('日本語を並べたら、上の英文に戻って役割を選ぼう。','ts-role-help');
   const options=make('div',null,'ts-role-pool ts-role-palette');
   for(const [c,name] of Object.entries(labels)){
    const b=button(name,()=>{picked=c;stash();render();screen.querySelector('[data-role="'+c+'"]')?.focus({preventScroll:true});});b.dataset.role=c;b.setAttribute('aria-pressed',String(c===picked));options.append(b);
   }
   screen.append(options);
  }
  screen.append(button('答え合わせ',()=>{
   if(placed.length!==pieces.length)return announce('まず、すべての語句を置こう。');
   if(!check(q,phase,placed)){dirty=true;return announce(phase==='ja'?'まず主語を見つけ、何をしたか・どんな状態だったかを表す語を文末に。時の語句は文末の語より前に置こう。':'誰が・どうする、の順と、「何を」「いつ」の位置を見直そう。');}
   if(phase==='bridge'){setPhase('en');show(screen.id);return;}
   if(!picked)return announce('語順は合っています。語句の役割も選ぼう。');
   if(picked!==q.code[roleIx]){dirty=true;return announce('語順は合っています。役割のヒント：'+gloss[q.code[roleIx]]);}
   note='語順も役割も正解。';reveal=true;stash();render();screen.querySelector('[role=status]')?.focus({preventScroll:true});
  },true));
  screen.append(button('見本を見る',()=>{dirty=true;note='答えを確認し、次の文で試そう。';reveal=true;stash();render();screen.querySelector('h3')?.scrollIntoView?.({block:'start'});}));
  screen.append(button('この問題を飛ばす（次へ）',()=>{dirty=true;saveAnswer();}));
 }
 const status=make('p',note,'ts-role-status');status.setAttribute('role','status');status.tabIndex=-1;screen.append(status);
}
function results(){
 shell('今日の語順ドリル完了');
 p('20問に取り組みました。最初から自力でできたのは '+state.answers.filter(Boolean).length+'／20問。');
 p('明日は別の20問。もう一度練習しても、今回の結果は残ります。','ts-role-help');
 screen.append(syncLine(),button('今日の20問をもう一度',()=>{
  state=makeRun(date);batch=deck(date,state.revision);saveRun(state);put(activePrefix+state.date,state.id);load();show(screen.id);
 }));
}
function mountHomeShortcut(){
 const home=document.getElementById('home'), header=home?.querySelector('.top');
 if(!header||document.getElementById('ts-daily-order-home'))return;
 const section=make('section',null,'ts-daily-order-home');
 section.id='ts-daily-order-home';section.setAttribute('aria-labelledby','ts-daily-order-home-title');
 const info=make('div',null,'ts-daily-order-home-info');
 const tag=make('p','英語文法・20問','ts-daily-order-home-meta');
 const title=make('h2','毎日の語順ドリル');title.id='ts-daily-order-home-title';
 const details=make('p','途中なら、次は続きから開きます。','ts-daily-order-home-details');
 const open=button('今日のドリルを開く',()=>start(()=>{show('home');open.focus({preventScroll:true});},'← ホーム'));
 open.className='ts-daily-order-home-open';
 info.append(tag,title,details,syncLine());section.append(info,open);
 // The paper navigator mounts first. Insert before it without duplicating its entry point.
 header.after(section);
 const css=make('style');
 css.textContent='.ts-daily-order-home{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:13px 15px;margin:12px 0;background:#fff1cb;color:#35200e;border:2px solid #ba781a;border-radius:15px}.ts-daily-order-home-info{min-width:0}.ts-daily-order-home h2{font-size:19px;line-height:1.35;margin:1px 0 2px}.ts-daily-order-home p{margin:0;line-height:1.55}.ts-daily-order-home-meta{font-size:12px;font-weight:800;color:#693d10}.ts-daily-order-home-details{font-size:12px;color:#5a3d22}.ts-daily-order-home-open{min-height:44px;padding:8px 14px;border:1px solid #67390f;border-radius:10px;background:#67390f;color:#fff;font-weight:750;cursor:pointer}.ts-daily-order-home-open:hover{background:#512c0a}.ts-daily-order-home-open:focus-visible{outline:2px solid #241207;outline-offset:3px}@media(max-width:520px){.ts-daily-order-home-open{width:100%}}';
 document.head.append(css);
}
root.TakumiDailyOrder={start,progress:()=>saved(day()).answers.length,sync};
mountHomeShortcut();
if(client){
 client.auth.onAuthStateChange((_event,session)=>{
  owner=session?.user?.id||null;authKnown=true;
  setTimeout(sync,0);
 });
 root.addEventListener('online',sync);
 root.addEventListener('focus',sync);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)void sync();});
 void sync();
}
})(typeof window==='undefined'?globalThis:window);
