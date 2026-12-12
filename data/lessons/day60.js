const day60Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="trending-up" class="w-3.5 h-3.5"></i>
            <span>Day 60 Scene Mastery (Week 9 • Day 4)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 60: 金融・投資・節約＆お金のリアル会話攻略 ＆ 重要表現（宁可 / 毕竟 / 划得来）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Personal Finance, Investing &amp; Smart Budgeting:</strong>
              <span class="ml-1 text-neutral-300">
                大人の日常会話で頻出する「インデックス積立投資（定投）・為替レートと外貨両替・生活防衛資金の確保・沖動買い防止・メリハリのある節約術（该省省该花花）」まで、実践的なマネー中国語をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：金融・資産運用・スマート節約編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            毎月の積立投資から、為替のタイミング見極め、リスク分散の鉄則、メリハリ消費まで、同僚や友人との会話でそのまま使える6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('我每个月发了工资都会拿出一部分做指数基金定投，长期来看比较稳妥。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Index Fund Dollar-Cost Averaging (定投)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我每个月发了工资都会拿出一部分做指数基金定投，长期来看比较稳妥。</p>
              <p class="text-xs text-rose-600 font-medium">Wǒ měi ge yuè fā le gōngzī dōu huì ná chū yíbùfen zuò zhǐshù jījīn dìngtóu, chángqī lái kàn bǐjiào wěntuǒ.</p>
              <p class="text-xs text-neutral-600">「私は毎月給料が出ると一部を取り分けてインデックスファンドの積立投資（指数基金定投）をしていて、長期的に見ると比較的堅実です。」現代の資産形成で超頻出の表現です。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('最近日元汇率波动挺大的，趁着汇率合适赶紧换点外汇存起来。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Exchange Rates &amp; Foreign Currency</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">最近日元汇率波动挺大的，趁着汇率合适赶紧换点外汇存起来。</p>
              <p class="text-xs text-rose-600 font-medium">Zuìjìn Rìyuán huìlǜ bōdòng tǐng dà de, chènzhe huìlǜ héshì gǎnjǐn huàn diǎn wàihuì cún qǐlái.</p>
              <p class="text-xs text-neutral-600">「最近日本円の為替レート（汇率）の変動がかなり大きいので、レートが良いうちに（趁着汇率合适）急いで少し外貨に換えて貯めておこう。」海外旅行や留学・駐在でも必須の一言です。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('以前总是管不住手冲动消费，现在每次下单前都会先冷静三天再决定。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Curbing Impulse Spending</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">以前总是管不住手冲动消费，现在每次下单前都会先冷静三天再决定。</p>
              <p class="text-xs text-rose-600 font-medium">Yǐqián zǒngshì guǎn bu zhù shǒu chōngdòng xiāofèi, xiànzài měi cì xiàdān qián dōu huì xiān lěngjìng sān tiān zài juédìng.</p>
              <p class="text-xs text-neutral-600">「以前はいつも物欲を抑えられず（管不住手）衝動買い（冲动消费）ばかりしていましたが、今は注文ボタンを押す前に必ずまず3日間冷静になってから決めています。」</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('投资千万不能把鸡蛋放在一个篮子里，手里一定要留足半年的应急备用金。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Diversification &amp; Emergency Fund</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">投资千万不能把鸡蛋放在一个篮子里，手里一定要留足半年的应急备用金。</p>
              <p class="text-xs text-rose-600 font-medium">Tóuzī qiānwàn bùnéng bǎ jīdàn fàng zài yí ge lánzi lǐ, shǒulǐ yídìng yào liúzú bànnián de yìngjí bèiyòngjīn.</p>
              <p class="text-xs text-neutral-600">「投資では絶対に卵を一つのカゴに盛ってはいけません（分散投資の格言）、手元には必ず半年分の生活防衛資金（应急备用金）を十分に確保しておくべきです。」</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('该省省该花花，平时自己带饭省下来的钱，周末正好用来享受生活。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Balanced Frugal Living (该省省该花花)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">该省省该花花，平时自己带饭省下来的钱，周末正好用来享受生活。</p>
              <p class="text-xs text-rose-600 font-medium">Gāi shěng shěng gāi huā huā, píngshí zìjǐ dàifàn shěng xiàlái de qián, zhōumò zhènghǎo yònglái xiǎngshòu shēnghuó.</p>
              <p class="text-xs text-neutral-600">「節約すべきところは節約し使うべきところは使う（该省省该花花）、普段お弁当を持参して浮いたお金は、週末に人生を楽しむのにちょうど使えます。」若者に大人気の消費観フレーズです。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('现在银行存款利率越来越低，光靠死工资和存钱根本跑不赢通货膨胀。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Interest Rates &amp; Beating Inflation</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">现在银行存款利率越来越低，光靠死工资和存钱根本跑不赢通货膨胀。</p>
              <p class="text-xs text-rose-600 font-medium">Xiànzài yínháng cúnkuǎn lìlǜ yuèláiyuè dī, guāng kào sǐgōngzī hé cúnqián gēnběn pǎo bu yíng tōnghuò péngzhàng.</p>
              <p class="text-xs text-neutral-600">「今は銀行の預金金利（存款利率）がどんどん低くなっているので、固定給（死工资）と貯金だけに頼っていてはインフレ（通货膨胀）に到底勝てません（跑不赢）。」</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：選択・判断・損得勘定で差がつく重要表現（「宁可 / 毕竟 / 划得来」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 比較選択の「宁可……也不……（いっそ〜する方がましだ）」と、本質的理由の「毕竟（なんといっても）」</h4>
              <p class="text-neutral-600">
                ・<strong>宁可 (nìngkě / 寧ろ・いっそ〜する方がよい)：</strong>2つの不利・妥協案を天秤にかけた上で、前者を主体的に選ぶ構文です（後ろに <code class="bg-neutral-100 px-1 rounded">也不</code> を伴うのが定番）。<br>
                例：<code class="bg-neutral-100 px-1 rounded">我宁可少赚一点，也不愿意冒太大的本金风险。</code>（私はいっそ儲けが少し少なくても、元本割れの大きなリスクは冒したくない）<br>
                ・<strong>毕竟 (bìjìng / なんといっても・結局のところ)：</strong>議論や迷いを締めくくる「動かしようのない核心の理由」を導く副詞です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">买房之前一定要算清月供压力，毕竟这可是未来二三十年的大事。</code>（家を買う前には必ず毎月のローン返済の負担を計算しきるべきだ、なんといってもこれは今後20〜30年の大事なのだから）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 割に合う・お得だを表す「划得来 (huádelái) / 划不来 (huábulái)」</h4>
              <p class="text-neutral-600">
                時間・労力・お金のコストに対して見返りが十分にある（割に合う）ときは <code class="bg-neutral-100 px-1 rounded">划得来</code>、割に合わない（損だ）ときは <code class="bg-neutral-100 px-1 rounded">划不来</code> を使います（同義語：<code class="bg-neutral-100 px-1 rounded">划算 huásuàn</code>）。<br>
                ・<code class="bg-neutral-100 px-1 rounded">办一张年卡只要三百块，去三次就回本了，非常划得来！</code>（年間パスを作ってもたった300元で、3回行けば元が取れるから、とても割に合うよ！）<br>
                ・<code class="bg-neutral-100 px-1 rounded">为了省十几块钱运费凑单买一堆用不着的东西，其实挺划不来的。</code>（十数元の送料を浮かせるために使わない物を山ほどまとめ買いするのは、実はかなり割に合わない）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：ボーナス支給後の資産配分＆リスク管理トーク（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('年终奖终于到账了！你打算拿这笔钱去旅游消费，还是先存起来做点理财？')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">同僚A（「年终奖到账」＋「理财」でボーナスの使い道を質問！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Niánzhōngjiǎng zhōngyú dàozhàng le! Nǐ dǎsuàn ná zhè bǐ qián qù lǚyóu xiāofèi, háishi xiān cún qǐlái zuò diǎn lǐcái?</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">年终奖终于到账了！你打算拿这笔钱去旅游消费，还是先存起来做点理财？</p>
                <p class="text-xs text-neutral-500">年末ボーナスがついに口座に振り込まれたね！このお金で旅行や買い物に行くつもり？それともまず貯めて少し資産運用（理财）する？</p>
              </div>
            </div>

            <div onclick="speak('我打算拿出一半做指数基金定投，剩下的存进货币基金当应急备用金，毕竟手里有粮心里不慌嘛。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「指数基金定投」＋「毕竟」で堅実な資産配分を回答！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Wǒ dǎsuàn ná chū yíbàn zuò zhǐshù jījīn dìngtóu, shèngxià de cún jìn huòbì jījīn dāng yìngjí bèiyòngjīn, bìjìng shǒulǐ yǒu liáng xīnlǐ bù huāng ma.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">我打算拿出一半做指数基金定投，剩下的存进货币基金当应急备用金，毕竟手里有粮心里不慌嘛。</p>
                <p class="text-xs text-neutral-500">半分を取り分けてインデックスファンドの積立投資に回して、残りはMMF（货币基金）に入れて生活防衛資金にするつもりだよ、なんといっても「手元に蓄えがあれば心は慌てない（手里有粮心里不慌）」からね。</p>
              </div>
            </div>

            <div onclick="speak('真理性！我之前跟风买过几只热门股票，结果被套牢了好几个月，现在想想简直太划不来了。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">同僚A（「跟风」＋「被套牢」＋「划不来」で過去の失敗談を共有！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Zhēn lǐxìng! Wǒ zhīqián gēnfēng mǎi guo jǐ zhī rèmén gǔpiào, jiéguǒ bèi tàoláo le hǎojǐ ge yuè, xiànzài xiǎngxiang jiǎnzhí tài huábulái le.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">真理性！我之前跟风买过几只热门股票，结果被套牢了好几个月，现在想想简直太划不来了。</p>
                <p class="text-xs text-neutral-500">すごく理性的だね！僕は以前流行りに乗って人気株をいくつか買ったんだけど、結局何ヶ月も塩漬け（被套牢）になってしまって、今思い返すと本当に割に合わなかったよ。</p>
              </div>
            </div>

            <div onclick="speak('是啊，投资最重要的就是控制风险。我宁可收益稳健一点，也不愿意天天盯着大盘提心吊胆的。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「宁可……也不……」で自分の投資スタンスを明快に表現！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Shì a, tóuzī zuì zhòngyào de jiùshì kòngzhì fēngxiǎn. Wǒ nìngkě shōuyì wěnjiàn yìdiǎn, yě bú yuànyì tiāntiān dīngzhe dàpán tíxīndiàodǎn de.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">是啊，投资最重要的就是控制风险。我宁可收益稳健一点，也不愿意天天盯着大盘提心吊胆的。</p>
                <p class="text-xs text-neutral-500">そうだね、投資で一番大切なのはリスク管理だよ。僕はいっそリターンが堅実な方を選んでも、毎日株式相場（大盘）に張り付いてハラハラ（提心吊胆）したくはないからね。</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 60 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. 金融・投資語彙：定期定額の積立投資</span>
            <p class="font-medium text-neutral-900">「毎月給料が出ると一部を取り分けてインデックスファンドの積立投資をしています（我每个月都会拿出一部分做指数基金[ ]）」の空欄に入る投資用語は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 定投 (dìngtóu / 定期定额投资の略) は、毎月決まった額を積み立てるドルコスト平均法・積立投資を指す定番語彙です。', '不正解！ 套牢 (tàoláo) は相場が下がって売れなくなり「塩漬けになる」という意味です。', '做指数基金定投')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 定投 (dìngtóu)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 定投 (dìngtóu / 定期定额投资の略) は、毎月決まった額を積み立てるドルコスト平均法・積立投資を指す定番語彙です。', '不正解！ 套牢 (tàoláo) は相場が下がって売れなくなり「塩漬けになる」という意味です。', '做指数基金定投')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 套牢 (tàoláo)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：なんといっても・結局のところ</span>
            <p class="font-medium text-neutral-900">「なんといっても手元に蓄えがあれば心は慌てないからね（毕[ ]手里有粮心里不慌嘛）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>毕</span>
              <span onclick="revealAnswer(2, 'jìng (竟)', '毕竟手里有粮心里不慌嘛')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>手里有粮心里不慌嘛</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：割に合う・お得だ</span>
            <p class="font-medium text-neutral-900">「年間パスは3回行けば元が取れるから、とても割に合うよ！（年卡去三次就回本了，非常[ ]！）」の空欄3文字（huádelái）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字3文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['划得来', '劃得來'], '非常划得来')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：いっそ〜する方がましだ</span>
            <p class="font-medium text-neutral-900">「僕はいっそリターンが堅実な方を選んでも、毎日相場を見てハラハラしたくはない（我[ ]收益稳健一点，也不愿意天天盯着大盘提心吊胆）」の空欄に入る副詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 宁可……也不…… (nìngkě... yě bù...) は「いっそ〜する方がましだ」と2つの選択肢を比較して選ぶ重要構文です。', '不正解！ 幸亏 (xìngkuī) は「幸いにも〜のおかげで」を表す副詞です。', '我宁可收益稳健一点，也不愿意天天提心吊胆')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 宁可 (nìngkě)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 宁可……也不…… (nìngkě... yě bù...) は「いっそ〜する方がましだ」と2つの選択肢を比較して選ぶ重要構文です。', '不正解！ 幸亏 (xìngkuī) は「幸いにも〜のおかげで」を表す副詞です。', '我宁可收益稳健一点，也不愿意天天提心吊胆')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 幸亏 (xìngkuī)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「投資では絶対に卵を一つのカゴに盛ってはいけません（分散投資すべきだ）。」の中国語フレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '投资千万不能把鸡蛋放在一个篮子里。', '投资千万不能把鸡蛋放在一个篮子里。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 60 Special • Timeless Mandopop Anthem of Simple Happiness
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 周杰伦（Jay Chou）『稻香』に学ぶ動詞「珍惜（大切にする）」と譲歩接続詞「就算（たとえ〜でも）」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              物質的な豊かさや功名への執着を手放し、今ある幸せと心の原点を大切にするメッセージを込めた国民的名曲から、心に響く中国語表現を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">稻香 (Dàoxiāng / Rice Field)</h4>
                <p class="text-xs text-neutral-500">原唱：周杰伦 (Jay Chou)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『稻香』と「足るを知る」幸福論】</strong><br>
              周杰伦（ジェイ・チョウ）が2008年に発表したアルバム『魔杰座』の収録曲で、金曲奨「最優秀楽曲賞」を受賞した不朽の名作。競争や経済的不安に疲れた現代人に対し、「功名や富に執着しすぎず、故郷の稲穂の香りのような素朴な日常と今目の前にあるすべてを大切にしよう」と温かく語りかける歌詞は、今なお幅広い世代の心の支えとなっています。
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
                  <span class="font-bold text-lg text-rose-950">不要这么容易就想放弃，就像我说的，追不到的梦想，换个梦不就得了，珍惜一切就算没有拥有</span>
                  <button onclick="speak('不要这么容易就想放弃，就像我说的，追不到的梦想，换个梦不就得了，珍惜一切就算没有拥有')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 font-medium">Búyào zhème róngyì jiù xiǎng fàngqì, jiù xiàng wǒ shuō de, zhuī bu dào de mèngxiǎng, huàn ge mèng bú jiù dé le, zhēnxī yíqiè jiùsuàn méiyǒu yōngyǒu</p>
                <p class="text-neutral-700 font-medium">そんなに簡単に諦めようとしないで、僕が言ったように、追いかけきれない夢なら別の夢に変えればいいじゃないか、すべてを大切にしよう、たとえ手に入れられなくても</p>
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
                  <span class="font-bold text-neutral-900">軽やかな解決提案「……不就得了（〜すればいいじゃないか）」と倒置の「就算（たとえ〜でも）」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  文中の <code class="bg-neutral-200 px-1 rounded">换个梦不就得了</code> の <code class="bg-neutral-200 px-1 rounded">……不就得了 (bú jiù dé le)</code> は、口語で「〜すればそれで済むじゃないか・いいじゃないか」と肩の力を抜いて提案するネイティブ定番フレーズです（例：<code class="bg-neutral-200 px-1 rounded">预算不够，少买几件不就得了</code>＝予算が足りないなら、何着か買うのを減らせばいいじゃないか）。また、<code class="bg-neutral-200 px-1 rounded">珍惜一切就算没有拥有</code> のように、結論の後ろに <code class="bg-neutral-200 px-1 rounded">就算……</code>（たとえ〜だとしても）を後置する倒置表現は、歌詞や会話で余韻を残す美しいテクニックです。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
