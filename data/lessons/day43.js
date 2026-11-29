const day43Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="utensils" class="w-3.5 h-3.5"></i>
            <span>Day 43 Scene Mastery (Week 7 • Day 1)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 43: カフェ・レストラン・グルメ攻略 ＆ 重要表現（免得 / 恨不得 / 宁可…也不…）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Week 7 Real-Life Scenes & Native Nuances:</strong>
              <span class="ml-1 text-neutral-300">
                辛さや氷の細かなカスタム注文、ネイティブ顔負けの食レポ、中華圏ならではの熱いお会計の押し問答まで、食事シーンのリアル会話と重要表現をマスターします。
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Main Content -->
      <main class="max-w-4xl mx-auto px-4 py-10 space-y-12">

        <!-- Speed Controller -->
        <div class="bg-white border border-neutral-200/80 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
          <div class="flex items-center space-x-2 text-neutral-800">
            <i data-lucide="volume-2" class="w-5 h-5 shrink-0 text-rose-600"></i>
            <span class="text-sm font-semibold">発音スピード調整（Audio Speed Controller）:</span>
          </div>
          <div class="flex items-center space-x-2">
            <button onclick="setSpeed(0.75)" id="speed-075" class="px-3.5 py-1.5 text-xs rounded-lg border border-neutral-900 bg-neutral-900 text-white font-medium transition cursor-pointer">0.75x (Slow)</button>
            <button onclick="setSpeed(1.0)" id="speed-100" class="px-3.5 py-1.5 text-xs rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-900 font-medium transition cursor-pointer">1.0x (Normal)</button>
          </div>
        </div>

        <!-- Section 1: Scene-Specific Phrases -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="zap" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：カフェ・レストラン・グルメ編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            入店時の注文カスタムから、料理を味わうときのリアクション、食後のお会計・持ち帰りまで、現地でそのまま口から出したい6フレーズです。タップして音で覚えましょう！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('麻烦帮我做成微辣，奶茶要少冰三分糖。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Customizing Spice, Ice & Sugar</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">麻烦帮我做成微辣，奶茶要少冰三分糖。</p>
              <p class="text-xs text-rose-600 font-medium">Máfan bāng wǒ zuò chéng wēilà, nǎichá yào shǎobīng sānfēntáng.</p>
              <p class="text-xs text-neutral-600">「ピリ辛（微辣）で作ってください。ミルクティーは氷少なめ・甘さ30%（三分糖）でお願いします。」中華圏のカフェ・飲食店では必須のカスタム表現です。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('请问你们这儿有什么招牌菜？给推荐几个吧！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Asking for Signature Dishes</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">请问你们这儿有什么招牌菜？给推荐几个吧！</p>
              <p class="text-xs text-rose-600 font-medium">Qǐngwèn nǐmen zhèr yǒu shénme zhāopáicài? Gěi tuījiàn jǐ ge ba!</p>
              <p class="text-xs text-neutral-600">「すみません、こちらのお店の看板メニューは何ですか？いくつかおすすめを教えてください！」初めてのお店で外さないための鉄板フレーズです。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('这也太香了吧！入口即化，味道绝了！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Foodie Reaction: Melts in the Mouth!</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">这也太香了吧！入口即化，味道绝了！</p>
              <p class="text-xs text-rose-600 font-medium">Zhè yě tài xiāng le ba! Rùkǒu jíhuà, wèidào jué le!</p>
              <p class="text-xs text-neutral-600">「これめちゃくちゃいい香り！口に入れた瞬間とろけるし、味が最高すぎる！」美味しい料理を食べたときのネイティブらしい食レポ表現です。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('别客气，多吃点！服务员，麻烦再加一份米饭。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Sharing & Ordering Extras</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">别客气，多吃点！服务员，麻烦再加一份米饭。</p>
              <p class="text-xs text-rose-600 font-medium">Bié kèqi, duō chī diǎn! Fúwùyuán, máfan zài jiā yí fèn mǐfàn.</p>
              <p class="text-xs text-neutral-600">「遠慮しないでたくさん食べてね！店員さん、すみませんがご飯をもう1人前追加してください。」大皿をシェアする食事の場で大活躍します。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('今天这顿算我的，千万别跟我抢，下次你再请！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">It's on me! (Polite Bill Battle)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">今天这顿算我的，千万别跟我抢，下次你再请！</p>
              <p class="text-xs text-rose-600 font-medium">Jīntiān zhè dùn suàn wǒ de, qiānwàn bié gēn wǒ qiǎng, xià cì nǐ zài qǐng!</p>
              <p class="text-xs text-neutral-600">「今日の食事は私の奢りだから、絶対に私と取り合わないでね、次回また奢って！」中華圏の友人同士で必ず起こる「お会計の譲り合い」の決めゼリフです。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('服务员，麻烦帮我们把这几个菜打包带走。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Packing Leftovers to Go</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">服务员，麻烦帮我们把这几个菜打包带走。</p>
              <p class="text-xs text-rose-600 font-medium">Fúwùyuán, máfan bāng wǒmen bǎ zhè jǐ ge cài dǎbāo dàizǒu.</p>
              <p class="text-xs text-neutral-600">「店員さん、すみませんがこの料理をいくつか持ち帰り用に包んでください。」中国では食べきれなかった料理を <code class="bg-neutral-100 px-1 rounded">打包 (dǎbāo)</code> して持ち帰るのが一般的です。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：日常会話で差がつく重要表現（「免得 / 恨不得 / 宁可…也不…」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 望ましくない事態を未然に防ぐ「免得 (miǎnde / 〜しないように・さもないと)」</h4>
              <p class="text-neutral-600">
                前半に予防的な行動を述べ、後半に <code class="bg-neutral-100 px-1 rounded">免得</code> を置いて「〜という困った事態になるのを避けるために」と理由・目的を示す超頻出の接続詞です。<br>
                ・<code class="bg-neutral-100 px-1 rounded">我们早点出发去餐厅排队吧，免得到时候等太久。</code>（早めに出発してレストランに並ぼうよ、その時になって長く待ちすぎないように）<br>
                ・<code class="bg-neutral-100 px-1 rounded">先把忌口告诉服务员，免得上错了菜。</code>（先に苦手な食材を店員さんに伝えておこう、間違った料理が運ばれてこないように）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 切実な衝動を表す「恨不得 (hènbude)」と、強い決意の選択「宁可 A，也不 B (nìngkě A, yě bù B)」</h4>
              <p class="text-neutral-600">
                ・<strong>恨不得（今すぐ〜したいほどだ・〜したくてたまらない）：</strong>実現したい気持ちが非常に強いこと（時には誇張表現）を表します。<br>
                例：<code class="bg-neutral-100 px-1 rounded">看这香味，我都恨不得立刻冲进去大吃一顿了！</code>（このいい香りを嗅いだら、今すぐ飛び込んで思いっきり食べたくてたまらないよ！）<br>
                ・<strong>宁可 A，也不 B（むしろAしても、決してBしない）：</strong>2つの選択肢を比較し、Aという負担や代償を受け入れてでもBは絶対に避けるという強い意志を示します。<br>
                例：<code class="bg-neutral-100 px-1 rounded">我宁可多排半小时队，也不想去吃敷衍的快餐。</code>（私はむしろ30分余計に並んでも、手抜きのファストフードは食べに行きたくない）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：行列のできる人気店でのリアルなやり取り（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('听说这家川菜馆特别火，我们五点半就先来排队吧，免得到时候等上一个多小时。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">Aさん（「免得」！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Tīngshuō zhè jiā Chuāncàiguǎn tèbié huǒ, wǒmen wǔdiǎn bàn jiù xiān lái páiduì ba, miǎnde dào shíhou děng shàng yí ge duō xiǎoshí.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">听说这家川菜馆特别火，我们五点半就先来排队吧，免得到时候等上一个多小时。</p>
                <p class="text-xs text-neutral-500">この四川料理店はすごく人気らしいから、5時半には先に来て並ぼうよ、その時になって1時間以上待つことにならないように。</p>
              </div>
            </div>

            <div onclick="speak('可不是嘛！闻到这香味，我都恨不得立刻冲进去大吃一顿了！对了，我宁可多等一会儿，也要坐靠窗的位置。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">Bさん（「恨不得」＋「宁可…也要…」！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Kě búshì ma! Wéndào zhè xiāngwèi, wǒ dōu hènbude lìkè chōng jìnqù dà chī yí dùn le! Duìle, wǒ nìngkě duō děng yíhuìr, yě yào zuò kàochuāng de wèizhi.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">可不是嘛！闻到这香味，我都恨不得立刻冲进去大吃一顿了！对了，我宁可多等一会儿，也要坐靠窗的位置。</p>
                <p class="text-xs text-neutral-500">まったくその通りだね！この香りを嗅いだら、今すぐ飛び込んで思いっきり食べたくてたまらないよ！そうだ、私はむしろもう少し待ってでも、窓際の席に座りたいな。</p>
              </div>
            </div>

            <div onclick="speak('没问题！不过先说好，今天这顿算我的，千万别跟我抢，下次你再请！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">Aさん（お会計の宣言！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Méi wèntí! Búguò xiān shuō hǎo, jīntiān zhè dùn suàn wǒ de, qiānwàn bié gēn wǒ qiǎng, xià cì nǐ zài qǐng!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">没问题！不过先说好，今天这顿算我的，千万别跟我抢，下次你再请！</p>
                <p class="text-xs text-neutral-500">了解！でも先に言っておくけど、今日の食事は私の奢りだから、絶対に私と取り合わないでね、次回また奢ってよ！</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 43 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. シーン語彙：看板メニュー</span>
            <p class="font-medium text-neutral-900">レストランで店員さんに「こちらのお店の看板メニューは何ですか？」と尋ねるときに使う単語は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 招牌菜 (zhāopáicài) はお店の顔となる「看板メニュー・名物料理」です。', '不正解！ 打包 (dǎbāo) は食べ残しを「持ち帰り用に包む」という意味の動詞です。', '招牌菜')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 招牌菜 (zhāopáicài)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 招牌菜 (zhāopáicài) はお店の顔となる「看板メニュー・名物料理」です。', '不正解！ 打包 (dǎbāo) は食べ残しを「持ち帰り用に包む」という意味の動詞です。', '招牌菜')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 打包 (dǎbāo)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：食レポ四字熟語</span>
            <p class="font-medium text-neutral-900">「口に入れた瞬間とろける（入口[ ]化）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>入口</span>
              <span onclick="revealAnswer(2, 'jí (即)', '入口即化')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>化</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：It's on me!</span>
            <p class="font-medium text-neutral-900">「今日の食事は私の奢りだよ（今天这顿[ ]）」の後半3文字（suàn wǒ de）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字3文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['算我的'], '算我的')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：望ましくない事態を防ぐ「免得」</span>
            <p class="font-medium text-neutral-900">「先にお店の席を予約しておこう、着いてから座る場所がないということにならないように（我们先预约好座位吧，[ ]到了店里没地方坐）」の空欄に入る語は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 免得 (miǎnde) は「〜しないように・さもないと」と望ましくない結果を避けるときに使います。', '不正解！ 恨不得 は「今すぐ〜したいほどだ」という切実な願望を表します。', '我们先预约好座位吧，免得到店里没地方坐')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 免得 (miǎnde)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 免得 (miǎnde) は「〜しないように・さもないと」と望ましくない結果を避けるときに使います。', '不正解！ 恨不得 は「今すぐ〜したいほどだ」という切実な願望を表します。', '我们先预约好座位吧，免得到店里没地方坐')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 恨不得 (hènbude)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「私はむしろ30分余計に並んでも、手抜きのファストフードは食べに行きたくない。」のフルフレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '我宁可多排半小时队，也不想去吃敷衍的快餐。', '我宁可多排半小时队，也不想去吃敷衍的快餐。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 43 Special • Mandopop Foodie Classic
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 林俊杰（JJ Lin）『豆浆油条』に学ぶ中華朝食文化と条件構文「要…才会…」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              グルメ回にぴったりな中華圏の定番朝食（豆乳と揚げパン）をテーマにした名曲から、軽快な会話リズムを味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">豆浆油条 (Dòujiāng Yóutiáo / Soy Milk & Fried Dough Sticks)</h4>
                <p class="text-xs text-neutral-500">原唱：林俊杰 (JJ Lin)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『豆浆油条』と切っても切れない名コンビ】</strong><br>
              中華圏の朝ごはんの王道といえば、温かい豆乳（<code class="bg-neutral-200 px-1 rounded">豆浆</code>）にサクサクの揚げパン（<code class="bg-neutral-200 px-1 rounded">油条</code>）を浸して食べるスタイル。林俊杰は2004年のこのヒット曲で、そんな最高の相性を持つ朝食コンビに恋人同士の関係を重ね合わせ、日常の温かさを爽やかに歌い上げました。
            </p>
          </div>

          <!-- 歌詞フレーズセクション -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-6">
            <div class="flex justify-between items-center border-b border-neutral-200 pb-3">
              <h4 class="text-md font-bold text-neutral-900 flex items-center space-x-2">
                <i data-lucide="mic" class="w-4 h-4 text-rose-600"></i>
                <span>名フレーズを聴いてみよう</span>
              </h4>
            </div>

            <div class="space-y-4 text-xs sm:text-sm">
              <div class="p-4 rounded-xl border-2 border-rose-200 bg-rose-50/30 hover-lift transition space-y-1">
                <div class="flex justify-between items-start">
                  <span class="font-bold text-lg text-rose-950">我知道你和我就像是豆浆油条，要一起吃下去味道才会是最好</span>
                  <button onclick="speak('我知道你和我就像是豆浆油条，要一起吃下去味道才会是最好')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 pinyin-text font-medium">Wǒ zhīdào nǐ hé wǒ jiù xiàng shì dòujiāng yóutiáo, yào yìqǐ chī xiàqù wèidào cái huì shì zuì hǎo</p>
                <p class="text-neutral-700 font-medium">僕と君はまるで豆乳と揚げパンみたいだね、一緒に食べてこそ一番美味しい味になるんだ</p>
              </div>
            </div>
          </div>

          <!-- 文法解説 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-5">
            <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
              <i data-lucide="sparkles" class="w-5 h-5 text-rose-600"></i>
              <h4 class="text-lg font-bold text-neutral-900">歌から学べる！重要表現解説</h4>
            </div>

            <div class="grid gap-4 text-xs sm:text-sm">
              <div class="p-4 rounded-xl bg-neutral-50 border border-neutral-200/60 space-y-1.5">
                <div class="flex items-center space-x-2">
                  <span class="bg-rose-600 text-white font-bold px-2 py-0.5 rounded text-xs">ポイント 1</span>
                  <span class="font-bold text-neutral-900">条件の強調「要 A，才会 B（Aしてこそ初めてBになる）」と方向補語「吃下去」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  前半の <code class="bg-neutral-200 px-1 rounded">就像是……</code> は「まるで〜のようだ」という比喩表現です。後半の <code class="bg-neutral-200 px-1 rounded">要 A，才会 B</code> は「Aという条件を満たしてこそ、初めてBという結果になる」という必須条件を強調し、<code class="bg-neutral-200 px-1 rounded">吃下去</code> の <code class="bg-neutral-200 px-1 rounded">下去</code> は「（口から胃へ）食べ下す・飲み込む」という動作の方向を表しています。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
