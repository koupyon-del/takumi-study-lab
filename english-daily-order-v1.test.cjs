const assert=require('node:assert/strict');
const {deck,model,check,labels,rows}=require('./english-daily-order-v1');
assert.equal(rows.length,80);
assert.equal(new Set(rows.map(row=>row[1])).size,80);
for(const [code,en,ja] of rows){
 assert.match(code,/^SV(?:OO|OC|O|C)?M?$/);
 assert.equal(en.split('|').length,code.length);
 assert.equal(ja.split('|').length,code.length);
 assert.ok([...code].every(c=>labels[c]));
}
const days=Array.from({length:4},(_,i)=>deck('2026-12-'+(13+i)));
assert.equal(new Set(days.flat().map(q=>q.id)).size,80);
for(const batch of days){
 assert.equal(batch.filter(q=>q.forward).length,10);
 assert.equal(new Set(batch.map(q=>q.code.replace(/M$/,''))).size,5);
 for(const q of batch){
  const direct=q.en.map((_,i)=>i);
  const ja=model(q);
  assert.ok(check(q,'bridge',direct));
  assert.ok(check(q,'en',direct));
  assert.ok(check(q,'ja',ja));
  assert.ok(!check(q,'en',direct.slice(1)));
  assert.ok(!check(q,'ja',direct));
  if(q.code.includes('M')){
   const m=q.code.indexOf('M');
   assert.ok(check(q,'ja',[...ja.slice(1,-1),m,1]));
  }
 }
}
console.log('80 unique sentences; daily rotations and both directions OK');

const today14=days[0][13];
assert.equal(today14.forward,false);
assert.equal(today14.en.join(' '),'Leo was a student last year');
assert.deepEqual(today14.ja,['レオは','でした','生徒','去年']);
for (const order of [[3,0,2,1],[0,3,2,1]])assert.ok(check(today14,'ja',order),'Either natural Japanese time position is accepted');

const {validRun,pendingRows}=require('./english-daily-order-v1');
const legacy={id:'1',owner:'learner',date:'2026-12-13',revision:'legacy-v1',answers:[true,false,true],synced:1};
assert.ok(validRun(legacy));
assert.ok(!validRun({...legacy,answers:[null]}));
assert.ok(!validRun({...legacy,answers:Array(21).fill(true)}));
assert.deepEqual(pendingRows(legacy,'other-account'),[]);
assert.deepEqual(pendingRows(legacy,null),[]);
assert.deepEqual(pendingRows(legacy,'learner').map(x=>[x.question_no,x.bank_item,x.independent_correct,x.study_date]),
 [[2,days[0][1].id,false,'2026-12-13'],[3,days[0][2].id,true,'2026-12-13']]);
assert.deepEqual(pendingRows({...legacy,synced:3},'learner'),[]);

const {moveTile}=require('./english-daily-order-v1');
const initial=Object.freeze([3,0,2]);
assert.equal(moveTile(initial,0,null,4),initial,'Dropping outside never changes the answer');
assert.equal(moveTile(initial,0,{kind:'before',anchor:0},4),initial,'Dropping on itself is a no-op');
assert.equal(moveTile(initial,3,{kind:'before',anchor:0},4),initial,'Already in that position');
assert.equal(moveTile(initial,0,{kind:'before',anchor:8},4),initial,'Stale target is a no-op');
assert.deepEqual(moveTile(initial,1,{kind:'before',anchor:2},4),[3,0,1,2]);
assert.deepEqual(moveTile(initial,3,{kind:'after',anchor:2},4),[0,2,3]);
assert.deepEqual(moveTile(initial,3,{kind:'end'},4),[0,2,3]);
assert.deepEqual(moveTile(initial,0,{kind:'bank'},4),[3,2]);
assert.equal(moveTile(initial,1,{kind:'bank'},4),initial);
const natural=Object.freeze([0,3,2,1]);
assert.ok(check(today14,'ja',natural));
assert.deepEqual(natural,[0,3,2,1],'Marking a natural alternative does not replace it with the example');
assert.equal(check(today14,'ja',[0,3,9,1]),false);

