'use strict';
const RECIPES = {
 cake:{name:'いちごショートケーキ',icon:'🍰',store:0,desc:'ふわふわの生地といちご',steps:[['wholeeggs','🥚','卵','卵を泡立てる'],['sugar','🧂','砂糖','砂糖を加えて泡立てる'],['flour','🌾','薄力粉','ふるった粉を合わせる'],['oven','🔥','オーブン','型に入れて焼く'],['berry','🍓','クリームといちご','冷めた生地に飾りつける']]},
 cookie:{name:'バタークッキー',icon:'🍪',store:0,desc:'さくさくの焼き菓子',steps:[['butter','🧈','バター','やわらかくしたバターを混ぜる'],['sugar','🧂','砂糖','砂糖を混ぜる'],['egg','🥚','卵','少しずつ混ぜる'],['flour','🌾','薄力粉','粉を合わせて生地を整える'],['oven','🔥','オーブン','形を作って焼く']]},
 pudding:{name:'カスタードプリン',icon:'🍮',store:1,desc:'カフェの定番メニュー',steps:[['caramel','🍯','カラメル','カップにカラメルを入れる'],['eggs','🥚','卵','卵をほぐす'],['sugar','🧂','砂糖','砂糖を混ぜる'],['milk','🥛','牛乳','牛乳を合わせてこす'],['steam','♨️','湯せん','カップに入れて加熱・冷却する']]},
 chocolate:{name:'生チョコトリュフ',icon:'🍫',store:2,desc:'ショコラトリー限定',steps:[['chocolate','🍫','チョコレート','細かく刻む'],['cream','🥛','生クリーム','温めたクリームを加える'],['whisk','🥄','混ぜる','なめらかになるまで合わせる'],['cool','🧊','冷蔵庫','冷やして一口サイズにする'],['cocoa','🟤','ココア','表面をココアで仕上げる']]}
};
const step=(key,icon,name,action)=>[key,icon,name,action];
Object.assign(RECIPES,{
 tart:{name:'ブルーベリータルト',icon:'🫐',store:0,unlock:1,desc:'サクサク生地とベリーの宝石',steps:[step('butter','🧈','バター','生地用のバターを練る'),step('flour','🌾','薄力粉','タルト生地を作る'),step('oven','🔥','オーブン','タルトを焼く'),step('custard','🍮','カスタード','カスタードをしぼる'),step('blueberry','🫐','ブルーベリー','ブルーベリーを飾る')]},
 roll:{name:'抹茶ロールケーキ',icon:'🍵',store:0,unlock:2,desc:'香り高い抹茶とクリーム',steps:[step('eggs','🥚','卵','卵を泡立てる'),step('matcha','🍵','抹茶','抹茶を混ぜる'),step('flour','🌾','薄力粉','生地を合わせる'),step('oven','🔥','オーブン','薄く焼き上げる'),step('cream','🥛','生クリーム','クリームを巻いて仕上げる')]},
 macaron:{name:'彩りマカロン',icon:'🧁',store:0,unlock:4,desc:'アーモンドと華やかな色',steps:[step('eggwhite','🥚','卵白','メレンゲを作る'),step('almond','🥜','アーモンド粉','アーモンド粉を加える'),step('color','🎨','色素','生地に色をつける'),step('oven','🔥','オーブン','色鮮やかに焼き上げる'),step('ganache','🍫','ガナッシュ','クリームをはさんで仕上げる')]},
 pancake:{name:'フルーツパンケーキ',icon:'🥞',store:1,unlock:3,desc:'ふんわり焼いてフルーツを盛る',steps:[step('egg','🥚','卵','卵を混ぜる'),step('milk','🥛','牛乳','牛乳を加える'),step('flour','🌾','薄力粉','生地を混ぜる'),step('pan','🍳','フライパン','両面を焼く'),step('fruit','🍑','フルーツ','果物とはちみつで仕上げる')]},
 parfait:{name:'季節のフルーツパフェ',icon:'🍨',store:1,unlock:5,desc:'冷たいアイスと季節の果物',steps:[step('granola','🌾','グラノーラ','グラスの底を作る'),step('cream','🥛','クリーム','クリームを絞る'),step('fruit','🍑','果物','果物を重ねる'),step('ice','🍨','アイス','アイスをのせる'),step('berry','🍓','いちご','いちごで飾る')]},
 coffee:{name:'カフェラテ',icon:'☕',store:1,unlock:6,desc:'香ばしいコーヒーとミルク',steps:[step('beans','🫘','コーヒー豆','コーヒー豆を挽く'),step('water','💧','お湯','コーヒーを抽出する'),step('milk','🥛','牛乳','ミルクを温める'),step('whisk','🥄','泡','ミルクを泡立てる'),step('cocoa','🟤','ココア','ラテアートで仕上げる')]},
 brownie:{name:'くるみブラウニー',icon:'🍫',store:2,unlock:7,desc:'濃厚チョコとくるみ',steps:[step('chocolate','🍫','チョコ','チョコを溶かす'),step('butter','🧈','バター','バターを加える'),step('walnut','🥜','くるみ','くるみと生地を合わせる'),step('oven','🔥','オーブン','しっとり焼く'),step('cocoa','🟤','ココア','切り分けて仕上げる')]},
 mousse:{name:'チョコレートムース',icon:'🍫',store:2,unlock:9,desc:'ふわとろ濃厚ムース',steps:[step('chocolate','🍫','チョコ','チョコレートを溶かす'),step('cream','🥛','生クリーム','クリームを泡立てる'),step('whisk','🥄','泡立て','優しく混ぜる'),step('cool','🧊','冷蔵庫','冷やし固める'),step('mint','🌿','ミント','ミントで仕上げる')]},
 bonbon:{name:'ボンボンショコラ',icon:'🍬',store:2,unlock:11,desc:'宝石のようなチョコ',steps:[step('chocolate','🍫','チョコ','チョコをテンパリングする'),step('mold','🧊','型','型にチョコを流す'),step('ganache','🍫','ガナッシュ','中にガナッシュを詰める'),step('cool','🧊','冷蔵庫','冷やして型から出す'),step('gold','✨','金箔','金箔で仕上げる')]}
});
function menuOpen(s,r){return s.served>=(r.unlock||0)&&s.owned.includes(r.store);}
function pantry(s){const seen=new Map();Object.values(RECIPES).filter(r=>menuOpen(s,r)).forEach(r=>r.steps.forEach(st=>{if(!['oven','steam','pan','cool','whisk','mold'].includes(st[0]))seen.set(st[2],st[1])}));return [...seen].map(([name,icon])=>({name,icon}));}
const STORES=[{name:'アトリエ本店',ico:'🏠',desc:'ケーキと焼き菓子のお店',need:0,cost:0,cs:0},{name:'駅前スイーツカフェ',ico:'☕',desc:'プリンを提供するカフェ。新しい客層へ！',need:1800,cost:1200,cs:70},{name:'ショコラ専門店',ico:'🍫',desc:'生チョコトリュフを販売する専門店。',need:4000,cost:2500,cs:80}];
const M=(p,a,opts,why)=>({type:'math',p,a,opts:[a,...opts],why});
const E=(p,a,why)=>({type:'english',p,a,why});
const MATH=[
 M('小麦粉200gの3/4は何g？','150g',['50g','175g','267g'],'200×3/4＝150g。'),
 M('1個120円のお菓子をx個買い、合計840円。xは？','7',['6','8','9'],'120x＝840、x＝7。'),
 M('3x−5＝16 を解こう。','x＝7',['x＝−7','x＝11','x＝3'],'3x＝21 → x＝7。'),
 M('クリームを 2 : 3 に分ける。合計250g。少ない方は？','100g',['150g','125g','83g'],'全体5等分で50g、2つ分で100g。'),
 M('y＝−2x＋9。x＝4のときyは？','1',['17','−1','11'],'−2×4＋9＝1。'),
 M('点 (1,8) と (4,2) を通る直線の傾きは？','−2',['2','−3','3'],'yの増加量−6 ÷ xの増加量3＝−2。'),
 M('個数がx、所要時間がy分、xy＝24。x＝6のときyは？','4分',['3分','6分','18分'],'反比例：24÷6＝4。'),
 M('−3x ≧ 12 を解こう。','x≦−4',['x≧−4','x≧4','x≦4'],'負の数で割ると不等号の向きが逆になる。'),
 M('定価600円を20％引きにする。販売価格は？','480円',['120円','520円','580円'],'600×0.8＝480円。'),
 M('卵と牛乳を合わせて12個。卵x、牛乳y、卵は牛乳の2倍。式は？','x＋y＝12、x＝2y',['x＋y＝12、y＝2x','x−y＝12、x＝2y','2x＋2y＝12'],'個数の合計と2倍の条件を別々に書く。'),
 M('底辺8cm、高さ5cmの三角形の面積は？','20cm²',['40cm²','13cm²','26cm²'],'8×5÷2＝20。'),
 M('Aは毎分40m、Bは毎分60m。3分後、BはAより何m先？','60m',['20m','120m','180m'],'位置の差：(60−40)×3＝60m。'),
 M('直径10cmの円の半径は？','5cm',['10cm','20cm','2.5cm'],'半径は直径の半分。'),
 M('2辺5cm、8cmの三角形。残りの辺xが整数なら、最小のxは？','4cm',['3cm','2cm','5cm'],'三角形の成立にはx＞8−5＝3が必要。'),
 M('0.5x＋3＝8 を解こう。','x＝10',['x＝5','x＝−10','x＝16'],'0.5x＝5 → x＝10。'),
 M('1箱に6個。3箱とばら4個で何個？','22個',['18個','13個','24個'],'6×3＋4＝22。'),
 M('原価180円、売価300円。1個の利益は？','120円',['180円','480円','100円'],'売価−原価＝300−180＝120。'),
 M('毎分30m進むA。Bは150m先で停止。4分後の差は？','30m',['120m','270m','−30m'],'Aは120m、Bは150m。差は30m。'),
 M('2/3 ＋ 1/4 は？','11/12',['3/7','3/12','5/7'],'通分して8/12＋3/12＝11/12。'),
 M('12個作ったうち9個が売れた。販売率は？','75%',['25%','90%','67%'],'9÷12×100＝75％。')
];
const ENGLISH=[
 {
  "type": "english",
  "p": "私は毎朝早く起きなければなりません。",
  "a": [
   "I",
   "have to get up",
   "early",
   "every morning."
  ],
  "roles": [
   "S",
   "V",
   "M",
   "M"
  ],
  "why": "have to + 原形＝義務。get up は起きる。early は時を表すM。",
  "wrong": [
   "has to get up",
   "earley",
   "have to gets up",
   "every mornings."
  ]
 },
 {
  "type": "english",
  "p": "彼女は今日は宿題をする必要はありません。",
  "a": [
   "She",
   "doesn't have to do",
   "her homework",
   "today."
  ],
  "roles": [
   "S",
   "V",
   "O",
   "M"
  ],
  "why": "doesn't have to は「しなくてよい」。must not は禁止。doesn't の後は原形。",
  "wrong": [
   "doesn't has to do",
   "tody.",
   "must not do",
   "her homeworks"
  ]
 },
 {
  "type": "english",
  "p": "私たちは図書館で静かにしなければなりません。",
  "a": [
   "We",
   "must be",
   "quiet",
   "in the library."
  ],
  "roles": [
   "S",
   "V",
   "C",
   "M"
  ],
  "why": "quiet はWeの状態C。must＋原形。in the library は場所M。",
  "wrong": [
   "must are",
   "in the libary.",
   "quite",
   "must to be"
  ]
 },
 {
  "type": "english",
  "p": "私の弟はスポーツが得意です。",
  "a": [
   "My brother",
   "is",
   "good at sports."
  ],
  "roles": [
   "S",
   "V",
   "C"
  ],
  "why": "be good at ～＝～が得意。good at sports 全体が主語の状態C。",
  "wrong": [
   "are",
   "good at sportss.",
   "good in sports.",
   "My brothers"
  ]
 },
 {
  "type": "english",
  "p": "彼女は宇宙に興味があります。",
  "a": [
   "She",
   "is",
   "interested in space."
  ],
  "roles": [
   "S",
   "V",
   "C"
  ],
  "why": "be interested in ～＝～に興味がある。主語の状態を述べるC。",
  "wrong": [
   "interesting in space.",
   "intrested in space.",
   "isn't",
   "interested on space."
  ]
 },
 {
  "type": "english",
  "p": "私は昨日友達に手紙を送りました。",
  "a": [
   "I",
   "sent",
   "my friend",
   "a letter",
   "yesterday."
  ],
  "roles": [
   "S",
   "V",
   "O",
   "O",
   "M"
  ],
  "why": "send 人 物＝人に物を送る。二つのO、過去形 sent。",
  "wrong": [
   "sended",
   "my freind",
   "a letters",
   "yestarday."
  ]
 },
 {
  "type": "english",
  "p": "その知らせは私を幸せにしました。",
  "a": [
   "The news",
   "made",
   "me",
   "happy."
  ],
  "roles": [
   "S",
   "V",
   "O",
   "C"
  ],
  "why": "make O C＝OをCの状態にする。meがO、happyはC。",
  "wrong": [
   "make",
   "hapy.",
   "I",
   "makes"
  ]
 },
 {
  "type": "english",
  "p": "その花は美しく見えます。",
  "a": [
   "The flowers",
   "look",
   "beautiful."
  ],
  "roles": [
   "S",
   "V",
   "C"
  ],
  "why": "look C＝Cに見える。flowers は複数なのでlook。",
  "wrong": [
   "looks",
   "beautifull.",
   "is look",
   "beutiful."
  ]
 },
 {
  "type": "english",
  "p": "彼らは放課後に駅で会います。",
  "a": [
   "They",
   "meet",
   "at the station",
   "after school."
  ],
  "roles": [
   "S",
   "V",
   "M",
   "M"
  ],
  "why": "meet はV。場所・時間のまとまりがM。ここでは提示順で練習。",
  "wrong": [
   "meets",
   "at the staion",
   "after schools.",
   "met"
  ]
 },
 {
  "type": "english",
  "p": "私は毎日英語を勉強します。",
  "a": [
   "I",
   "study",
   "English",
   "every day."
  ],
  "roles": [
   "S",
   "V",
   "O",
   "M"
  ],
  "why": "study の対象EnglishはO。every dayは時のM。",
  "wrong": [
   "studies",
   "Englesh",
   "every days.",
   "studied"
  ]
 },
 {
  "type": "english",
  "p": "この本はとても役に立ちます。",
  "a": [
   "This book",
   "is",
   "very useful."
  ],
  "roles": [
   "S",
   "V",
   "C"
  ],
  "why": "very useful は主語の状態C。usefulのつづりに注意。",
  "wrong": [
   "are",
   "very usefull.",
   "very use.",
   "was"
  ]
 },
 {
  "type": "english",
  "p": "私の父は私に新しいかばんを買ってくれました。",
  "a": [
   "My father",
   "bought",
   "me",
   "a new bag."
  ],
  "roles": [
   "S",
   "V",
   "O",
   "O"
  ],
  "why": "buy 人 物＝人に物を買う。boughtは過去形。",
  "wrong": [
   "buyed",
   "a new bags.",
   "I",
   "brought"
  ]
 },
 {
  "type": "english",
  "p": "私は明日その博物館を訪れるつもりです。",
  "a": [
   "I",
   "will visit",
   "the museum",
   "tomorrow."
  ],
  "roles": [
   "S",
   "V",
   "O",
   "M"
  ],
  "why": "will + 動詞の原形。museumはO、tomorrowはM。",
  "wrong": [
   "will visits",
   "tommorow.",
   "the musium",
   "will visited"
  ]
 },
 {
  "type": "english",
  "p": "あなたはどこに住んでいますか。",
  "a": [
   "Where",
   "do",
   "you",
   "live?"
  ],
  "roles": [
   "M",
   "V",
   "S",
   "V"
  ],
  "why": "Whereは場所M。doは助動詞、liveは本動詞（両方Vのまとまり）。",
  "wrong": [
   "does",
   "Were",
   "lives?",
   "lived?"
  ]
 },
 {
  "type": "english",
  "p": "彼はたいてい学校へ歩いて行きます。",
  "a": [
   "He",
   "usually walks",
   "to school."
  ],
  "roles": [
   "S",
   "V",
   "M"
  ],
  "why": "usuallyは頻度（この問題ではVと一緒に提示）。walksは三単現。to schoolは行き先M。",
  "wrong": [
   "usually walk",
   "to shcool.",
   "usually walked",
   "always walks"
  ]
 },
 {
  "type": "english",
  "p": "私たちは雨が降っていたので家にいました。",
  "a": [
   "We",
   "stayed",
   "at home",
   "because it was raining."
  ],
  "roles": [
   "S",
   "V",
   "M",
   "M"
  ],
  "why": "because 以下は理由M。at homeは場所M。",
  "wrong": [
   "stay",
   "becouse it was raining.",
   "at hom.",
   "because it is raining."
  ]
 },
 {
  "type": "english",
  "p": "彼は医者になりました。",
  "a": [
   "He",
   "became",
   "a doctor."
  ],
  "roles": [
   "S",
   "V",
   "C"
  ],
  "why": "become C＝Cになる。doctorは主語の正体を表すC。",
  "wrong": [
   "becomed",
   "a docter.",
   "a doctors.",
   "becomes"
  ]
 },
 {
  "type": "english",
  "p": "その犬をポチと呼びましょう。",
  "a": [
   "Let's call",
   "the dog",
   "Pochi."
  ],
  "roles": [
   "V",
   "O",
   "C"
  ],
  "why": "Let's callは勧誘の動詞のまとまり。dogはO、PochiはOの名前C。",
  "wrong": [
   "Let's calls",
   "Lets call",
   "a dogs",
   "Pochies."
  ]
 },
 {
  "type": "english",
  "p": "私はこの問題を理解しています。",
  "a": [
   "I",
   "understand",
   "this problem."
  ],
  "roles": [
   "S",
   "V",
   "O"
  ],
  "why": "understand＝理解する。this problemは対象O。",
  "wrong": [
   "understands",
   "this problam.",
   "understood",
   "these problem."
  ]
 },
 {
  "type": "english",
  "p": "彼女は私より速く走ります。",
  "a": [
   "She",
   "runs",
   "faster than me."
  ],
  "roles": [
   "S",
   "V",
   "M"
  ],
  "why": "比較級＋than。速く走るのでfaster than meはM。",
  "wrong": [
   "run",
   "faster then me.",
   "fastest than me.",
   "runs fast"
  ]
 },
 {
  "type": "english",
  "p": "私は本を読むことが好きです。",
  "a": [
   "I",
   "like",
   "reading books."
  ],
  "roles": [
   "S",
   "V",
   "O"
  ],
  "why": "reading booksは動名詞のまとまり。likeの対象O。",
  "wrong": [
   "likes",
   "reeding books.",
   "read books.",
   "reading bookes."
  ]
 },
 {
  "type": "english",
  "p": "その映画はおもしろかったです。",
  "a": [
   "The movie",
   "was",
   "interesting."
  ],
  "roles": [
   "S",
   "V",
   "C"
  ],
  "why": "interestingは映画の性質C。人の気持ちはinterested。",
  "wrong": [
   "were",
   "intresting.",
   "interested.",
   "is"
  ]
 },
 {
  "type": "english",
  "p": "私たちは公園で友達と遊びました。",
  "a": [
   "We",
   "played",
   "with our friends",
   "in the park."
  ],
  "roles": [
   "S",
   "V",
   "M",
   "M"
  ],
  "why": "playedは過去形。with ～ は相手、in ～ は場所。",
  "wrong": [
   "play",
   "in the prk.",
   "with ours friends",
   "plays"
  ]
 },
 {
  "type": "english",
  "p": "妹は音楽を聴くのが好きです。",
  "a": [
   "My sister",
   "likes",
   "listening to music."
  ],
  "roles": [
   "S",
   "V",
   "O"
  ],
  "why": "listen to ～。listening to music全体がO。三単現likes。",
  "wrong": [
   "like",
   "lisening to music.",
   "listening music.",
   "likes to listening"
  ]
 },
 {
  "type": "english",
  "p": "私はその答えを知りません。",
  "a": [
   "I",
   "do not know",
   "the answer."
  ],
  "roles": [
   "S",
   "V",
   "O"
  ],
  "why": "do not＋原形。the answerはO。",
  "wrong": [
   "does not know",
   "the anser.",
   "do not knows",
   "did not knew"
  ]
 },
 {
  "type": "english",
  "p": "彼女は先生に質問しました。",
  "a": [
   "She",
   "asked",
   "her teacher",
   "a question."
  ],
  "roles": [
   "S",
   "V",
   "O",
   "O"
  ],
  "why": "ask 人 物＝人に物を尋ねる。どちらもO。",
  "wrong": [
   "ask",
   "her techer",
   "a questions.",
   "asked to"
  ]
 },
 {
  "type": "english",
  "p": "彼女は忙しいように見えます。",
  "a": [
   "She",
   "looks",
   "busy."
  ],
  "roles": [
   "S",
   "V",
   "C"
  ],
  "why": "look＋形容詞。busyは主語の状態C。",
  "wrong": [
   "look",
   "buisy.",
   "busily.",
   "looks at"
  ]
 },
 {
  "type": "english",
  "p": "私たちは地球を大切にしなければなりません。",
  "a": [
   "We",
   "have to protect",
   "the Earth."
  ],
  "roles": [
   "S",
   "V",
   "O"
  ],
  "why": "have to + 原形、protect＝守る。the EarthはO。",
  "wrong": [
   "has to protect",
   "the Erath.",
   "have to protects",
   "must not protect"
  ]
 },
 {
  "type": "english",
  "p": "私は放課後、友達と勉強する予定です。",
  "a": [
   "I",
   "will study",
   "with my friend",
   "after school."
  ],
  "roles": [
   "S",
   "V",
   "M",
   "M"
  ],
  "why": "will＋原形。with、afterのまとまりはM。",
  "wrong": [
   "will studies",
   "with my freind",
   "after shcool.",
   "will studied"
  ]
 },
 {
  "type": "english",
  "p": "彼女はその部屋をきれいに保ちました。",
  "a": [
   "She",
   "kept",
   "the room",
   "clean."
  ],
  "roles": [
   "S",
   "V",
   "O",
   "C"
  ],
  "why": "keep O C＝OをCの状態に保つ。keptは過去形。",
  "wrong": [
   "keeped",
   "cleen.",
   "the rooms",
   "keeps"
  ]
 },
 {
  "type": "english",
  "p": "彼らは昨日早く到着しました。",
  "a": [
   "They",
   "arrived",
   "early",
   "yesterday."
  ],
  "roles": [
   "S",
   "V",
   "M",
   "M"
  ],
  "why": "arriveは目的語を直接とらない。early、yesterdayはM。",
  "wrong": [
   "arrive",
   "earley",
   "yestarday.",
   "arriveded"
  ]
 },
 {
  "type": "english",
  "p": "あなたの兄は何になりたいですか。",
  "a": [
   "What",
   "does",
   "your brother",
   "want to be?"
  ],
  "roles": [
   "C",
   "V",
   "S",
   "V"
  ],
  "why": "Whatはbeの補語を尋ねる。doesとwant to beは離れたV。",
  "wrong": [
   "do",
   "want to bee?",
   "wants to be?",
   "your brothers"
  ]
 },
 {
  "type": "english",
  "p": "私は新しいことを学ぶことが好きです。",
  "a": [
   "I",
   "enjoy",
   "learning new things."
  ],
  "roles": [
   "S",
   "V",
   "O"
  ],
  "why": "enjoyの後は動名詞。learning new thingsがO。",
  "wrong": [
   "enjoys",
   "lerning new things.",
   "learn new things.",
   "learning new thing."
  ]
 },
 {
  "type": "english",
  "p": "その先生は私たちに英語を教えます。",
  "a": [
   "The teacher",
   "teaches",
   "us",
   "English."
  ],
  "roles": [
   "S",
   "V",
   "O",
   "O"
  ],
  "why": "teach 人 物。usとEnglishはO。三単現teaches。",
  "wrong": [
   "teach",
   "Englih.",
   "we",
   "teachs"
  ]
 },
 {
  "type": "english",
  "p": "私は彼を親切だと思いました。",
  "a": [
   "I",
   "found",
   "him",
   "kind."
  ],
  "roles": [
   "S",
   "V",
   "O",
   "C"
  ],
  "why": "find O C＝OがCだと分かる。himはO、kindはC。",
  "wrong": [
   "finded",
   "kinde.",
   "he",
   "finds"
  ]
 },
 {
  "type": "english",
  "p": "彼女は明日バスで来ます。",
  "a": [
   "She",
   "will come",
   "by bus",
   "tomorrow."
  ],
  "roles": [
   "S",
   "V",
   "M",
   "M"
  ],
  "why": "by bus＝バスで（手段M）。tomorrow＝時M。",
  "wrong": [
   "will comes",
   "by buss",
   "tomorow.",
   "will came"
  ]
 },
 {
  "type": "english",
  "p": "彼は部屋に入ってすぐ眠りました。",
  "a": [
   "He",
   "fell asleep",
   "soon after entering the room."
  ],
  "roles": [
   "S",
   "V",
   "M"
  ],
  "why": "fall asleep＝眠りにつく。fellは過去形。soon after ～は時M。",
  "wrong": [
   "fall asleep",
   "fel asleep",
   "soon after enter the room.",
   "fell sleep"
  ]
 },
 {
  "type": "english",
  "p": "私は友達の誕生日を覚えています。",
  "a": [
   "I",
   "remember",
   "my friend's birthday."
  ],
  "roles": [
   "S",
   "V",
   "O"
  ],
  "why": "rememberの対象はO。friend's＝友達の。",
  "wrong": [
   "remembers",
   "my friend's birthdy.",
   "my friend birthday.",
   "remembered"
  ]
 },
 {
  "type": "english",
  "p": "彼女はその計画に賛成しています。",
  "a": [
   "She",
   "agrees",
   "with the plan."
  ],
  "roles": [
   "S",
   "V",
   "M"
  ],
  "why": "agree with ～＝～に賛成する。with以下は前置詞のまとまり。",
  "wrong": [
   "agree",
   "with the plann.",
   "to the plan.",
   "agrees with"
  ]
 },
 {
  "type": "english",
  "p": "その生徒は昨日とても疲れていました。",
  "a": [
   "The student",
   "was",
   "very tired",
   "yesterday."
  ],
  "roles": [
   "S",
   "V",
   "C",
   "M"
  ],
  "why": "tiredは主語の状態C。yesterdayから過去形was。",
  "wrong": [
   "were",
   "yestarday.",
   "very tiring",
   "is"
  ]
 }
];
// Distractors are authored per question, not arbitrary strings.
const EXTRA_MATH=[['125g','200g'],['5','10'],['x＝5','x＝21'],['50g','200g'],['−17','9'],['−6','6'],['2分','8分'],['x≦−3','x≧−3'],['500円','400円'],['x−y＝12、y＝2x','x＋y＝12、x＝y'],['16cm²','24cm²'],['40m','100m'],['4cm','6cm'],['6cm','7cm'],['x＝1','x＝2.5'],['20個','28個'],['90円','300円'],['50m','150m'],['13/12','5/12'],['60%','80%']];
MATH.forEach((q,i)=>q.opts=[...new Set([...q.opts,...EXTRA_MATH[i]])]);

