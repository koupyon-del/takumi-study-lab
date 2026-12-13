/* Structured English practice: reorder phrase blocks, then identify their roles.
 * This lesson does not write to the existing quiz history or cloud records. */
(function (root) {
  'use strict';
  const roles = Object.freeze({
    S: ['S（主語）', '誰・何についての文か。例：I'],
    V: ['V（動詞）', '何をする・どんな状態かを述べる中心。例：ate、am playing'],
    O: ['O（目的語）', '動作の対象。「何を」「誰に」。例：an apple'],
    C: ['C（補語）', '主語や目的語が何か・どんな状態かを説明。例：happy'],
    M: ['M（修飾語）', 'いつ・どこで・どのようになどの詳しい情報。例：yesterday']
  });
  const role = key => roles[key][0];
  const item = (id, mode, prompt, answer, extra, scramble, hint, why) => ({
    id, mode, prompt, hint, why,
    parts: [...answer, ...extra.map(t => [t, null])].map(([text, key], index) => ({index, text, key})),
    answer: answer.map((_, index) => index), scramble
  });
  const shift = (id, mode, prompt, answer, scramble, hint, why) => item(id, mode, prompt, answer, [], scramble, hint, why);
  const fix = (id, prompt, answer, extra, scramble, hint, why) =>
    item(id, 'fix', prompt, answer, extra, scramble, hint, why);
  const stages = [
    {title: '1｜日本語で骨組みをつかむ', note: '答えの形を思い出しながら、まず日本語で3問。', guided: true, items: [
      shift('jp-run', 'ja', '健は毎朝走ります。', [['健は','S'],['走ります','V'],['毎朝','M']], [2,0,1],
        '「健は」が話の中心。「どうする？」をすぐ後ろへ。', '走りますは誰かに働きかける動作ではないので、目的語は要りません。毎朝は回数・時を付け加えます。'),
      shift('jp-paper', 'ja', '由衣は昨日紙を集めました。', [['由衣は','S'],['集めました','V'],['紙を','O'],['昨日','M']], [2,3,0,1],
        '「何を集めた？」に答える語句が、動作の対象です。', '集めた対象は紙。昨日は動作の対象ではなく、集めた時です。'),
      shift('jp-be', 'ja', '私は今日、元気です。', [['私は','S'],['です','V'],['元気','C'],['今日','M']], [2,0,3,1],
        '英語で I am ... にするイメージです。「元気」は私の状態を表します。', '日本語で「元気です」がひとまとまりでも、ここでは英語の am と fine に対応させて考えます。fine は私の状態を説明します。')
    ]},
    {title: '2｜英語を組み立てる', note: 'まず3文。慣れたらヒントなしで。', guided: false, items: [
      shift('en-swim', 'en', 'ミアは毎週日曜日に泳ぎます。', [['Mia','S'],['swims','V'],['every Sunday','M']], [2,1,0],
        '最初の2つは「誰が」「どうする」です。', 'swimsだけで何をするか伝わります。every Sunday は頻度を付け加えます。'),
      shift('en-book', 'en', 'レオは昨日その本を読みました。', [['Leo','S'],['read','V'],['the book','O'],['yesterday','M']], [2,0,3,1],
        '誰が reading した話？「何を読んだ？」の答えも探そう。', 'the book は読んだ対象。yesterday はいつかを示します。この read は過去形で、つづりは原形と同じです。'),
      shift('en-nurse', 'en', '私の姉は看護師です。', [['My sister','S'],['is','V'],['a nurse','C']], [2,1,0],
        '「姉＝看護師」と言い換えられる部分を探そう。', 'a nurse は姉が何者かを説明します。「何を？」という動作の対象ではありません。')
    ]},
    {title: '3｜目的語が二つ・目的語を説明', note: '「誰に何を」と「何をどんな状態に」の違いを3問で確認。', guided: false, items: [
      shift('en-give', 'en', 'ケンはミアにプレゼントをあげました。', [['Ken','S'],['gave','V'],['Mia','O'],['a gift','O']], [2,3,1,0],
        '「誰に」→「何を」の順番に置きます。', 'あげた相手は Mia、物は a gift。どちらも目的語です。ミアがプレゼントという意味ではありません。'),
      shift('en-made', 'en', 'その知らせで私はうれしくなりました。', [['The news','S'],['made','V'],['me','O'],['happy','C']], [2,0,3,1],
        '「誰を」「どんな状態に」の順に並べよう。', 'happy は知らせの状態ではなく、me の状態を説明します。「私はうれしい」と言える関係です。'),
      shift('en-name', 'en', '私たちはその犬をポチと名づけました。', [['We','S'],['named','V'],['the dog','O'],['Pochi','C']], [3,2,0,1],
        'the dog と Pochi は同じ一匹の犬を指します。', 'Pochi は the dog の名前を説明します。「誰に何を」と違って、その犬＝ポチと言えます。')
    ]},
    {title: '4｜文の抜け・動詞の形を直す', note: '5問。意味の条件に合う文を作り、役割も付けます。', guided: false, items: [
      fix('fix-subj', '「私は放課後にサッカーをします」：Play soccer after school.', [['I','S'],['play','V'],['soccer','O'],['after school','M']], ['My'], [2,4,1,0,3],
        '指示ではなく、「私は」と自分のことを述べる文です。', 'この意味では I を置きます。Play soccer ... は相手に指示する命令文なら使えますが、ここで求める文とは違います。'),
      fix('fix-verb', '「彼女は疲れています」：She tired.', [['She','S'],['is','V'],['tired','C']], ['does'], [3,2,0,1],
        'tired は「どんな状態か」を表す語。動詞がまだありません。', 'この tired は「疲れた状態」を表す形容詞です。She に合う is を足して、その状態を述べます。'),
      fix('fix-now', '「私は今、テニスをしています」：I am play tennis now.', [['I','S'],['am playing','V'],['tennis','O'],['now','M']], ['am play','play'], [2,5,1,3,0,4],
        '今している動作は「be動詞＋〜ing」で一つのまとまりです。', 'am playing を動詞のまとまりにします。am play とは言いません。習慣を言うなら I play tennis. です。'),
      fix('fix-routine', '「私はふだん、土曜日にテニスをします」：I am play tennis on Saturdays.', [['I','S'],['play','V'],['tennis','O'],['on Saturdays','M']], ['am play','am playing'], [5,0,2,4,3,1],
        '今している動作ではなく、ふだんの習慣を表す文です。', 'I play tennis on Saturdays. が習慣を伝える基本の形です。今していることなら I am playing tennis now. と表せます。'),
      fix('fix-can', '「彼は英語を話せます」：He can speaks English.', [['He','S'],['can speak','V'],['English','O']], ['can speaks','speaks'], [4,2,1,0,3],
        'can のすぐ後ろは三単現の形ではなく、動詞の原形です。', 'can speak は一つの動詞のまとまり。can があっても speak が余分になるわけではありません。')
    ]},
    {title: '5｜別の文でもう一度', note: '同じ見分け方を、別の文で確かめる5問。', guided: false, items: [
      shift('mix-jp', 'ja', '先生は今朝、生徒に写真を見せました。', [['先生は','S'],['見せました','V'],['生徒に','O'],['写真を','O'],['今朝','M']], [4,2,3,0,1],
        '見せた相手を先に、見せた物をその次に置きます。', '生徒は相手、写真は見せた物。それぞれ目的語です。時の情報は最後に回します。'),
      shift('mix-en', 'en', 'その知らせでミアは悲しくなりました。', [['The news','S'],['made','V'],['Mia','O'],['sad','C']], [3,2,0,1],
        '悲しくなったのはニュースではなく、ミアです。', 'sad は Mia の状態を説明します。Mia と sad が「ミアが悲しい」の関係です。'),
      fix('mix-subj', '「ユイは毎日、本を読みます」：Reads books every day.', [['Yui','S'],['reads','V'],['books','O'],['every day','M']], ['Yui’s'], [2,4,0,3,1],
        '誰が読んでいるかを表す語句を補いましょう。', 'ここでは Yui が読む人です。Yui’s だけでは、「ユイの何か」の意味になって読む人を示せません。'),
      fix('mix-verb', '「私たちは準備ができています」：We ready.', [['We','S'],['are','V'],['ready','C']], ['do','is'], [4,2,0,3,1],
        'ready は状態。We に合うbe動詞を探しましょう。', 'We と ready を are でつなぎます。ready は私たちの状態で、動作の対象ではありません。'),
      fix('mix-now', '「彼らは今、勉強しています」：They are study now.', [['They','S'],['are studying','V'],['now','M']], ['are study','study'], [3,0,2,4,1],
        '今していることを述べるので、「be動詞＋〜ing」を選びます。', 'are studying が動詞のまとまり。are と study の原形をそのまま並べると、進行中の動作を述べる形になりません。')
    ]}
  ];
  if(Array.isArray(root.TakumiSentenceRoleExpansion))stages.push(...root.TakumiSentenceRoleExpansion);
  const progressKey='takumiStudyLab.sentenceRolesCleared.v1';
  const stageKey=stage=>stage.items[0].id;
  const sessionCleared=new Set();
  function cleared(){
    const done=new Set(sessionCleared);
    try{const marks=JSON.parse(root.localStorage?.getItem(progressKey)||'[]');
      if(Array.isArray(marks))for(const id of marks)if(typeof id==='string')done.add(id);
    }catch(e){}
    return done;
  }
  function rememberClear(stage){
    sessionCleared.add(stageKey(stage));
    const done=cleared();
    try{root.localStorage?.setItem(progressKey,JSON.stringify([...done]));}catch(e){}
  }
  // A role cue describes the question to ask, without supplying the full solution.
  const cue = {
    S: '「誰・何の話か」を示すか見よう。',
    V: '「どうする・どんな状態か」を述べる中心か見よう。',
    O: '「何を・誰に」に答える動作の対象か見よう。',
    C: '主語や目的語の名前・状態を説明しているか見よう。',
    M: '時・場所・方法などを付け加えるだけか見よう。'
  };
  function assess(q, order, tags) {
    if (order.length < q.answer.length) return ['incomplete-order', 'まだ文が途中です。必要な語句を置いてください。'];
    if (order.length > q.answer.length) return ['too-many', '必要な語句の数を超えています。意味に合わない候補を「語句を戻す」で外しましょう。'];
    const wrong = order.findIndex((index, pos) => q.answer[pos] !== index);
    if (wrong >= 0) {
      const p = q.parts[order[wrong]];
      if (!p.key && q.mode === 'fix') return ['order', '「' + p.text + '」は指定の意味や文法に合いません。語句候補を見直しましょう。'];
      return ['order', (wrong + 1) + '番目の位置を見直そう。' + q.hint];
    }
    for (const index of order) {
      const p = q.parts[index];
      if (!tags[index]) return ['incomplete-role', '「' + p.text + '」の役割がまだ選ばれていません。'];
      if (tags[index] !== p.key) return ['role', '「' + p.text + '」は ' + role(tags[index]) + ' ではありません。' + cue[p.key]];
    }
    return ['ok', '語順も役割も合っています。'];
  }

  const make = (tag, txt, cls) => {
    const node = document.createElement(tag);
    if (txt) node.textContent = txt;
    if (cls) node.className = cls;
    return node;
  };
  const wrap = document.querySelector('.wrap');
  if (!wrap || typeof show !== 'function' || root.TakumiSentenceRoles) return;
  const screen = make('section', null, 'screen ts-role-screen');
  screen.id = 'ts-role-screen';
  wrap.appendChild(screen);
  let stageIndex, questionIndex, order, tags, selected, tried, helped, solved, first, feedback, solvedCount, showModel;
  let parentMenu = () => root.TakumiEnglishStructureLab?.menu();
  function action(label, fn, cls='ts-role-secondary') {
    const b = make('button', label, cls); b.type='button'; b.onclick=fn; return b;
  }
  function card(title, body) {
    const d = make('div', null, 'ts-role-card'); d.append(make('h3', title),make('p', body));return d;
  }
  function shell(title, backLabel, back) {
    screen.replaceChildren(action(backLabel, back, 'back'), make('h2', title));
  }
  let parentMenuLabel='← 英文法メニュー';
  function open(back, backLabel) {
    if (typeof back === 'function') {parentMenu = back;parentMenuLabel=backLabel||'← 英文法メニュー';}
    shell('語順と文の役割', parentMenuLabel, () => parentMenu());
    const done=cleared(), nextIndex=stages.findIndex(stage=>!done.has(stageKey(stage)));
    const count=stages.reduce((sum,stage)=>sum+stage.items.length,0);
    screen.appendChild(make('p','毎日の中心は短文20問。日本語から英語と、英語から日本語の両方向で語順を練習します。全80文を日替わりで出題します。'));
    if(root.TakumiDailyOrder){
      const n=root.TakumiDailyOrder.progress();
      screen.appendChild(action(n===20?'今日の語順ドリルの結果を見る':n?'毎日の語順ドリルを続ける（'+n+'／20問済）':'毎日の語順ドリルを始める（20問）',()=>root.TakumiDailyOrder.start(()=>open()),'ts-role-primary'));
      screen.appendChild(make('p','時間が来たら、終わった問題まで保存して中断できます。下のセットは苦手な文型の復習用です。','ts-role-help'));
    }
    const clearedCount=stages.filter(stage=>done.has(stageKey(stage))).length;
    screen.appendChild(make('p','全'+count+'問／'+stages.length+'セット。全問できたセット（解き直し含む）：'+clearedCount+'／'+stages.length,'ts-role-help'));
    const recommended=nextIndex<0?0:nextIndex;
    screen.appendChild(action((nextIndex<0?'復習を始める':clearedCount?'続きから':'まずここから')+'：'+stages[recommended].title,()=>start(recommended),'ts-role-primary'));
    const help=make('details',null,'ts-role-reference');
    help.appendChild(make('summary','S（主語）〜 M（修飾語）の意味と例題を見る'));
    if(clearedCount===0)help.open=true;
    screen.appendChild(help);
    const terms = make('dl', null, 'ts-role-terms');
    for (const [label, desc] of Object.values(roles)) terms.append(make('dt',label),make('dd',desc));
    help.appendChild(terms);
    help.append(
      card('例題｜日本語で考えて、英語にする',
        '自然な日本語：私は［昨日］りんごを食べました。\n英語の順：私は［S（主語）］／食べました［V（動詞）］／りんごを［O（目的語）］／昨日［M（修飾語）］。\n英語：I［S（主語）］／ate［V（動詞）］／an apple［O（目的語）］／yesterday［M（修飾語）］.\nこの日本語の並べ替えは英語順を見えるようにする練習です。自然な日本語の語順を間違いとするものではありません。時の語句を文頭に置ける英文もありますが、この練習では最後に置きます。'),
      card('O（目的語）と C（補語）を分ける',
        'I like tennis. の tennis は「何が好き？」の答えで、O（目的語）。I am a student. の a student は「私＝生徒」で、C（補語）。The news made me happy. の happy は「私がうれしくなった」と O（目的語）の状態を説明するので、C（補語）です。'),
      card('動詞に見える語が二つあっても正しい例',
        'am playing や can play はまとめて V（動詞）。I want to play. は want［V（動詞）］が文を述べる中心で、to play は「何をしたいか」を補います。I read and she writes. には I［S（主語）］／read［V（動詞）］と she［S（主語）］／writes［V（動詞）］の二つの節があります。「動詞に見える語が二つ＝間違い」ではありません。')
    );
    const grid=make('div',null,'ts-role-stages');
    grid.appendChild(make('h3','練習セットを選ぶ'));
    stages.forEach((s,i) => {
      const b=action((done.has(stageKey(s))?'✓ ':'')+s.title+'（'+s.items.length+'問）',()=>start(i),i===0?'ts-role-primary':'ts-role-secondary');
      b.appendChild(make('small',s.note));grid.appendChild(b);
    });
    screen.append(grid, make('p','進んだセットはこの端末に保存します。通常クイズの記録や正答率には加えません。','ts-role-help'));
    const other=make('details',null,'ts-role-reference');
    other.appendChild(make('summary','ほかの英語教材'));
    if(root.TakumiEnglishStructureLab?.menu)other.appendChild(action('自分で書く英文法トレーニング',()=>root.TakumiEnglishStructureLab.menu()));
    if(typeof startEnglishQuiz==='function')other.appendChild(action('従来の英語4択を開く',()=>startEnglishQuiz()));
    screen.appendChild(other);
    show(screen.id);
  }
  function start(index) {
    stageIndex=index; questionIndex=0; first=0; solvedCount=0; setup();
  }
  function setup() {
    order=[];tags={};selected=null;tried=false;helped=false;solved=false;feedback='';showModel=false;render(true);
  }
  function liveFocus(selector) {screen.querySelector(selector)?.focus({preventScroll:true});}
  function change(fn, selector) {
    return () => {fn();render(false);if(selector)liveFocus(selector);};
  }
  function roleSuffix(q,p,index){
    if(p.roleNote)return '：'+p.roleNote;
    if((q.id==='en-give'||q.id==='mix-jp')&&p.key==='O')return index===2?'：相手':'：物';
    return '';
  }
  function render(scrolling) {
    const stage=stages[stageIndex], q=stage.items[questionIndex];
    shell(stage.title,'← 例題・ステップ選択',()=>open());
    screen.append(make('p',(questionIndex+1)+' / '+stage.items.length+'問','ts-role-help'),
      make('p',q.prompt,'ts-role-prompt'),
      make('p',q.mode==='fix'?'指定の意味に合うよう、必要な語句だけ選び、各語句に役割を付けよう。時の語句があれば最後へ。':
        '語句を英語の語順に並べ、各語句の役割を選ぼう。時の語句があれば最後へ。','ts-role-help'));
    const pool=make('div',null,'ts-role-pool');
    for (const index of q.scramble) {
      if (order.includes(index)) continue;
      const b=action(q.parts[index].text,change(()=>{order.push(index);selected=index;feedback='';},'[data-part="'+index+'"]'));
      if(q.mode!=='ja') b.lang='en'; b.disabled=solved; b.dataset.pool=String(index); pool.appendChild(b);
    }
    screen.append(make('h3','語句をタップして並べる'),pool,make('h3','並べた文・選んだ役割'));
    const list=make('ol',null,'ts-role-order');
    for (const [pos,index] of order.entries()) {
      const p=q.parts[index], li=make('li');
      const suffix=solved?roleSuffix(q,p,index):'';
      const b=action('',change(()=>{selected=index;},'[data-part="'+index+'"]'));
      b.append(make('span',p.text,'ts-role-piece'),make('span',tags[index]?role(tags[index])+suffix:'役割を選ぶ','ts-role-pick'));
      if(q.mode!=='ja') b.firstChild.lang='en';
      b.disabled=solved;b.dataset.part=String(index);b.setAttribute('aria-pressed',String(selected===index));li.appendChild(b);list.appendChild(li);
    }
    if (order.length) screen.appendChild(list);else screen.appendChild(make('p','まだ語句を置いていません。','ts-role-help'));
    if (selected!==null&&!solved) {
      const pos=order.indexOf(selected), tools=make('div',null,'ts-role-pool');
      const move=(offset,label) => {
        const b=action(label,change(()=>{[order[pos],order[pos+offset]]=[order[pos+offset],order[pos]];feedback='';},'[data-part="'+selected+'"]'));
        b.disabled=pos+offset<0||pos+offset>=order.length;return b;
      };
      tools.append(move(-1,'↑ 前へ'),move(1,'↓ 後ろへ'),action('語句を戻す',change(()=>{
        order.splice(pos,1);delete tags[selected];selected=order[Math.min(pos,order.length-1)]??null;feedback='';
      },'[data-pool="'+selected+'"]')));
      screen.appendChild(tools);
    }
    const palette=make('div',null,'ts-role-pool ts-role-palette');
    for(const key of Object.keys(roles)){
      const b=action(role(key),change(()=>{tags[selected]=key;feedback='';},'[data-role="'+key+'"]'));
      b.dataset.role=key;b.disabled=selected===null||solved;
      b.setAttribute('aria-pressed',String(selected!==null&&tags[selected]===key));palette.appendChild(b);
    }
    screen.append(make('h3',selected===null?'役割を付ける':'「'+q.parts[selected].text+'」の役割を付ける'),palette);
    const status=make('p',feedback,'ts-role-status');status.setAttribute('role','status');
    if (feedback) {status.id='ts-role-feedback';status.tabIndex=-1;}
    if (solved||showModel){
      const model=q.answer.map((index)=>{
        const p=q.parts[index];
        const name=role(p.key)+roleSuffix(q,p,index);
        return p.text+'［'+name+'］';
      }).join('／');
      screen.appendChild(card(solved?'答えと理由':'見本を使った解き直し',model+'\n'+q.why));
    }
    screen.appendChild(status);
    if (!solved) {
      screen.appendChild(action('語順と役割を確認する',()=>{
        const [result,msg]=assess(q,order,tags);feedback=msg;
        if(result==='ok'){solved=true;solvedCount++;if(!tried&&!helped)first++;}
        else if(result!=='incomplete-order'&&result!=='incomplete-role') tried=true;
        render(false);liveFocus('#ts-role-feedback');
      },'ts-role-primary'));
      screen.appendChild(action(stage.guided?'ヒントを使う（練習）':'ヒントを使う',()=>{
        helped=true;feedback=q.hint;render(false);liveFocus('#ts-role-feedback');
      }));
      if (tried&&!showModel) screen.appendChild(action('見本を見て直す',()=>{helped=true;showModel=true;render(false);}));
      if (tried) screen.appendChild(action('この問題は後でやり直す',next));
    } else {
      screen.appendChild(action(questionIndex+1===stage.items.length?'結果を見る':'次の問題へ',next,'ts-role-primary'));
    }
    if (scrolling) show(screen.id);
  }
  function next() {
    if (++questionIndex<stages[stageIndex].items.length) {setup();return;}
    const stage=stages[stageIndex];
    if(solvedCount===stage.items.length)rememberClear(stage);
    shell(stage.title+'｜結果','← 例題・ステップ選択',()=>open());
    screen.appendChild(card('このセットの結果','最初の判定で自力正解：'+first+'／'+stage.items.length+'問。\n直して正解したものを含む：'+solvedCount+'／'+stage.items.length+'問。'));
    if(stageIndex+1<stages.length)screen.appendChild(action('次のステップへ',()=>start(stageIndex+1),'ts-role-primary'));
    screen.appendChild(action('このセットをもう一度',()=>start(stageIndex)));
    show(screen.id);
  }
  const style=make('style');
  style.textContent=`
    .ts-role-screen{font-size:15px;line-height:1.6;overflow-wrap:anywhere}
    .ts-role-screen h2{font-size:21px;margin:12px 0 8px}.ts-role-screen h3{font-size:15px;margin:14px 0 7px}
    .ts-role-screen button{min-height:44px;max-width:100%;overflow-wrap:anywhere}
    .ts-role-primary,.ts-role-secondary{color:#164760;background:#fff;border:1px solid #98b1c0;border-radius:10px;padding:7px 11px;font-weight:750}
    .ts-role-primary{width:100%;background:#1d597c;color:#fff;border-color:#1d597c;margin:8px 0}
    .ts-role-screen>button.ts-role-secondary{width:100%;margin:5px 0;text-align:left}
    .ts-role-screen button[aria-pressed=true]{background:#ddf1ff;border-color:#20516a;box-shadow:inset 0 0 0 1px #20516a}
    .ts-role-screen button:disabled{opacity:.65}
    .ts-role-screen button:focus-visible{outline:3px solid #0b526f;outline-offset:2px}
    .ts-role-terms{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:5px 10px;background:#fff;padding:12px;border-radius:10px}
    .ts-role-terms dt{font-weight:800;color:#164760}.ts-role-terms dd{margin:0}
    .ts-role-card{background:#fff;border:1px solid #cbdce7;padding:10px 12px;border-radius:10px;margin:10px 0}
    .ts-role-card h3{margin:0 0 5px}.ts-role-card p{white-space:pre-line;margin:0}
    .ts-role-stages{display:grid;gap:8px;margin-top:16px}.ts-role-stages button{text-align:left;margin:0}
    .ts-role-reference{margin:10px 0;padding:8px 10px;border:1px solid #cbdce7;border-radius:10px}.ts-role-reference summary{cursor:pointer;font-weight:750}.ts-role-reference button{width:100%;margin-top:8px}
    .ts-role-stages small{display:block;font-size:12px;font-weight:500}
    .ts-role-pool{display:flex;gap:6px;flex-wrap:wrap}.ts-role-palette button{flex:1 1 auto}
    .ts-role-order{padding-left:25px;margin:0 0 8px}.ts-role-order li{padding:2px 0}
    .ts-role-order button{width:100%;text-align:left;display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap}
    .ts-role-pick{font-size:13px;color:#31576b}
    .ts-role-help{font-size:13px;color:#40535c}.ts-role-prompt{font-weight:800;background:#e7f2f8;border-radius:10px;padding:11px}
    .ts-role-status:not(:empty){margin:10px 0;background:#f9f1dc;color:#4d3812;padding:10px;border-radius:9px}`;
  document.head.appendChild(style);
  root.TakumiSentenceRoles={open, assess, stages, roles};
  root.TakumiCurriculum?.drawCards?.();
})(window);
