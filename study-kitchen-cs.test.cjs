'use strict';
const assert=require('node:assert/strict');
const {test}=require('node:test');
const G=require('./study-kitchen/game.js'),R=require('./study-kitchen/reputation.js');
test('word order and individual grammar roles contribute independently; retries cannot inflate CS',()=>{
 const s=G.initial();assert.equal(G.accuracy(s),null);G.createRun(s,'cake');
 const r=s.run;let correctRoles=0,total=0;
 for(let i=0;i<5;i++){
  const q=G.question(r),order=q.a.map((_,i)=>i);
  if(i===0){assert.equal(G.grade(s,[...order].reverse()),false);}
  assert.equal(G.grade(s,order),true);
  const roles=[...q.roles],n=roles.filter(x=>x!=='X').length;total+=n;
  if(i===1){let j=roles.findIndex(x=>x!=='X');roles[j]=G.ROLE_KEYS.find(k=>k!==roles[j]);assert.equal(G.gradeRoles(s,roles),false);correctRoles+=n-1;}else correctRoles+=n;
  assert.equal(G.gradeRoles(s,q.roles),true);
  assert(G.addIngredient(s,G.RECIPES.cake.steps[i][0]));
 }
 assert.equal(r.correct,3);assert.equal(r.orderCorrect,4);assert.equal(r.roleCorrect,correctRoles);
 assert.equal(r.roleAttempts,total);const expected=(80+100*correctRoles/total)/2;
 assert.equal(G.skillCS(r).overall,expected);const result=G.serve(s);assert.equal(result.sales,360);assert.equal(result.cs,Math.round(expected));
 assert.equal(G.skillCS(s).overall,expected);assert.equal(R.reputation(s).percent,expected);assert.equal(R.reputation(s).rating,(1+4*expected/100).toFixed(2));
});
test('legacy migration preserves money, stores, and in-progress run; new totals never double count',()=>{
 const old={gross:600,cash:400,attempts:5,correct:3,served:1,owned:[0,1],store:1,mode:'english',history:[{mode:'english',orderCorrect:4,orderAttempts:5,roleCorrect:18,roleAttempts:20,cs:60}],run:null};
 const s=G.restore(old);
 assert.equal(s.gross,600);assert.equal(s.cash,400);assert.deepEqual(s.owned,[0,1]);assert.equal(s.history[0].cs,85);assert.equal(G.accuracy(s),85);
 assert.deepEqual(G.restore(JSON.parse(JSON.stringify(s))),s);
 const incomplete=G.restore({...old,served:53});assert.equal(incomplete.csHistoryIncomplete,true);
});
test('stars and shop unlocking use aggregate CS; math stores retain original rating',()=>{
 const s={...G.initial(),served:8,gross:4000,cash:2500,attempts:40,correct:20,orderCorrect:32,orderAttempts:40,roleCorrect:90,roleAttempts:100};
 assert.equal(G.accuracy(s),85);assert.equal(R.reputation(s).stars,2);assert(G.canBuy(s,2));assert.equal(R.reputation({served:8,attempts:40,correct:32}).stars,2);
});