function wordBank(r){const q=question(r);return [...q.a,...q.wrong.slice(0,r.level===3?4:r.level===2?3:2)];}
function levelFor(s){return s.served>=5?3:s.served>=2?2:1;}
const CS=typeof module!=='undefined'&&module.exports?require('./reputation.js').skillCS:window.StudyReputation.skillCS;
const PRICE=120, KEY='study-kitchen-english-v2';
function initial(){return {csVersion:2,orderCorrect:0,orderAttempts:0,roleCorrect:0,roleAttempts:0,csHistoryIncomplete:false,gross:0,cash:0,attempts:0,correct:0,served:0,owned:[0],store:0,mode:'english',history:[],run:null,round:0};}
const skillKeys=['orderCorrect','orderAttempts','roleCorrect','roleAttempts'];
function addSkills(s,record){for(const key of skillKeys)s[key]=(Number(s[key])||0)+(Number(record[key])||0);}
function restore(saved){
 const s={...initial(),...saved};
 if(saved.csVersion!==2){
  for(const k of skillKeys)s[k]=0;
  let count=0;
  for(const h of s.history){
   if(h.mode==='english'&&h.orderAttempts>0&&h.roleAttempts>0){addSkills(s,h);h.cs=Math.round(CS(h).overall);count++;}
  }
  s.csHistoryIncomplete=s.served>count;
 }
 s.csVersion=2;return s;
}
function accuracy(s){const a=CS(s).overall;return a===null?null:Math.round(a);}
function percent(n){return n===null?'—':Math.round(n)+'%';}
function skillCSLine(s){const x=CS(s);return '語順 '+percent(x.order)+' ／ 文法 '+percent(x.grammar);}

