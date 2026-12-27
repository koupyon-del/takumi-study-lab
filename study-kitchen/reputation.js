(function(global){
'use strict';
const thresholds=[{dishes:3,accuracy:70},{dishes:8,accuracy:80},{dishes:15,accuracy:90}];
function ratio(correct,attempts){
 const n=Number(attempts)||0;return n>0?Math.min(100,Math.max(0,100*(Number(correct)||0)/n)):null;
}
function skillCS(state){
 const order=ratio(state.orderCorrect,state.orderAttempts),grammar=ratio(state.roleCorrect,state.roleAttempts);
 return {order,grammar,overall:order===null?grammar:grammar===null?order:(order+grammar)/2};
}
function reputation(state){
 const served=Math.max(0,Number(state.served)||0),attempts=Math.max(0,Number(state.attempts)||0),correct=Math.max(0,Number(state.correct)||0);
 const percent=state.csVersion===2?skillCS(state).overall:ratio(correct,attempts);
 const stars=percent===null?0:thresholds.filter(t=>served>=t.dishes&&percent>=t.accuracy).length;
 const rating=percent===null?null:(1+4*percent/100).toFixed(2);
 return {served,percent,stars,rating,next:thresholds[stars]||null};
}
function render(state){
 const stage=document.querySelector('#scene .storybook-stage')||document.querySelector('#app .stage > .art');if(!stage)return;
 if(stage.getAttribute('role')==='img')stage.setAttribute('role','group');
 let el=stage.querySelector('.review-corner');if(!el){el=document.createElement('div');el.className='review-corner scene-award';stage.appendChild(el);}
 const r=reputation(state),parts=state.csVersion===2?skillCS(state):null,key=[r.stars,r.rating,r.served,parts?.order,parts?.grammar].join('|');if(el.dataset.ratingKey===key)return;

 const stars=Array.from({length:3},(_,i)=>'<span class="award-star '+(i<r.stars?'earned':'')+'" aria-hidden="true">'+(i<r.stars?'★':'☆')+'</span>').join('');
 el.innerHTML='<button type="button" class="award-plaque" aria-haspopup="dialog" aria-label="ゲーム内の店舗評価 '+r.stars+'つ星、口コミ '+(r.rating===null?'未評価':r.rating)+'"><span class="award-emblem"><span class="award-label">ミスらんGUIDE</span><span class="award-stars">'+stars+'</span><span class="award-rank">'+(r.stars?r.stars+'つ星':'期待の新店')+'</span></span><span class="review-rating"><small>口コミ</small><b>'+ (r.rating===null?'—':r.rating) +'</b><small>／5.00</small></span></button><template><div class="award-popover"><strong>店舗の評価</strong><p>ゲーム内の架空の評価。提供済みの'+(parts?'語順CSと文法CSの平均':'初回正答率')+'から、1.00〜5.00の口コミ点数が決まります。</p>'+(parts?'<p>語順CS '+(parts.order===null?'—':Math.round(parts.order)+'%')+' ／ 文法CS '+(parts.grammar===null?'—':Math.round(parts.grammar)+'%')+'</p>':'')+'<p>提供 '+r.served+'品 ／ CS '+(r.percent===null?'未評価':Math.round(r.percent)+'%')+'</p><ol>'+thresholds.map((t,i)=>'<li class="'+(i<r.stars?'achieved':'')+'">'+(i<r.stars?'✓':'☆')+' '+(i+1)+'つ星：'+t.dishes+'品以上・CS '+t.accuracy+'%以上</li>').join('')+'</ol><p class="award-next">'+(r.next?'次の星まで：提供 '+r.next.dishes+'品、CS '+r.next.accuracy+'%を目指そう！':'三つ星獲得！ この評価を維持しよう。')+'</p><small>各教科のお店グループごとに集計。公式の飲食店評価とは無関係です。</small></div></template>';
 el.querySelector('button').addEventListener('click',()=>{
 let dialog=document.getElementById('rating-dialog');
 if(!dialog){dialog=document.createElement('dialog');dialog.id='rating-dialog';dialog.className='rating-dialog';document.body.appendChild(dialog);}
 dialog.innerHTML='<div class="award-dialog-head"><strong>ミスらんGUIDE</strong><button type="button" aria-label="閉じる">×</button></div>'+el.querySelector('template').innerHTML;
 dialog.querySelector('button').onclick=()=>dialog.close();
 if(!dialog.open)dialog.showModal();
 });
 el.dataset.ratingKey=key;
}
if(typeof module!=='undefined'&&module.exports)module.exports={reputation,thresholds,skillCS};
if(global)global.StudyReputation={reputation,render,skillCS};
})(typeof window!=='undefined'?window:null);
