// One date, one media bundle: daily-lessons/YYYY-MM-DD.{json,mp4[,svg]}.
// Dates are Tokyo school dates. No previous-day fallback or local storage of notes.
(() => {
 'use strict';
 const home=document.querySelector('#home .top');
 if(!home || document.getElementById('ts-lesson'))return;
 const card=document.createElement('details');
 card.id='ts-lesson';card.hidden=true;
 (document.getElementById('ts-daily-order-home')||home).after(card);
 const style=document.createElement('style');
 style.textContent=`
 #ts-lesson{color:#123731;text-align:left;background:#f4fbf7;border-left:5px solid #16735b;border-radius:12px;margin:12px 0;padding:0 14px;line-height:1.6;overflow-wrap:anywhere}
 #ts-lesson summary{padding:12px 0;cursor:pointer;font-size:16px;font-weight:700;color:#115844}
 #ts-lesson summary span{display:block;font-size:15px;font-weight:500;color:#243f38}
 #ts-lesson p{font-size:16px;margin:8px 0;line-height:1.65}
 #ts-lesson img,#ts-lesson video{width:100%;display:block;max-height:54vh;object-fit:contain;margin:auto}
 #ts-lesson img{height:150px}
 #ts-lesson button{border-radius:10px;background:#136450;color:white;font-size:16px;font-weight:bold;min-height:44px;padding:8px 12px;margin:5px 0;cursor:pointer}
 #ts-lesson fieldset{min-width:0;padding:0 0 10px;border:0;margin:12px 0 0}
 #ts-lesson label{display:inline-flex;align-items:center;gap:4px;padding:8px 8px 8px 0;min-height:44px;font-size:15px;cursor:pointer}
 #ts-lesson input{width:19px;height:19px;margin:0;accent-color:#136450}
 #ts-lesson textarea{display:block;width:100%;border:1px solid #609085;border-radius:8px;padding:8px;font:inherit;background:white;color:#123731}
 #ts-lesson small{display:block;font-size:13px}
 #ts-lesson ol{padding-left:22px}#ts-lesson li{margin-bottom:10px}
 `;document.head.append(style);
 const today=()=>new Date(Date.now()+9*3600000).toISOString().slice(0,10);
 let active=new AbortController();
 let date='',loading=false,retryAfter=0;
 function mount(day,item){
   const prefix='daily-lessons/'+day;
   card.innerHTML=`<summary>今日の１問 ｜ ${Number(day.slice(5,7))}/${Number(day.slice(8))}　動画授業<span></span></summary>
   <p></p><strong></strong><br>
   <button type="button">解説動画を見る</button>
   <div hidden>
    <video playsinline controls preload="none" aria-label="今日の１問の解説"></video>
    <small role="status"></small>
    <details><summary>答えと解説を読む</summary><b></b><ol></ol></details>
    <form><fieldset hidden><legend>今日の説明はどうだった？</legend>
     <label><input required type="radio" name="reaction" value="understood">分かった</label>
     <label><input type="radio" name="reaction" value="explain">もう少し説明して</label>
     <label><input type="radio" name="reaction" value="stuck">ここが分からない</label>
     <textarea rows="2" maxlength="160" aria-label="ひとこと（任意）" placeholder="ひとこと（任意・160字まで）"></textarea>
     <small>保護者とドットが次の授業の参考にします。名前は書かなくて大丈夫。</small>
     <button type="submit">感想を送る</button>
    </fieldset><small role="status"></small></form>
   </div>`;
   const q=s=>card.querySelector(s);
   q('span').textContent=item.title;
   q('p').textContent=item.question;
   if(item.figure){
    const img=new Image();img.alt=item.figure;img.src=prefix+'.svg';q('p').after(img);
   }
   q('strong').textContent=item.prompt;
   q('b').textContent=item.answer;
   for(const step of item.steps){
     const li=document.createElement('li'); li.textContent=step;q('ol').append(li);
   }
   const video=q('video'),status=q('div > small');
   video.onerror=()=>{ status.textContent='動画を読み込めません。「答えと解説を読む」を開いてね。'; };
   q('button').onclick=ev=>{
     ev.currentTarget.hidden=true;q('div').hidden=false;
     video.src=prefix+'.mp4';
     video.play().catch(()=>{if(!video.error)status.textContent='再生ボタンを押してね。';});
   };
   card.ontoggle=()=>{if(!card.open)video.pause();};
   const form=q('form'),field=q('fieldset'),notice=q('form > small');
   let owner='',epoch=0;
   async function confirmOwner(){
     const n=++epoch;
     try{
       const {data,error}=await sb.auth.getSession();
       if(n!==epoch)return;
       const uid=data?.session?.user?.id;
       if(error||!uid)throw Error();
       if(uid===owner)return;
       owner='';field.hidden=true;form.reset();
       const profile=await sb.from('study_state').select('role').eq('user_id',uid).maybeSingle();
       if(n!==epoch)return;
       if(profile.error||profile.data?.role!=='student')throw Error();
       owner=uid;field.hidden=false;notice.textContent='';
     }catch{
       if(n!==epoch)return;
       owner='';field.hidden=true;form.reset();
       notice.textContent='感想を送るには「保護者・同期」で学習用アカウントにログインしてね。';
     }
   }
   card.addEventListener('toggle',()=>{if(card.open)confirmOwner();},{signal:active.signal});
   const sub=typeof sb!=='undefined' && sb?.auth?.onAuthStateChange((event)=>{
     if(event==='SIGNED_OUT'||event==='SIGNED_IN')setTimeout(confirmOwner,0);
   });
   active.signal.addEventListener('abort',()=>sub?.data?.subscription?.unsubscribe());
   let prev='',id='';
   form.onsubmit=async ev=>{
     ev.preventDefault();
     if(field.disabled)return;
     const reaction=form.elements.reaction.value,note=form.querySelector('textarea').value.trim();
     field.disabled=true;notice.textContent='送信中…';
     try{
       const {data,error}=await sb.auth.getSession();
       if(error)throw error;
       const user_id=data?.session?.user?.id;
       if(!user_id||user_id!==owner){
         field.disabled=false;notice.textContent='未送信です。「保護者・同期」でログインしてから送ってね。';return;
       }
       const key=JSON.stringify([user_id,reaction,note]);
       if(key!==prev){id=crypto.randomUUID();prev=key;}
       const {error:failure}=await sb.from('daily_lesson_feedback').upsert({
         user_id,lesson_date:day,response_id:id,reaction,note
       },{onConflict:'user_id,lesson_date,response_id',ignoreDuplicates:true});
       if(failure)throw failure;
       field.hidden=true;form.reset();notice.textContent='感想を送りました。ありがとう！';
     }catch{
       field.disabled=false;notice.textContent='送信を確認できません。接続を確かめて、もう一度送ってね。';
     }
   };
   card.hidden=false;
 }
 async function refresh(){
   const day=today();
   if(date!==day){
    card.querySelector('video')?.pause();active.abort();active=new AbortController();card.replaceChildren();card.open=false;
    card.hidden=true;date=day;retryAfter=0;
   }
   if(day<'2026-12-17'||loading||!card.hidden||Date.now()<retryAfter)return;
   loading=true;
   try{
     const res=await fetch('daily-lessons/'+day+'.json',{cache:'no-store'});
     if(!res.ok)throw Error();
     const item=await res.json();
     if(date===day && today()===day)mount(day,item);
   }catch{retryAfter=Date.now()+300000;}
   finally{loading=false;}
 }
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
 window.addEventListener('online',()=>{retryAfter=0;refresh();});
 window.addEventListener('pageshow',refresh);
 setInterval(refresh,30000);refresh();
})();