function canBuy(s,i){const v=STORES[i];return !s.owned.includes(i)&&s.gross>=v.need&&s.cash>=v.cost&&(CS(s).overall||0)>=v.cs;}
function buy(s,i){if(!canBuy(s,i))return false;s.cash-=STORES[i].cost;s.owned.push(i);s.store=i;return true;}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function createRun(s,rid){s.mode='english';if(s.run||!RECIPES[rid]||RECIPES[rid].store!==s.store||!menuOpen(s,RECIPES[rid]))return false;
 const bank=s.mode==='english'?ENGLISH:MATH;const day=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()),recent=new Map(),today=new Set();for(const rec of s.history){for(const a of rec.answers||[]){if(!recent.has(a.index))recent.set(a.index,a);if(a.date===day)today.add(a.index)}} const sequence=Array.from({length:bank.length},(_,i)=>(s.round*5+i)%bank.length); const priority=i=>(today.has(i)?40:0)+(recent.has(i)?(recent.get(i).first?20:0):10);const idx=sequence.sort((a,b)=>priority(a)-priority(b)).slice(0,5);s.run={rid,store:s.store,mode:s.mode,level:levelFor(s),stage:0,phase:'quiz',first:null,correct:0,attempts:0,misses:0,selection:[],order:idx,options:null,feedback:null,orderCorrect:0,orderAttempts:0,roleCorrect:0,roleAttempts:0,roleFirst:null,roleSelection:[],roleFocus:0,roleFeedback:null,answers:[]};return true;}
