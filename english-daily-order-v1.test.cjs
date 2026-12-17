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
