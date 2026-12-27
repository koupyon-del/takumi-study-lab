const assert=require('node:assert/strict'),fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
assert.equal((html.match(/id="study-kitchen-entry"/g)||[]).length,1);
for(const path of ['study-kitchen/index.html','study-kitchen/math.html?subject=quantity','study-kitchen/math.html?subject=geometry']){
 assert(html.includes('href="'+path+'"'));const file=path.split('?')[0],text=fs.readFileSync(file,'utf8');assert(text.includes('href="../index.html"'));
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