function question(r){return (r.mode==='english'?ENGLISH:MATH)[r.order[r.stage]]}
function prepare(r){if(r.options)return;r.options=shuffle(r.mode==='english'?wordBank(r).map((_,i)=>i):question(r).opts.slice(0,Math.min(6,3+(r.level||1))));}
const ROLE_NAMES={S:'主語',V:'動詞',O:'目的語',C:'補語',M:'修飾語',X:'導入'};
const ROLE_HINTS={S:'誰・何が主役かを考えよう。',V:'どうする・どんな状態かを表す動詞のまとまり。助動詞もVに含める。',O:'動詞の対象「何を・誰に」を探そう。',C:'SやOの正体・状態を説明していないかな？',M:'いつ・どこ・なぜ・どのようにを付け足す語句。'};
const ROLE_KEYS=['S','V','O','C','M'];
function initRoleSelection(r){const q=question(r);r.roleSelection=q.roles.map(k=>k==='X'?'X':null);r.roleFocus=r.roleSelection.findIndex(v=>v===null);r.roleFeedback=null;r.roleFirst=null;}
function grade(s,value){
 const r=s.run;if(!r||r.phase!=='quiz')return false;const q=question(r);
 const ok=q.type==='math'?value===q.a:Array.isArray(value)&&value.length===q.a.length&&value.every((v,i)=>v===i);
 if(r.first===null){r.first=ok;r.attempts++;if(q.type==='math'&&ok)r.correct++;if(q.type==='english'){r.orderAttempts=(r.orderAttempts||0)+1;if(ok)r.orderCorrect=(r.orderCorrect||0)+1;}}
 r.feedback={ok,text:q.why};
 if(ok){r.selection=[];r.options=null;if(q.type==='math')r.phase='ingredient';else{r.phase='roles';initRoleSelection(r);}}
 else if(q.type==='english'){r.selection=[];}
 return ok;
}
function assignRole(r,role){if(r.phase!=='roles'||!ROLE_KEYS.includes(role))return;const q=question(r),i=r.roleFocus;if(i<0||i>=q.roles.length||q.roles[i]==='X')return;r.roleSelection[i]=role;r.roleFeedback=null;let next=r.roleSelection.findIndex((v,n)=>v===null&&n>i);if(next<0)next=r.roleSelection.findIndex(v=>v===null);r.roleFocus=next;}
function gradeRoles(s,values){
 const r=s.run;if(!r||r.phase!=='roles')return false;const q=question(r);if(!Array.isArray(values)||values.length!==q.roles.length||values.some((v,i)=>q.roles[i]!=='X'&&!ROLE_KEYS.includes(v)))return false;
 const hits=q.roles.map((x,i)=>x==='X'||x===values[i]);const total=q.roles.filter(x=>x!=='X').length,correct=hits.filter((x,i)=>x&&q.roles[i]!=='X').length;const ok=correct===total;
 if(r.roleFirst===null){r.roleFirst=ok;r.roleAttempts=(r.roleAttempts||0)+total;r.roleCorrect=(r.roleCorrect||0)+correct;if(ok&&r.first)r.correct++;}
 r.roleSelection=values.map((v,i)=>q.roles[i]==='X'?'X':v);
 if(ok){r.phase='ingredient';r.roleFeedback=null;r.feedback={ok:true,text:q.why};r.roleFocus=-1;}
 else {const bad=hits.findIndex(v=>!v);r.roleFeedback='「'+q.a[bad]+'」の役割を見直そう。'+(ROLE_HINTS[q.roles[bad]]||'');r.roleSelection=r.roleSelection.map((v,i)=>hits[i]?v:null);r.roleFocus=bad;}
 return ok;
}
function addIngredient(s,key){const r=s.run;if(!r||r.phase!=='ingredient')return false;const wanted=RECIPES[r.rid].steps[r.stage][0];if(key!==wanted){r.misses++;r.feedback={ok:false,text:'レシピメモで材料の順番を確かめよう。もう一度！'};return false;}
 if(r.mode==='english'&&r.roleSelection?.length){const q=question(r);r.lastReview={a:q.a,roles:q.roles,why:q.why};r.answers=r.answers||[];r.answers.push({index:r.order[r.stage],date:new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()),first:!!(r.first&&r.roleFirst),orderCorrect:!!r.first,roleCorrect:!!r.roleFirst});}
 r.stage++;r.selection=[];r.options=null;r.first=null;r.feedback=null;r.roleFirst=null;r.roleSelection=[];r.roleFocus=0;r.roleFeedback=null;
 if(r.stage===RECIPES[r.rid].steps.length){r.phase='ready';}else{r.phase='quiz';}return true;}
