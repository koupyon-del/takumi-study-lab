'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
assert.match(html, /english-sentence-roles-expansion-v1\.js\?v=\d+"[^>]*><\/script><script src="english-sentence-roles-v1\.js\?v=\d+"/);
assert.match(html, /cat==='english'&&window\.TakumiSentenceRoles/);
const element=()=>({appendChild(){}});
const window={};
const context=vm.createContext({window,show(){},document:{createElement:element,head:element(),querySelector:element}});
for(const name of ['english-sentence-roles-expansion-v1.js','english-sentence-roles-v1.js'])vm.runInContext(fs.readFileSync(name,'utf8'),context,{filename:name});
const lab=window.TakumiSentenceRoles, items=lab.stages.flatMap(x=>x.items);
assert.equal(items.length,19+70);
assert.equal(window.TakumiSentenceRoleExpansion.length,14);
assert.ok(lab.stages.every(s=>s.items.length>=3&&s.items.length<=5));
assert.equal(new Set(items.map(q=>q.prompt)).size,items.length);
assert.equal(new Set(items.map(q=>q.id)).size,items.length);
assert.deepEqual(Object.keys(lab.roles),['S','V','O','C','M']);
for(const [i,k] of 'SVOCM'.split('').entries())
 assert.equal(lab.roles[k][0], k+'（'+['主語','動詞','目的語','補語','修飾語'][i]+'）');
for(const q of items){
 assert.notEqual(q.answer.join(','),q.scramble.slice(0,q.answer.length).join(','),q.id+' scrambled');
 assert.equal(new Set(q.scramble).size,q.parts.length,q.id+' exactly one per option');
 assert.ok(q.scramble.every(id=>q.parts[id]),q.id);
 const tags=Object.fromEntries(q.answer.map(id=>[id,q.parts[id].key]));
 assert.equal(lab.assess(q,q.answer,tags)[0],'ok',q.id);
 assert.equal(lab.assess(q,[],tags)[0],'incomplete-order',q.id);
 assert.equal(lab.assess(q,q.answer,{})[0],'incomplete-role',q.id);
 assert.equal(lab.assess(q,[...q.answer].reverse(),tags)[0],'order',q.id);
 const [first]=q.answer;tags[first]='V';
 assert.equal(lab.assess(q,q.answer,tags)[0],'role',q.id);
 if(q.mode==='fix'){
  const distractor=q.parts.at(-1).index;
  assert.equal(lab.assess(q,[...q.answer,distractor],tags)[0],'too-many',q.id);
  assert.equal(lab.assess(q,[distractor,...q.answer.slice(1)],tags)[0],'order',q.id);
 }
}
console.log('PASS: '+items.length+' grammar exercises verify each phrase position and role; incomplete/wrong answers are separate');
