'use strict';
const {runInNewContext}=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs');
const {deck,spellingDeck,model}=require('./english-daily-order-v1.js');
const source=fs.readFileSync('english-daily-order-v1.js','utf8');
class El{
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.textContent='';this.classList={add(){}}}
 append(...els){this.children.push(...els)} replaceChildren(...els){this.children=els} setAttribute(k,v){this[k]=v}
 removeAttribute(k){if(k==='data-tile')delete this.dataset.tile}
 addEventListener(){} focus(){} scrollIntoView(){}
 *walk(){yield this;for(const e of this.children)yield*e.walk()}
 querySelector(s){return [...this.walk()].find(e=>s==='[role=status]'?e.role==='status':e.className===s.slice(1))}
}
const tick=()=>new Promise(r=>setImmediate(r));
function harness(date,mem=new Map(),received=[]){
 const wrap=new El('main');
 const document={querySelectorAll:(s)=>s==='[data-daily-order-sync]'?[...wrap.walk()].filter(e=>Object.hasOwn(e.dataset,'dailyOrderSync')):[],querySelector:()=>wrap,createElement:s=>new El(s),head:new El('head'),getElementById:()=>null,addEventListener(){}};
 const localStorage={get length(){return mem.size},key:i=>[...mem.keys()][i],getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)};
 const sb={auth:{getSession:async()=>({data:{session:{user:{id:'test-learner'}}}}),onAuthStateChange(){}},from:()=>({upsert:async rows=>{for(const row of rows)if(!received.some(r=>r.run_id===row.run_id&&r.question_no===row.question_no&&r.study_date===row.study_date))received.push(row);return {};},select:()=>{const filters={};const query={eq(k,v){filters[k]=v;return query},order:async()=>({data:received.filter(r=>Object.entries(filters).every(([k,v])=>r[k]===v))})};return query;}})};
 const ctx={document,localStorage,crypto:require('node:crypto').webcrypto,show(){},sb,addEventListener(){},setTimeout,clearTimeout,Intl,Date:class extends Date{constructor(...a){super(...(a.length?a:[date+'T09:24:00Z']))}}};
 const items=deck(date), tasks=spellingDeck(date,items);
 runInNewContext(source,ctx);
 const screen=wrap.children[0], find=f=>[...screen.walk()].find(f);
 const click=s=>find(e=>e.tag==='button'&&e.textContent===s).onclick({detail:0});
 const has=s=>[...screen.walk()].some(e=>e.textContent.includes(s));
 const start=()=>ctx.TakumiDailyOrder.start(()=>{});
 const place=order=>order.forEach(i=>find(e=>e.dataset.tile===String(i)).onclick({detail:0}));
 function solveGrammar(n){
  const q=items[n], order=q.en.map((_,i)=>i);
  if(q.forward){click('答え合わせ');assert.ok(has('すべて'));place(order);click('答え合わせ');}
  place(q.forward?order:model(q));click('答え合わせ');assert.ok(has('語順は合っています'));
  const roles=[...new Set(q.code)], correct=roles[(n+Math.floor(Date.parse(date+'T00:00:00Z')/86400000))%roles.length];
  find(e=>e.dataset.role===correct).onclick();click('答え合わせ');
  assert.ok(has('語順も役割も正解'));
  return tasks.get(q.id);
 }
 return {start,has,click,find,solveGrammar,mem,received};
}
(async()=>{
 const old=harness('2026-12-19');await tick();old.start();
 assert.equal(old.solveGrammar(0),undefined);old.click('次の問題へ');await tick();
 assert.equal(old.received[0].independent_correct,true);assert.ok(!Object.hasOwn(old.received[0],'skill_marks'));

 const date='2026-12-20',h=harness(date);await tick();h.start();
 let tested;
 for(let n=0;n<20;n++){
  const t=h.solveGrammar(n);
  if(!t){h.click('次の問題へ');continue;}
  assert.ok(h.has('スペルを1語だけ確認'));assert.ok(!h.has('見本の文の骨組み'));
  assert.ok(h.has('___'));
  if(!tested){
   h.click(t.variants[0]);assert.ok(h.has('正しいつづり：'+t.word));tested=t;
   const reopened=harness(date,h.mem,h.received);await tick();reopened.start();
   assert.ok(reopened.has('正しいつづり：'+t.word));reopened.click('次の問題へ');await tick();
   const row=h.received.find(r=>r.question_no===n+1);
   assert.equal(row.independent_correct,true);
   assert.equal(row.skill_marks.order,true);assert.equal(row.skill_marks.role,true);assert.equal(row.skill_marks.spelling,false);
   break;
  }
 }
 assert.ok(tested);
 const tomorrow=harness('2026-12-21',h.mem);await tick();tomorrow.start();
 assert.ok(!tomorrow.has('前に迷ったスペル'));
 const follow=harness('2026-12-22',h.mem);await tick();follow.start();
 assert.ok(follow.has(tested.recall));
 follow.find(e=>e.tag==='input').value=tested.word;follow.click('スペルを確認');
 assert.ok(follow.has('正解：'+tested.word));
 const again=harness('2026-12-22',h.mem);await tick();again.start();
 assert.ok(!again.has('前に迷ったスペル'));
 console.log('PASS: legacy flow unchanged; incorrect spelling does not change grammar first pass; answer resumes; due fill-in clears on correct response.');
 // Simulate the reported reset with no local records, verified cloud recovery, and a false cached synced counter.
 const d='2026-12-25', empty=harness(d);await tick();empty.start();await tick();
 assert.ok(empty.has('クラウド 0/20（本日の解答記録なし）'));
 const {revisionFor}=require('./english-daily-order-v1.js'), deck25=deck(d);
 const rows=deck25.map((q,i)=>({user_id:'test-learner',study_date:d,run_id:'cloud-run',bank_revision:revisionFor(d),bank_item:q.id,question_no:i+1,independent_correct:i%2===0,skill_marks:{order:true,role:i%2===0},received_at:'2026-12-25T11:00:00Z'}));
 const recovered=harness(d,new Map(),rows);await tick();recovered.start();await tick();
 assert.ok(recovered.has('今日の語順ドリル完了'));assert.ok(recovered.has('10／20問'));assert.ok(recovered.has('クラウド 20/20 保存確認済み'));
 recovered.click('今日の20問をもう一度');await tick();assert.ok(recovered.has('今日の 1／20問'));
 const restarted=harness(d,recovered.mem,rows);await tick();restarted.start();await tick();assert.ok(restarted.has('今日の 1／20問'),'Deliberate replay remains a separate run after reload');
 const lost=new Map(), id='local-unconfirmed', key='takumi-daily-order-v1';
 lost.set(key+':run:'+id,JSON.stringify({id,date:d,owner:'test-learner',revision:revisionFor(d),answers:[true,false],grades:[{order:true,role:true},{role:false}],synced:20}));
 lost.set(key+':active:'+d,id);
 const resend=harness(d,lost,[]);await tick();resend.start();await tick();
 assert.equal(resend.received.length,2,'Stale synced counter is not trusted');assert.ok(resend.has('今日の 3／20問'));assert.ok(resend.has('クラウド 2/20 保存確認済み'));assert.equal(resend.received[1].skill_marks.role,false);
 const {cloudRuns}=require('./english-daily-order-v1.js');
 assert.equal(cloudRuns(rows,'different-user',d).length,0);
 assert.equal(cloudRuns([rows[0],rows[2]],'test-learner',d)[0].answers.length,1);
 console.log('PASS: empty cloud is explicitly 0/20; 20 answers restore; replay survives reload; stale local sync resends real rows; no cross-account recovery.');
})().catch(e=>{console.error(e);process.exitCode=1;});