const {expandedRows,revisionFor,reviewTopics,skillTexts}=require('./english-daily-order-v1');
assert.equal(expandedRows.length,40);
assert.equal(new Set([...rows,...expandedRows].map(x=>x[1])).size,120);
const newDays=['19','20','21','22','23','24'].map(n=>'2026-12-'+n);
const newDecks=newDays.map(d=>deck(d));
assert.equal(new Set(newDecks.flat().map(q=>q.id)).size,120);
for(const b of newDecks){
 assert.equal(b.length,20);
 assert.equal(b.filter(q=>q.forward).length,10);
 assert.equal(new Set(b.map(q=>q.code.replace(/M+$/,''))).size,5);
 for(const q of b){
  assert.equal(q.en.length,q.code.length);
  assert.equal(q.ja.length,q.code.length);
  assert.ok(skillTexts[q.topic]);
  assert.ok(check(q,'ja',model(q)));
  assert.ok(check(q,'bridge',q.en.map((_,i)=>i)));
  assert.ok(check(q,'en',q.en.map((_,i)=>i)));
  assert.ok(!check(q,'en',q.en.map((_,i)=>i).reverse()));
 }
}
for(const q of newDecks.flat().filter(q=>q.expanded&&q.code.endsWith('MM'))){
 const last=q.code.length-1, swap=q.en.map((_,i)=>i);
 [swap[last-1],swap[last]]=[swap[last],swap[last-1]];
 assert.ok(check(q,'en',swap),'Both sensible place/time orders can be selected');
 assert.ok(check(q,'ja',model(q).reverse().reverse()));
}
const qcon=newDecks[0].find(q=>q.en.join(' ')==='The street became quiet after sunset');
assert.ok(check(qcon,'ja',[0,3,2,1]));
assert.ok(!check(qcon,'ja',[0,2,3,1]),'Do not split Japanese adjective and its predicate');
const oldRevision='20261213q14';
assert.notEqual(deck(newDays[0],oldRevision)[0].id,deck(newDays[0])[0].id);
assert.ok(deck('2026-12-18').every(q=>q.id<80));
for(const revision of [oldRevision,revisionFor(newDays[0])]){
 const current={...legacy,date:newDays[0],revision};
 const target=deck(current.date,revision);
 assert.deepEqual(pendingRows(current,'learner').map(x=>x.bank_item),[target[1].id,target[2].id]);
}
const neg=newDays.slice(0,2).map((d,j)=>({study_date:d,bank_revision:revisionFor(d),bank_item:newDecks[j].find(q=>q.topic==='negative').id,independent_correct:false}));
assert.deepEqual(reviewTopics([...neg,neg[0],{...neg[1],study_date:'2026-12-16',bank_revision:'legacy-v1'}]).map(x=>[x.topic,x.checkDays,x.attempted,x.priority]),[['negative',2,2,true]]);
assert.equal(reviewTopics(neg.slice(0,1))[0].priority,false);
console.log('120 items; stable legacy IDs, daily rotation, 2 directions, natural order and private study grouping OK');

{
 const {spellingDeck,splitScore}=require('./english-daily-order-v1.js');
 assert.equal(spellingDeck('2026-12-19',deck('2026-12-19')).size,0);
 assert.deepEqual([...spellingDeck('2026-12-20',deck('2026-12-20')).values()].map(t=>t.word).sort(),['beautiful','excited','station']);
 for(let i=0;i<84;i++){
  const date=new Date(Date.UTC(2026,11,20+i)).toISOString().slice(0,10);
  const set=deck(date), spelling=spellingDeck(date,set);assert.equal(spelling.size,3,date);
  for(const [id,t] of spelling){
   const q=set.find(q=>q.id===id);
   assert.ok(q.forward&&q.en.flatMap(x=>x.split(' ')).includes(t.word));
   assert.equal(new Set([t.word,...t.variants]).size,3);
   assert.ok(t.recall.includes('___')&&t.translation);
  }
 }
 const grades=[{order:true,role:true,spelling:false},{order:false,role:true},null];
 assert.deepEqual(splitScore(grades,'order'),[1,2]);
 assert.deepEqual(splitScore(grades,'role'),[2,2]);
 assert.deepEqual(splitScore(grades,'spelling'),[0,1]);
 const modern={id:'new',date:'2026-12-20',revision:revisionFor('2026-12-20'),owner:'test',answers:[true,false,false],grades,synced:0};
 const synced=pendingRows(modern,'test');
 assert.equal(synced[0].independent_correct,true);
 assert.equal(synced[0].skill_marks.spelling,false);
 assert.equal(synced[2].skill_marks,null);
 assert.ok(!Object.hasOwn(pendingRows({...modern,date:'2026-12-19'},'test')[0],'skill_marks'));
 console.log('Spelling: 3 unique targets/date, isolated first-attempt scores, untouched previous rows');
}
