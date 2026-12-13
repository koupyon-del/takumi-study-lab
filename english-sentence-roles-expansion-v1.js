/* Study Lab: sentence-roles expansion. Same schema as the existing lesson.
   This file contains data only. It does not touch DOM, storage, or account data. */
(function (root) {
  'use strict';

  const groups = [
    ['jp-svm', '日本語①｜誰が・どうする・いつ', '日本語を英語の語順に。 S（主語）、V（動詞）、M（修飾語）を見分ける。', true, 'ja', [
      ['妹は毎朝走ります。', [['妹は','S'],['走ります','V'],['毎朝','M']], '「妹は」が文の中心。「どうする？」をすぐ後ろへ。', '「毎朝」は走る時・頻度。なくても「妹は走ります」は成り立ちます。'],
      ['鳥は夜に眠ります。', [['鳥は','S'],['眠ります','V'],['夜に','M']], '「夜に」は誰のことでも、何をするかでもありません。', '話題は鳥、動作は眠ること。夜は眠る時を示す M（修飾語）です。'],
      ['赤ちゃんはよく笑います。', [['赤ちゃんは','S'],['笑います','V'],['よく','M']], '「よく」を外しても、誰が何をするかは言えます。', '「よく」はここでは笑う頻度。動作の対象ではありません。'],
      ['母は昨日ほほえみました。', [['母は','S'],['ほほえみました','V'],['昨日','M']], '「誰が」「どうした」だけで出来事が伝わるか試そう。', '母がほほえんだので、母が S（主語）、ほほえんだが V（動詞）。昨日はその時を付け加えます。'],
      ['子どもたちは公園で遊びます。', [['子どもたちは','S'],['遊びます','V'],['公園で','M']], '「どこで？」に答える語句を探そう。', '公園は遊ぶ場所です。遊んだ相手・物ではないので M（修飾語）にします。']
    ]],
    ['jp-svom', '日本語②｜「何を」と「いつ・どこで」', 'O（目的語）を探し、時や場所を表す M（修飾語）と分ける。', true, 'ja', [
      ['太郎は昨夜映画を見ました。', [['太郎は','S'],['見ました','V'],['映画を','O'],['昨夜','M']], '「何を見た？」と「いつ見た？」の答えを分けよう。', '見た対象は映画。昨夜は映画の種類ではなく、見た時です。'],
      ['姉は今朝、その花を撮影しました。', [['姉は','S'],['撮影しました','V'],['その花を','O'],['今朝','M']], '「何を撮影したか」を先に。「いつ」は後ろです。', '撮影したのは姉、撮影された対象は花です。今朝は撮影した時で M（修飾語）。'],
      ['美咲は家で手紙を書きます。', [['美咲は','S'],['書きます','V'],['手紙を','O'],['家で','M']], '書いた場所と、書いた物を取り違えないように。', '「手紙を」が書いた物。「家で」を外しても、誰が何を書いたかは言えます。'],
      ['私は昨日、鍵を見つけました。', [['私は','S'],['見つけました','V'],['鍵を','O'],['昨日','M']], '「何が見つかった？」を答える語句に注目。', 'この文は「私」が何をしたかを述べるので、S（主語）は私、見つけた鍵は O（目的語）。'],
      ['ゆいは台所でお菓子を作りました。', [['ゆいは','S'],['作りました','V'],['お菓子を','O'],['台所で','M']], '作った物を先に、作った場所を後ろへ。', 'お菓子は作った物。台所は作った場所で、お菓子と同じ役割にはなりません。']
    ]],
    ['jp-svcm', '日本語③｜誰かの名前・正体・状態', 'です／なりましたの後ろに置く C（補語）を練習。', true, 'ja', [
      ['彼は医者です。', [['彼は','S'],['です','V'],['医者','C']], '「彼＝医者」と言えます。何かをした対象ですか。', '医者は「彼はどんな人か」の説明なので C（補語）。英語では He is a doctor. です。'],
      ['海は今朝、静かでした。', [['海は','S'],['でした','V'],['静か','C'],['今朝','M']], '「静か」は海そのものの状態。「今朝」は時です。', '英語では 「The sea was calm this morning.」。calm は S（主語）の状態を説明し、this morning は時を示します。'],
      ['その犬は元気です。', [['その犬は','S'],['です','V'],['元気','C']], '「何を元気にした」ではなく、「犬がどんな状態か」です。', '「元気」は犬の様子です。英語の The dog is lively. でも lively は C（補語）。'],
      ['弟は昨日、眠くなりました。', [['弟は','S'],['なりました','V'],['眠く','C'],['昨日','M']], '変化したのは誰で、どんな状態になりましたか。', '弟の状態が sleepy に変化。My brother got sleepy yesterday. では sleepy が C（補語）。'],
      ['空は暗くなりました。', [['空は','S'],['なりました','V'],['暗く','C']], '「暗く」は変化の結果で、変化のしかたではありません。', '英語は The sky got dark.。dark が説明するのは動作の方法ではなく、空の状態です。']
    ]],
    ['en-svm', '英語①｜S（主語）と V（動詞）', '短い英文で「誰・何が」「どうする」を素早く拾う。', false, 'en', [
      ['アヤは毎朝歌います。', [['Aya','S'],['sings','V'],['every morning','M']], '人の名前のすぐ後ろに、何をするか置きます。', 'singsだけで「歌う」と言えます。every morning はいつ・どのくらいよくかを補います。'],
      ['電車は6時に出発します。', [['The train','S'],['leaves','V'],['at six','M']], 'leaves はここでは「出発する」。何時かは後ろに。', '時刻を示す at six は、出発する対象ではないので M（修飾語）です。'],
      ['赤ちゃんは笑いました。', [['The baby','S'],['laughed','V']], '誰が笑ったかを先に、過去の動作をその次に。', '「赤ちゃんが笑った」だけで文が成り立ちます。O（目的語）を足す必要はありません。'],
      ['ケンはすぐに答えました。', [['Ken','S'],['answered','V'],['quickly','M']], 'quickly は「どのように答えたか」を付け足す語です。', '何に答えたかを書かなくても文は成り立ちます。quickly は答えた速さを説明します。'],
      ['生徒たちは今、外で待っています。', [['The students','S'],['are waiting','V'],['outside','M'],['now','M']], '「今している」は are waiting。問題の指定で時は最後に。', 'are waiting が一つの V（動詞）のまとまり。outside は場所、now は時です。']
    ]],
    ['en-svom', '英語②｜目的語と時・場所・方法', '同じ語を全部使い、O（目的語）と追加情報を分ける。', false, 'en', [
      ['私たちは昨日その写真を見ました。', [['We','S'],['saw','V'],['the photo','O'],['yesterday','M']], '何を見たか→いつ見たか、の順で。', 'saw の対象は the photo。yesterday を外しても「何を見たか」は残ります。'],
      ['タクは家で夕食を作ります。', [['Taku','S'],['makes','V'],['dinner','O'],['at home','M']], 'at home は作った場所です。作った物は別にあります。', 'dinner は作る対象。at home は場所を付け足す前置詞句です。'],
      ['リナはその答えを慎重に選びました。', [['Rina','S'],['chose','V'],['the answer','O'],['carefully','M']], 'carefully は答えの種類ではなく、選び方を表します。', 'the answer が選ばれたもの。carefully を外すと「どのように」だけが分からなくなります。'],
      ['私は先週、新しい筆箱を買いました。', [['I','S'],['bought','V'],['a new pencil case','O'],['last week','M']], 'a new pencil case は物の名前全体を表すので、分けません。', 'a new pencil case 全体が O（目的語）。last week は買った時です。'],
      ['ミオは教室で英語を勉強します。', [['Mio','S'],['studies','V'],['English','O'],['in the classroom','M']], '「何を勉強する？」対「どこで勉強する？」。', 'English は学ぶ内容。in the classroom は場所で、動作の対象ではありません。']
    ]],
    ['en-svc', '英語③｜「＝」と状態を言う文', '名詞・形容詞が S（主語）を説明するときの C（補語）を練習。', false, 'en', [
      ['ケンの父は料理人です。', [['Ken’s father','S'],['is','V'],['a cook','C']], '「ケンの父＝料理人」の関係です。', 'a cook は Ken’s father がどんな人かを説明します。料理をする対象ではありません。'],
      ['空は夕方に赤くなりました。', [['The sky','S'],['turned','V'],['red','C'],['in the evening','M']], '空がどういう状態になったかを表す語はどれ？', 'red は変化した空の色です。in the evening はいつ変化したかを示します。'],
      ['そのスープはおいしそうなにおいがします。', [['The soup','S'],['smells','V'],['good','C']], '誰かがスープを嗅ぐ場面ではなく、スープのにおいを説明します。', 'good は「スープはどんな様子か」の部分で C（補語）。good を動作の対象とは考えません。'],
      ['その子どもたちは静かなままでした。', [['The children','S'],['stayed','V'],['quiet','C']], 'quiet は子どもたち自身の状態です。', 'この stayed は「ある状態のままでいた」。quiet はその状態を説明します。'],
      ['あなたのお姉さんは練習のあと疲れているようでした。', [['Your sister','S'],['looked','V'],['tired','C'],['after practice','M']], 'looked はここでは「見た」ではなく「〜のように見えた」。', 'tired はお姉さんの状態で C（補語）。after practice はそう見えた時を補う M（修飾語）です。']
    ]],
    ['en-svoo', '英語④｜相手と物、二つの O（目的語）', '「誰に」を先に、「何を」を次に置くパターンに絞る。', false, 'en', [
      ['ミアはレオにクッキーを1枚あげました。', [['Mia','S'],['gave','V'],['Leo','O','相手'],['a cookie','O','物']], '人を先に、渡した物を後ろへ。', 'Leo は受け取る相手、a cookie は渡した物。この形では両方が O（目的語）。'],
      ['私は弟にその写真を見せました。', [['I','S'],['showed','V'],['my brother','O','相手'],['the photo','O','物']], '見せたのは何で、見てもらったのは誰ですか。', 'my brother が相手、the photo が見せた物。弟が写真になるわけではありません。'],
      ['彼女は私にメッセージを送りました。', [['She','S'],['sent','V'],['me','O','相手'],['a message','O','物']], '「私に」の me のあとに、送った内容を置く。', 'me は受け取った相手。a message は送ったものです。どちらも動作に関わる O（目的語）。'],
      ['先生は生徒たちに質問を一つしました。', [['The teacher','S'],['asked','V'],['the students','O','相手'],['a question','O','物']], '質問した相手は生徒たちです。質問の内容は後ろへ。', 'the students は問いかけられた相手、a question は尋ねたこと。形は同じ O（目的語）でも意味が違います。'],
      ['父は私に新しいかばんを買ってくれました。', [['My father','S'],['bought','V'],['me','O','相手'],['a new bag','O','物']], '「誰のために」と「何を買ったか」の順。', 'me は買ってもらった人。a new bag は買った物で、me を説明する C（補語）ではありません。']
    ]],
    ['en-svoc', '英語⑤｜O（目的語）が何・どんな状態か', '二つ目の役割は O（目的語）でなく C（補語）。理由も確認する。', false, 'en', [
      ['その歌を聞いて私は元気になりました。', [['The song','S'],['made','V'],['me','O'],['cheerful','C']], '元気になったのは歌ではありません。', 'me が cheerful になった、という意味。cheerful は O（目的語）の状態を説明します。'],
      ['窓を開けたままにしました。', [['We','S'],['left','V'],['the window','O'],['open','C']], '開いたままだったのは窓です。', 'open はここでは「開いている」という形容詞で、the window の状態を説明する C（補語）。'],
      ['私たちはドアを緑色に塗りました。', [['We','S'],['painted','V'],['the door','O'],['green','C']], '緑色は塗り方でなく、塗った結果を示します。', 'the door が green になったと説明できます。green は時や方法ではなく、塗られた物の状態。'],
      ['クラスはユイを代表に選びました。', [['The class','S'],['chose','V'],['Yui','O'],['class representative','C']], '誰がクラス代表になったか考えよう。', 'Yui と class representative が同じ人物を指すので、後ろは C（補語）。'],
      ['みんなはその犬をマックスと呼びます。', [['Everyone','S'],['calls','V'],['the dog','O'],['Max','C']], 'the dog と Max は同じ犬を指します。', 'Max は犬の呼び名。「犬に何かを呼びかける」目的語が二つの文ではありません。']
    ]],
    ['en-verb-group', '英語⑥｜ひとまとまりの V（動詞）', '助動詞・進行形・否定形を「動詞が多い＝誤り」と決めつけない。', false, 'en', [
      ['ミオはピアノを弾けます。', [['Mio','S'],['can play','V'],['the piano','O']], '「弾ける」は can play とまとめます。', 'can の直後は原形 play。can play を一つの V（動詞）のまとまりとして扱います。'],
      ['私は今、手紙を書いています。', [['I','S'],['am writing','V'],['a letter','O'],['now','M']], '「今書いている」は am writing のまとまりです。', 'am と writing が進行形を作ります。a letter は書いている物、now は時です。'],
      ['私たちは明日、その博物館を訪れる予定です。', [['We','S'],['will visit','V'],['the museum','O'],['tomorrow','M']], 'will が未来、visit が動作。二つをひとまとめに。', 'will visit が V（動詞）。will の後ろに visit の原形を置きます。'],
      ['私は昨日テレビを見ませんでした。', [['I','S'],['did not watch','V'],['TV','O'],['yesterday','M']], '過去と否定は did not が示すので、watch は原形です。', 'did not watch が動詞部分。did が過去を示すので watched にしません。'],
      ['ジョーはその箱を動かすべきです。', [['Joe','S'],['should move','V'],['the box','O']], 'should と原形 move をあわせて「動かすべき」。', 'should move は一つの V（動詞）のまとまり。the box は動かす対象です。']
    ]],
    ['fix-subject-new', '誤文修正①｜S（主語）を補う', '誰の話かで選びます。命令文は別の形として区別。', false, 'fix', [
      ['「私は朝食後に歯をみがきます」：Brush my teeth after breakfast.', [['I','S'],['brush','V'],['my teeth','O'],['after breakfast','M']], '指示ではなく、自分の習慣を言う文です。', '「私は」に当たる I を置きます。My は持ち主を示す語で、一語のままでは S（主語）になりません。',['My','Me']],
      ['「その鍵はかばんの中にあります」：Is in the bag.', [['The key','S'],['is','V'],['in the bag','M']], 'かばんの中にある物を文の最初に示す。', 'この練習では in the bag を場所の M（修飾語）とします。The key が存在している物を示す S（主語）。',['The bag','Key’s']],
      ['「彼は放課後サッカーをします」：Plays soccer after school.', [['He','S'],['plays','V'],['soccer','O'],['after school','M']], '「彼は」を選ぶ。him は「彼を／彼に」。', '動作をする人は He。主語が He なので動詞は plays。',['Him','His']],
      ['「その子たちは明日泳ぎます」：Will swim tomorrow.', [['The children','S'],['will swim','V'],['tomorrow','M']], '泳ぐ人は「その子たち」。複数です。', 'The children を足します。child は一人、children は複数。will swim は一緒に V（動詞）。',['The child','The pool']],
      ['「彼女は毎朝その犬を散歩させます」：Walks the dog every morning.', [['She','S'],['walks','V'],['the dog','O'],['every morning','M']], '散歩させる人が S（主語）。散歩させる対象は犬です。', '誰が犬を散歩させるかを置きます。She は主語の形で、Her はこの文では主語になりません。',['Her','The dogs']]
    ]],
    ['fix-verb-new', '誤文修正②｜V（動詞）を補う', '状態を話す文か、行動を話す文か。意味から足りない動詞を特定。', false, 'fix', [
      ['「ミオは忙しいです」：Mio busy.', [['Mio','S'],['is','V'],['busy','C']], 'busy は「忙しい」という状態。文をつなぐ動詞は？', 'Mio と busy を is で結びます。does は一般動詞の動作をたずねたり否定したりするときなどに用います。',['does','are']],
      ['「私は毎朝牛乳を飲みます」：I milk every morning.', [['I','S'],['drink','V'],['milk','O'],['every morning','M']], 'この文の milk は飲み物。何をするかはまだ書いていません。', 'drink が「飲む」。milk は動詞にもなり得ますが、その場合は乳をしぼる意味で、今回の日本語とは異なります。',['eat','drinks']],
      ['「その部屋は昨日、暖かかった」：The room warm yesterday.', [['The room','S'],['was','V'],['warm','C'],['yesterday','M']], '一つの部屋について、昨日の状態を述べます。', '過去で S（主語）が単数なので was。warm は部屋の状態です。',['is','were']],
      ['「その本はおもしろいです」：The book interesting.', [['The book','S'],['is','V'],['interesting','C']], 'interesting はここでは本の特徴。be動詞を補う。', '本は一冊なので is。am は I、are は複数などに合わせます。',['are','am']],
      ['「ケンは毎週土曜に卓球をします」：Ken table tennis every Saturday.', [['Ken','S'],['plays','V'],['table tennis','O'],['every Saturday','M']], '運動する動作と、時制・主語に合う形を選ぼう。', 'play table tennis。主語が Ken で、現在の習慣なので plays を選びます。',['play','played']]
    ]],
    ['fix-two-verbs', '誤文修正③｜動詞の形を組み直す', '「今・ふだん・昨日」や may / can / will に合わせて直す。', false, 'fix', [
      ['「私たちは今、映画を見ています」：We are watch a movie now.', [['We','S'],['are watching','V'],['a movie','O'],['now','M']], '今している動作なので、be動詞と〜ing。', 'We are watching が進行中の動作を表します。are watch と原形は続けません。',['are watch','watched']],
      ['「私たちはふだん日曜に映画を見ます」：We are watch a movie on Sundays.', [['We','S'],['watch','V'],['a movie','O'],['on Sundays','M']], '一時的に今していることではなく、ふだんの習慣。', '習慣なら We watch... が基本。on Sundays がその頻度を示します。',['are watch','are watched']],
      ['「彼女は速く走れます」：She can runs fast.', [['She','S'],['can run','V'],['fast','M']], '普通の現在形なら runs。can 後の動詞は何形？', 'can の後ろでは動詞は原形 run。fast は走り方（速さ）で M（修飾語）。',['can runs','can running']],
      ['「彼らは明日ここに来る予定です」：They will comes here tomorrow.', [['They','S'],['will come','V'],['here','M'],['tomorrow','M']], 'will のうしろは原形。場所を先、時を最後。', 'will come が動詞のまとまり。here は場所、tomorrow は時です。',['will comes','will coming']],
      ['「彼女は昨日英語を勉強しませんでした」：She did not studied English yesterday.', [['She','S'],['did not study','V'],['English','O'],['yesterday','M']], 'did が過去を表すので、study 自体は原形。', 'did not study とします。過去を表す did と studied の両方で過去を示す形にはしません。',['did not studied','does not study']]
    ]],
    ['contrast-roles', '応用①｜似た文で O（目的語）・C（補語）・M（修飾語）', '同じ動詞でも、後ろの語の働きが変わる場合を見比べる。', false, 'en', [
      ['その牛乳はすっぱくなりました。', [['The milk','S'],['turned','V'],['sour','C']], '「何を回した」ではなく、牛乳の変化です。', 'sour は牛乳の状態を述べるので C（補語）。turn はここでは「変化する」の意味。'],
      ['その男の子はゆっくりハンドルを回しました。', [['The boy','S'],['turned','V'],['the handle','O'],['slowly','M']], '「何を回した」と「どんなふうに回した」を分ける。', 'the handle は回した対象で O（目的語）。slowly は方法・速さを表す M（修飾語）。'],
      ['レオは早く起きました。', [['Leo','S'],['got up','V'],['early','M']], 'early はレオ自身の状態ではなく、起きた時です。', 'got up で「起きた」。early は早い時刻に行ったことを補う M（修飾語）です。'],
      ['レオは放課後に眠くなりました。', [['Leo','S'],['got','V'],['sleepy','C'],['after school','M']], 'sleepy は「レオがどんな状態になったか」。', 'got sleepy は状態の変化。sleepy がレオの状態を表す C（補語）、after school が時の M（修飾語）。'],
      ['その子はその答えを簡単だと思いました。', [['The child','S'],['found','V'],['the answer','O'],['easy','C']], 'easy が説明するのは子どもか、答えか。', 'easy は the answer を説明します。found はここでは「〜だと分かった／思った」の意味。']
    ]],
    ['mix-finish', '応用②｜仕上げの混合チェック', '語順、役割、動詞の形を別の例で確かめる。', false, 'mix', [
      ['私は日曜にともだちにその本を貸しました。', [['私は','S'],['貸しました','V'],['ともだちに','O','相手'],['その本を','O','物'],['日曜に','M']], '「誰に」「何を」「いつ」の順。', 'ともだちは借りた人、貸した物は本。日曜は貸した時です。',[],'ja'],
      ['その話で生徒たちは興味を持ちました。', [['The story','S'],['made','V'],['the students','O'],['curious','C']], '興味を持ったのは、話か生徒たちか。', 'curious は興味を持った状態で、生徒たちを説明する C（補語）。',[],'en'],
      ['ナナは公園で写真を撮りました。', [['Nana','S'],['took','V'],['some photos','O'],['in the park','M']], '取ったものと場所を混ぜない。', 'took some photos は「写真を撮った」。in the park は場所です。',[],'en'],
      ['「彼は今その箱を開けています」：He is open the box now.', [['He','S'],['is opening','V'],['the box','O'],['now','M']], '「開けている」は進行形。箱の状態を説明する文は The box is open. のように別です。', '動作中なので is opening。is open は「開いている」という状態の説明に使えますが、ここでは「彼が箱を開ける動作」です。',['is open','opened'],'fix'],
      ['「その花はいい香りがします」：The flowers nice.', [['The flowers','S'],['smell','V'],['nice','C']], '「香りがする」という指定があります。花は複数です。', 'smell はここでは「～のにおいがする」。nice が花のにおいを説明する C（補語）。複数なので smells ではありません。',['smells','do'],'fix']
    ]]
  ];

  const permutations = {
    2: [[1,0]],
    3: [[2,0,1],[1,2,0],[2,1,0],[0,2,1]],
    4: [[2,0,3,1],[3,1,0,2],[1,3,2,0],[2,3,1,0],[3,2,0,1]],
    5: [[3,1,4,0,2],[2,4,1,3,0],[4,2,0,1,3],[1,3,0,4,2],[2,0,4,3,1]],
    6: [[4,0,3,1,5,2],[5,2,1,4,0,3],[3,5,0,2,4,1],[2,4,5,0,3,1],[1,3,5,2,0,4]]
  };
  const output = groups.map(([stageId,title,note,guided,mode,questions],seq) => ({
    id: stageId,
    title,
    note,
    guided,
    items: questions.map(([prompt,solution,hint,why,distractors=[],itemMode=mode],n) => {
      const answer = solution.map((_,i) => i);
      const parts = [...solution, ...distractors.map(text => [text,null])].map(([text,key,roleNote],index) => ({
        index,text,key,...(roleNote ? {roleNote} : {})
      }));
      const choices = permutations[parts.length];
      return {id: 'exp-'+stageId+'-'+(n+1),mode:itemMode,prompt,hint,why,parts,answer,scramble:choices[(n+seq)%choices.length]};
    })
  }));
  root.TakumiSentenceRoleExpansion=output;
})(window);