function serve(s){const r=s.run;if(!r||r.phase!=='ready')return null;let result={answers:r.answers||[],date:new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date()),rid:r.rid,mode:r.mode,correct:r.correct,attempts:r.attempts,misses:r.misses,orderCorrect:r.orderCorrect||0,orderAttempts:r.orderAttempts||0,roleCorrect:r.roleCorrect||0,roleAttempts:r.roleAttempts||0,sales:r.correct*PRICE,cs:accuracy(r)};addSkills(s,result);s.cash+=result.sales;s.gross+=result.sales;s.correct+=r.correct;s.attempts+=r.attempts;s.served++;s.round++;s.history.unshift(result);s.history=s.history.slice(0,50);s.run=null;return result;}
function queueCount(s){return Math.min(8,1+Math.floor(s.gross/600)+(s.served>0&&(accuracy(s)||0)>=80?1:0));}
const API={restore,skillCS:CS,menuOpen,pantry,wordBank,levelFor,initial,accuracy,canBuy,buy,createRun,grade,assignRole,gradeRoles,ROLE_KEYS,ROLE_NAMES,addIngredient,serve,queueCount,question,prepare,RECIPES,STORES,MATH,ENGLISH,PRICE};
if(typeof module!=='undefined'&&module.exports)module.exports=API;
if(typeof document!=='undefined'){
let state=initial(),view=typeof location!=='undefined'&&new URLSearchParams(location.search).get('page')==='grammar'?'study':'kitchen',last=null,showRecipe=false,anim=null,sceneKey='';try{const a=JSON.parse(localStorage.getItem(KEY));if(a&&Array.isArray(a.owned)&&Array.isArray(a.history))state=restore(a);}catch(e){}
if(state.run){state.run.level=state.run.level||levelFor(state);if(state.run.phase==='quiz'){state.run.options=null;state.run.selection=[];}if(state.run.phase==='roles'&&(!Array.isArray(state.run.roleSelection)||state.run.roleSelection.length!==question(state.run).roles.length))initRoleSelection(state.run);}
const app=document.getElementById('app'),stats=document.getElementById('stats'),sceneEl=document.getElementById('scene');
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}};
const cash=n=>Number(n).toLocaleString('ja-JP')+'円';
const people=['👩🏻','👨🏻','🧑🏽','👩🏼','👨🏾','🧒🏻','👵🏻','🧑🏻'];
function stat(){stats.innerHTML='<div class="stat"><span>累計売上</span><strong>'+cash(state.gross)+'</strong><small>'+state.served+'件提供</small></div><div class="stat"><span>お客さま満足度 CS</span><strong>'+(accuracy(state)===null?'—':accuracy(state)+'%')+'</strong><small>'+skillCSLine(state)+'</small></div><div class="stat"><span>お店の資金</span><strong>'+cash(state.cash)+'</strong><small>'+state.owned.length+'店舗 営業中</small></div>';}
function line(){let n=queueCount(state);return '<div class="queue" aria-label="'+n+'人が行列">'+people.slice(0,n).map(p=>'<span class="person">'+p+'</span>').join('')+'<span class="counter">待ち '+n+'人</span></div>'}
function hero(){return '<section class="hero"><div class="label" style="color:#cfe2c9">OPEN · 本日の営業</div><h1>'+STORES[state.store].name+'</h1><p>問題を解いて、おいしいお菓子を作ろう。</p><div class="awning">'+Array(12).fill('<span></span>').join('')+'</div>'+line()+'</section>';}
function order(){
 const menu=Object.entries(RECIPES).filter(([id,r])=>r.store===state.store),available=menu.filter(([id,r])=>menuOpen(state,r)).length;
 const foods=pantry(state);
 return '<section class="panel menu-panel"><div class="section-head"><h2>お客さまの注文</h2><span class="badge">'+available+' / '+menu.length+'品</span></div><div class="modes"><button data-mode="english" class="'+(state.mode==='english'?'active':'')+'">英語 · 語順＋SVOCM</button></div><p class="muted">正解するたびに自動で調理。学校・英検の重要表現で語順とSVOCMを練習。5問で1品、4品で20問。</p><div class="recipe-grid">'+menu.map(([id,r])=>{const open=menuOpen(state,r);return '<button class="recipe '+(open?'':'locked-recipe')+'" data-recipe="'+id+'" '+(open?'':'disabled')+'><div class="art">'+window.KitchenScene.dishIcon(id)+'</div><strong>'+r.name+'</strong><small>'+r.desc+'</small><span class="badge">'+(open?'最大600円':'🔒 '+r.unlock+'件提供で解放')+'</span></button>'}).join('')+'</div><div class="pantry-title">材料コレクション <b>'+foods.length+'種類</b></div><div class="pantry-list">'+foods.map(v=>'<span title="'+v.name+'">'+v.icon+' '+v.name+'</span>').join('')+'</div><p class="muted">営業を続けると新メニュー・材料が増え、問題の選択肢も難しくなるよ。</p></section>';
}
function renderPrompt(){
 const r=state.run;if(!r)return '<div class="order-heading"><h2>'+STORES[state.store].name+'</h2><small>今日もおいしいお菓子を届けよう</small></div>';
 const title=anim?anim.label:r.phase==='ready'?'完成！ お客さまにお届け':r.phase==='roles'?'文の役割を選ぼう：SVOCM':question(r).p;
 return '<div class="quiz-heading"><div class="question" role="heading" aria-level="2">'+title+'</div><div class="quiz-meta"><span>'+skillCSLine(r)+'</span><span>'+(r.mode==='english'?(r.phase==='roles'?'② 意味のまとまりの役割':r.phase==='ingredient'?'語順と役割クリア':r.phase==='ready'?'全工程完了':'① 正しい語句を並べる'):'正しい答えを選ぶ')+'</span></div></div>';
}
function roleMap(q,values,interactive=false,focus=-1){
 return '<div class="role-map" aria-label="文の役割">'+q.a.map((word,i)=>{const val=q.roles[i]==='X'?'X':values?.[i]||'',fixed=q.roles[i]==='X';const content='<span class="role-phrase">'+word+'</span><span class="role-mark">'+(val==='X'?'導入':val||'？')+'</span>';return interactive?'<button class="role-chunk role-'+(val||'blank')+(focus===i?' role-focused':'')+'" data-rolefocus="'+i+'" '+(fixed?'disabled':'')+' aria-label="'+word+' の役割 '+(val?ROLE_NAMES[val]:'未選択')+'">'+content+'</button>':'<span class="role-chunk role-'+(val||'blank')+'">'+content+'</span>';}).join('')+'</div>';
}
function previousReview(r){if(!r.lastReview)return '';const q=r.lastReview;return '<details class="role-help previous-review"><summary>前の英文と役割を見直す</summary>'+roleMap(q,q.roles)+'<p>'+q.why+'</p></details>';}
function roleQuiz(r){
 const q=question(r),focus=r.roleFocus;
 return '<section class="answer-tray role-tray"><div class="answer-label">語順クリア！ ② SVOCM <span>文の役割</span></div>'+roleMap(q,r.roleSelection,true,focus)+(focus>=0?'<div class="role-focus-line">「'+q.a[focus]+'」はどの役割？</div>':'<div class="role-focus-line">すべての役割を選んだね。答え合わせしよう。</div>')+'<div class="role-palette">'+ROLE_KEYS.map(k=>'<button class="role-key role-'+k+'" data-role="'+k+'" '+(focus<0?'disabled':'')+'><b>'+k+'</b><small>'+ROLE_NAMES[k]+'</small></button>').join('')+'</div><div class="row role-controls"><button class="secondary" data-roleclear>役割をやり直す</button><button class="primary" data-rolecheck '+(r.roleSelection.some(v=>v===null)?'disabled':'')+'>役割を答え合わせ</button></div>'+(r.roleFeedback?'<div class="alert bad" role="status">'+r.roleFeedback+'</div>':'')+'<details class="role-help"><summary>SVOCMのヒント</summary><p>S：誰・何が　V：どうする／状態を示す動詞<br>O：動詞の対象　C：SやOの様子・正体<br>M：いつ・どこ・どのように・なぜ（付け足し）</p><p>単語の種類ではなく、文の中の役割で考えよう。</p></details><button class="secondary gc-inline-link" data-nav="study">文法教室で詳しく学ぶ</button>'+previousReview(r)+'</section>';
}
function roleReview(r){
 if(!r||r.mode!=='english'||r.phase!=='ingredient'||!r.roleSelection?.length)return '';
 const q=question(r);return '<div class="role-review"><div class="role-review-title">SVOCM 正解</div>'+roleMap(q,q.roles)+ '<p>'+q.why+'</p></div>';
}
function skillScores(r){return r.mode==='english'&&(r.orderAttempts||r.roleAttempts)?'<div class="skill-results"><strong>'+skillCSLine(r)+'</strong><br>語順 初回 '+(r.orderCorrect||0)+' / '+(r.orderAttempts||0)+' 問　｜　文法 初回 '+(r.roleCorrect||0)+' / '+(r.roleAttempts||0)+' 語句</div>':'';}
function renderRun(){
 const r=state.run,rc=RECIPES[r.rid];
 if(r.phase==='ready')return '<section class="panel result"><h2>'+rc.name+'　完成！</h2><div class="result-stats"><div><small>今回の売上</small><b>'+cash(r.correct*PRICE)+'</b></div><div><small>今回のCS</small><b>'+percent(CS(r).overall)+'</b></div></div>'+skillScores(r)+'<button class="primary" data-serve>お客さんに提供する</button></section>';
 if(r.phase==='roles')return roleQuiz(r);
 if(r.phase!=='quiz')return '<div class="action-ticket" role="status">調理の準備をしています…</div>';
 prepare(r);const q=question(r);let info='<section class="answer-tray"><div class="answer-label">'+(r.mode==='english'?'① 語順を組み立てる':'答えを選ぶ')+' <span>Lv.'+(r.level||1)+'</span></div>';
 if(q.type==='math')info+='<div class="choices '+(r.options.length>4?'many':'')+'">'+r.options.map((x,i)=>'<button class="choice float-choice" style="--n:'+i+'" data-choice="'+i+'"><span class="choice-orb">'+x+'</span></button>').join('')+'</div>';
 else{const words=wordBank(r);info+='<div class="slotbar" aria-label="並べた語句">'+(r.selection.map(i=>'<button class="word" data-remove="'+i+'">'+words[i]+'</button>').join('')||'<span class="muted">ここに語句を並べる（'+q.a.length+'つ）</span>')+'</div><div class="bank">'+r.options.map(i=>'<button class="word float-word '+(r.selection.includes(i)?'used':'')+'" data-word="'+i+'" '+(r.selection.includes(i)||r.selection.length>=q.a.length?'disabled':'')+'>'+words[i]+'</button>').join('')+'</div><div class="row"><button class="secondary" data-clear>やり直し</button><button class="primary" data-check '+(r.selection.length!==q.a.length?'disabled':'')+'>答え合わせ</button></div>';}
 if(r.feedback&&!r.feedback.ok)info+='<div class="alert bad" role="status">もう一度！ '+r.feedback.text+'</div>';
 return info+(r.mode==='english'?previousReview(r):'')+'</section>';
}
function result(){return '<section class="panel result"><div class="label">GOOD JOB</div><div class="art">'+RECIPES[last.rid].icon+'</div><h2>ご注文ありがとうございました！</h2><p class="muted">商品を提供しました。'+(last.cs>=80?'お客さまが喜び、行列も増えたよ！':'次は間違えた問題を生かそう。')+'</p><div class="result-stats"><div>今回の売上<b>'+cash(last.sales)+'</b></div><div>今回のCS<b>'+last.cs+'%</b></div></div><p>初回完答（売上） '+last.correct+' / '+last.attempts+'問</p>'+skillScores(last)+'<button class="primary" data-next>次の注文へ</button><button class="secondary" data-nav="stores" style="width:100%;margin-top:8px">出店状況を見る</button></section>'+hero()}
function stores(){return '<section class="panel"><div class="section-head"><h2>お店を育てよう</h2><span class="badge">'+state.owned.length+' / 3店舗</span></div><p class="muted">条件は累計売上とCS。出店費用は所持資金から支払います。</p>'+STORES.map((v,i)=>{const own=state.owned.includes(i),avail=canBuy(state,i);return '<div class="store"><div class="ico">'+v.ico+'</div><div><b>'+v.name+'</b> '+(own?'<span class="badge">営業中</span>':'<span class="lock">未出店</span>')+'<small>'+v.desc+'</small>'+(!own?'<small>売上 '+cash(v.need)+'以上／CS '+v.cs+'%以上<br>出店費 '+cash(v.cost)+'</small><div class="bar"><div style="width:'+Math.min(100,state.gross/v.need*100)+'%"></div></div><button class="primary" data-buy="'+i+'" '+(!avail||state.run?'disabled':'')+'>'+(avail?'出店する':'条件達成で出店')+'</button>':'<button class="secondary" data-switch="'+i+'" '+(state.run?'disabled':'')+'>'+(state.store===i?'営業中の店舗':'この店で営業する')+'</button>')+'</div></div>'}).join('')+'</section>'}
function report(){const day=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());const today=state.history.filter(h=>h.date===day);return '<section class="panel"><h2>売上・学習記録</h2><p class="muted">今日 '+today.reduce((a,h)=>a+h.attempts,0)+' / 20問（提供した注文）・初回完答 '+today.reduce((a,h)=>a+h.correct,0)+'問。</p><p class="muted">累計 '+state.served+'注文／初回完答 '+state.correct+'問・'+state.attempts+'問中。売上は今まで通り、両方初回正解で120円。CSは語順の初回正答率（文単位）と文法の初回正答率（語句単位）を50%ずつ評価。訂正しても初回点は変わりません。</p><p class="muted">総合CS '+percent(CS(state).overall)+' ／ '+skillCSLine(state)+'</p>'+(state.csHistoryIncomplete?'<p class="muted">旧記録のうち採点内訳が残っている注文からCSを集計しています。過去の売上と店舗はそのままです。</p>':'')+''+(!state.history.length?'<div class="alert">まだ注文がありません。厨房で一品作ってみよう！</div>':state.history.map(h=>'<div class="history-row"><div class="art">'+RECIPES[h.rid].icon+'</div><div><b>'+RECIPES[h.rid].name+'</b><small>'+(h.mode==='math'?'数学':'英語')+' · '+h.correct+'/'+h.attempts+'問完答 · CS '+(h.mode==='english'&&h.orderAttempts&&h.roleAttempts?accuracy(h):h.cs)+'%</small>'+ (h.mode==='english'&&h.roleAttempts?'<small>'+skillCSLine(h)+'（語順 '+h.orderCorrect+'/'+h.orderAttempts+'問・文法 '+h.roleCorrect+'/'+h.roleAttempts+'語句）</small>':'')+'</div><div class="right">'+cash(h.sales)+'</div></div>').join(''))+'</section><section class="panel"><h3>記録について</h3><p class="muted">この端末のブラウザに保存しています。Study Labの公式学習記録とは別です。</p></section>'}
// The animated illustration and interactive HUD share one game viewport.
// Refresh only the HUD when the player taps a word or retries a question.
function renderScene(){
 if(view!=='kitchen'){sceneEl.classList.remove('visible');sceneEl.innerHTML='';sceneKey='';return;}
 sceneEl.classList.add('visible');sceneEl.classList.toggle('playing',!!state.run);sceneEl.classList.toggle('animating',!!anim);
 if(!sceneEl.querySelector('.scene-art')){sceneEl.innerHTML='<div class="scene-art"></div><div class="scene-prompt"></div><div class="scene-hud" aria-label="キッチン操作"></div>';sceneKey='';}
 const art=sceneEl.querySelector('.scene-art'),hud=sceneEl.querySelector('.scene-hud'),prompt=sceneEl.querySelector('.scene-prompt');prompt.innerHTML=renderPrompt();
 const k=[state.store,state.served,state.gross,state.run?.rid,state.run?.stage,state.run?.phase,anim?.type,last?.rid].join('|');
 if(k!==sceneKey){art.innerHTML=state.run?window.CinematicKitchen.render(state,RECIPES,STORES,queueCount(state),anim):window.KitchenScene.scene(state,RECIPES,STORES,queueCount(state),anim,last);sceneKey=k;}
 // Keep the controls INSIDE the scene. Hide them only while the action plays.
 hud.innerHTML=anim?roleReview(state.run)+'<div class="action-ticket" role="status"><span class="action-icon">'+(anim.icon||'🍰')+'</span><strong>'+anim.label+'</strong><div class="cooking-action"><span>調理アクション中</span></div></div>':last?result():state.run?renderRun():order();
 hud.dataset.phase=anim?'animation':state.run?.phase||(last?'result':'order');sceneEl.dataset.action=anim?.type||'idle';
}

