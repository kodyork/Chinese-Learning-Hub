const day68Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="trending-up" class="w-3.5 h-3.5"></i>
            <span>Day 68 Executive Mastery (Week 10 • Day 5)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 68: ニュース・時事問題・マクロ経済＆社会トレンド分析攻略 ＆ 重要表現（大势所趋 / 未雨绸缪 / 见仁见智）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Current Affairs, Macroeconomics &amp; Social Trend Analysis:</strong>
              <span class="ml-1 text-neutral-300">
                中国語ニュースを読み解き、ビジネス相手や友人と対等に議論するために欠かせない「インフレ・金融政策・為替変動・高齢化とシルバー経済（银发经济）・地政学リスク・消費トレンドの変化（性价比／情绪价值）」まで、知的で客観的な時事表現をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：マクロ経済・ニュース解説＆トレンド議論編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            金融政策のニュース要約から、少子高齢化と新市場、地政学リスクへの事前対策、若者の消費行動分析、専門家の意見が割れる論点の紹介まで、時事トークでそのまま使える6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('面对通胀压力和汇率波动，央行采取了更为审慎的货币政策。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Inflation &amp; Monetary Policy (通胀 / 汇率)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">面对通胀压力和汇率波动，央行采取了更为审慎的货币政策。</p>
              <p class="text-xs text-rose-600 font-medium">Miànduì tōngzhàng yālì hé huìlǜ bōdòng, yāngháng cǎiqǔ le gèng wéi shěnshèn de huòbì zhèngcè.</p>
              <p class="text-xs text-neutral-600">「インフレ圧力（通胀压力）と為替変動（汇率波动）に直面し、中央銀行（央行）はより慎重な（审慎）金融政策を採用しました。」対語はデフレの <code class="bg-neutral-100 px-1 rounded">通缩 (tōngsuō)</code> です。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('随着人口结构变化，银发经济和医疗科技的发展已是大势所趋。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Demographic Shifts (大势所趋)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">随着人口结构变化，银发经济和医疗科技的发展已是大势所趋。</p>
              <p class="text-xs text-rose-600 font-medium">Suízhe rénkǒu jiégòu biànhuà, yínfà jīngjì hé yīliáo kējì de fāzhǎn yǐ shì dàshì-suǒqū.</p>
              <p class="text-xs text-neutral-600">「人口構造の変化に伴い、シルバー経済（银发经济）と医療テクノロジーの発展はもはや時代の必然的な流れ（大势所趋）です。」（「发」は髪の意味なので <code class="bg-neutral-100 px-1 rounded">fà</code> 第4声で読みます）</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('在地缘政治不确定性上升的背景下，企业必须未雨绸缪，提前推进供应链多元化。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Geopolitical Risk &amp; Readiness (未雨绸缪)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">在地缘政治不确定性上升的背景下，企业必须未雨绸缪，提前推进供应链多元化。</p>
              <p class="text-xs text-rose-600 font-medium">Zài dìyuán zhèngzhì bú quèdìngxìng shàngshēng de bèijǐng xià, qǐyè bìxū wèiyǔ-chóumóu, tíqián tuījìn gōngyìngliàn duōyuánhuà.</p>
              <p class="text-xs text-neutral-600">「地政学的な不確実性が高まる背景のもと、企業は転ばぬ先の杖として事前に備え（未雨绸缪）、サプライチェーンの多様化（供应链多元化）を前倒しで進める必要があります。」</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('现在的年轻消费者不再盲目追求溢价，而是更加看重性价比与情绪价值。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Modern Consumer Trends (情绪价值)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">现在的年轻消费者不再盲目追求溢价，而是更加看重性价比与情绪价值。</p>
              <p class="text-xs text-rose-600 font-medium">Xiànzài de niánqīng xiāofèizhě bú zài mángmù zhuīqiú yìjià, érshì gèngjiā kànzhòng xìngjiàbǐ yǔ qíngxù jiàzhí.</p>
              <p class="text-xs text-neutral-600">「今の若い消費者はもはや盲目的にブランド等のプレミアム価格（溢价）を追い求めるのではなく、コスパ（性价比）と情緒的価値（情绪价值）をより重視するようになっています。」</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('对于这项新规的实际效果，业内专家意见不一，目前仍然是见仁见智。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Balanced Commentary (见仁见智)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">对于这项新规的实际效果，业内专家意见不一，目前仍然是见仁见智。</p>
              <p class="text-xs text-rose-600 font-medium">Duìyú zhè xiàng xīnguī de shíjì xiàoguǒ, yènèi zhuānjiā yìjiàn bùyī, mùqián réngrán shì jiànrén-jiànzhì.</p>
              <p class="text-xs text-neutral-600">「この新規則の実際の効果については、業界専門家の間でも意見が分かれており（意见不一）、現時点では依然として見る人によって見解が異なります（见仁见智）。」</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('从最新公布的宏观数据来看，经济正在经历从高速增长向高质量发展的转型。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Macroeconomic Transition (宏观数据)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">从最新公布的宏观数据来看，经济正在经历从高速增长向高质量发展的转型。</p>
              <p class="text-xs text-rose-600 font-medium">Cóng zuìxīn gōngbù de hóngguān shùjù lái kàn, jīngjì zhèngzài jīnglì cóng gāosù zēngzhǎng xiàng gāozhìliàng fāzhǎn de zhuǎnxíng.</p>
              <p class="text-xs text-neutral-600">「最新で公表されたマクロデータ（宏观数据）から見ると、経済は高度成長から質の高い発展（高质量发展）への転換を経験している最中です。」（対義語：ミクロは <code class="bg-neutral-100 px-1 rounded">微观 wēiguān</code>）</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：時事分析・経済コメントの核となる成語（「大势所趋 / 未雨绸缪 / 见仁见智」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 時代の潮流を断言する「大势所趋 (dàshì-suǒqū)」と、備えを説く「未雨绸缪 (wèiyǔ-chóumóu)」</h4>
              <p class="text-neutral-600">
                ・<strong>大势所趋（大きな流れの向かうところ・時代の必然）：</strong>技術標準の移行や産業構造の転換など、個人の意思では止められない大きなトレンドを示すときに <code class="bg-neutral-100 px-1 rounded">已成为大势所趋</code> の形で頻出します。<br>
                ・<strong>未雨绸缪（雨が降る前に巣を補修する＝転ばぬ先の杖）：</strong>リスク管理やマクロ政策の議論で超頻出の成語です。<strong>「缪」は <code class="bg-neutral-100 px-1 rounded">móu</code>（第2声）</strong>と読むのが最重要ポイント（別の熟語 <code class="bg-neutral-100 px-1 rounded">荒谬 huāngmiù</code> では <code class="bg-neutral-100 px-1 rounded">miù</code> なので注意！）。<br>
                例：<code class="bg-neutral-100 px-1 rounded">在市场降温之前未雨绸缪、留足现金流，是企业稳健经营的关键。</code>（市場が冷え込む前に事前備えをして十分なキャッシュフローを確保しておくことが、堅実経営の鍵だ）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 客観性を保つ「见仁见智 (jiànrén-jiànzhì)」と、対比構文「与其……不如……」</h4>
              <p class="text-neutral-600">
                ・<strong>见仁见智（仁者は仁を見、知者は知を見る＝人によって受け止め方が異なる）：</strong>結論が一つに定まらない政策評価や社会現象に対して、中立的かつ知的に論評をまとめる際の鉄板成語です（対語：<code class="bg-neutral-100 px-1 rounded">异口同声 yìkǒu-tóngshēng</code>＝全員が口をそろえて言う）。<br>
                ・<strong>与其……，不如……（〜と言うよりはむしろ、〜と言うべきだ／〜するくらいなら〜した方がよい）：</strong>ニュースの見解やトレンドの再定義で鋭い切り口を作るときに非常に便利な構文です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">与其说是消费降级，不如说是消费者更加理性了。</code>（消費のグレードダウンというよりは、むしろ消費者がより理性的になったと言うべきだ）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：最新消費データと今後の市場トレンドを読み解く（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">

            <div onclick="speak('你看了最新公布的消费数据吗？有人说大家都在“消费降级”，也有人觉得只是消费变得更理性了，你怎么看？')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">同僚（「消费降级」vs「理性消费」という時事の論点を提示！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Nǐ kàn le zuìxīn gōngbù de xiāofèi shùjù ma? Yǒurén shuō dàjiā dōu zài “xiāofèi jiàngjí”, yě yǒurén juéde zhǐshì xiāofèi biànde gèng lǐxìng le, nǐ zěnme kàn?</span>
                <p class="text-xl font-semibold text-rose
