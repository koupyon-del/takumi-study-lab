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
 const document={querySelectorAll:()=>[],querySelector:()=>wrap,createElement:s=>new El(s),head:new El('head'),getElementById:()=>null,addEventListener(){}};
 const localStorage={get length(){return mem.size},key:i=>[...mem.keys()][i],getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)};
 const sb={auth:{getSession:async()=>({data:{session:{user:{id:'test-learner'}}}}),onAuthStateChange(){}},from:()=>({upsert:async rows=>{received.push(...rows);return {};}})};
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
})().catch(e=>{console.error(e);process.exitCode=1;});