function gradeAndUnlock(value){if(!grade(state,value)){render();return;}if(state.run.phase==='roles'){render();return;}autoCook();}
function autoCook(){
 const r=state.run;if(!r||r.phase!=='ingredient'||anim)return;
 const st=RECIPES[r.rid].steps[r.stage],key=st[0];
 const type=['cool'].includes(key)?'cool':['oven','steam','pan'].includes(key)?'bake':['berry','cocoa','blueberry','fruit','mint','gold','ganache','ice','custard'].includes(key)?'decor':['flour','whisk','sugar','cream','milk','matcha','almond','color','walnut','eggs','eggwhite','water'].includes(key)?'mix':'drop';
 anim={type,icon:st[1],label:'正解！ '+st[3]+'…'};render();if(sceneEl.getBoundingClientRect().top<-5)sceneEl.scrollIntoView({block:'start',behavior:'instant'});
 setTimeout(()=>{addIngredient(state,key);anim=null;render();},['bake','cool'].includes(type)?3200:type==='mix'?2600:2200);
}
function animateServe(){const r=state.run;if(!r||r.phase!=='ready')return;anim={type:'serve',sales:r.correct*PRICE,label:'できたお菓子をお客さんに渡しています…'};render();if(sceneEl.getBoundingClientRect().top<-5)sceneEl.scrollIntoView({block:'start',behavior:'instant'});setTimeout(()=>{last=serve(state);anim=null;render();},2550);}
function render(){stat();renderScene();window.StudyReputation.render(state);document.querySelectorAll('.nav button').forEach(b=>{b.disabled=!!anim;b.classList.toggle('active',b.dataset.nav===view);b.setAttribute('aria-current',b.dataset.nav===view?'page':'false')});app.innerHTML=view==='stores'?stores():view==='report'?report():view==='study'?window.GrammarClassroom.render():'';save();}
document.body.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||anim)return;const d=b.dataset;let r=state.run; if(d.studyAction&&view==='study'){window.GrammarClassroom.act(d.studyAction,d.studyValue);render();if(d.studyAction==='tab')document.getElementById('grammar-classroom')?.scrollIntoView?.({block:'start'});return;}if(d.nav){view=d.nav;render();if(view==='kitchen'&&state.run?.phase==='ingredient')autoCook();return}if(d.mode){state.mode='english';render();return}if(d.recipe){last=null;createRun(state,d.recipe);showRecipe=false;render();sceneEl.scrollIntoView({block:'start',behavior:'instant'});return;}else if('choice'in d&&r){gradeAndUnlock(r.options[+d.choice]);return;}else if('word'in d&&r){let i=+d.word;if(!r.selection.includes(i)&&r.selection.length<question(r).a.length)r.selection.push(i);}else if('remove'in d&&r){r.selection=r.selection.filter(i=>i!==+d.remove);}else if('clear'in d&&r){r.selection=[];}else if('check'in d&&r){gradeAndUnlock(r.selection);return;}else if('rolefocus'in d&&r&&r.phase==='roles'){const i=+d.rolefocus;if(question(r).roles[i]!=='X')r.roleFocus=i;}else if('role'in d&&r&&r.phase==='roles'){assignRole(r,d.role);}else if('roleclear'in d&&r&&r.phase==='roles'){const q=question(r);r.roleSelection=q.roles.map(k=>k==='X'?'X':null);r.roleFocus=r.roleSelection.findIndex(v=>v===null);r.roleFeedback=null;}else if('rolecheck'in d&&r&&r.phase==='roles'){if(gradeRoles(state,r.roleSelection)){autoCook();return;}}else if('serve'in d){animateServe();return;}else if('next'in d){last=null;}else if('buy'in d){if(buy(state,+d.buy)){view='kitchen';last=null;}}else if('switch'in d){let i=+d.switch;if(state.owned.includes(i)&&!state.run){state.store=i;view='kitchen';last=null;}}render();});
document.body.addEventListener('toggle',e=>{if(e.target.matches?.('details.recipe-note'))showRecipe=e.target.open;},true);
render();if(view==='kitchen'&&state.run?.phase==='ingredient')autoCook();
}
