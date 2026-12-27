const assert=require('node:assert/strict'),fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
assert.equal((html.match(/id="study-kitchen-entry"/g)||[]).length,1);
const entry=html.match(/<a id="study-kitchen-entry"[^>]*>/)?.[0];
assert(entry&&entry.includes('href="study-kitchen/lobby.html"'));
assert(html.indexOf('id="study-kitchen-entry"')<html.indexOf('id="cards"'));
const lobby=fs.readFileSync('study-kitchen/lobby.html','utf8');
assert(lobby.includes('href="../index.html"'));
for(const path of ['index.html','math.html?subject=quantity','math.html?subject=geometry']){
 assert(lobby.includes('href="'+path+'"'));const text=fs.readFileSync('study-kitchen/'+path.split('?')[0],'utf8');assert(text.includes('href="../index.html"'));assert(text.includes('href="lobby.html"'));
}
for(const text of [lobby,...['index.html','math.html'].map(f=>fs.readFileSync('study-kitchen/'+f,'utf8'))]){
 for(const m of text.matchAll(/(?:src|href)="([^"#?]+)\??[^"]*"/g)){
  if(m[1]==='../index.html'||m[1].startsWith('http'))continue;
  assert(fs.existsSync('study-kitchen/'+m[1]),m[1]);
 }
}
const e=require('./study-kitchen/game.js'),m=require('./study-kitchen/math-bank.js'),r=require('./study-kitchen/reputation.js');
assert.equal(e.ENGLISH.length,40);assert.equal(m.quantity.length,20);assert.equal(m.geometry.length,20);assert.equal(r.reputation({served:8,attempts:40,correct:32}).stars,2);
assert(!fs.readFileSync('study-kitchen/game.js','utf8').includes('supabase'));
assert(!fs.readFileSync('study-kitchen/math-game.js','utf8').includes('supabase'));
console.log('PASS: 3 separate game routes, home links, content pools, and independent review');
