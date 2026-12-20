const day67Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="leaf" class="w-3.5 h-3.5"></i>
            <span>Day 67 Executive Mastery (Week 10 • Day 4)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 67: 環境・サステナビリティ・ESG＆未来社会を語る表現攻略 ＆ 重要表現（息息相关 / 循序渐进 / 双刃剑）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Sustainability, ESG Strategy &amp; Future Society:</strong>
              <span class="ml-1 text-neutral-300">
                国際会議・企業の戦略議論・学術ディスカッションで頻出する「カーボンニュートラル（碳中和）・サプライチェーンのグリーン化・循環型経済（循环经济）・カーボンフットプリント（碳足迹）・AIと倫理の二面性・グリーンウォッシュ（漂绿）への視点」まで、未来社会を論じる中国語をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：環境・ESG＆未来社会ディスカッション編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            気候変動の当事者意識から、企業のグリーン戦略、再エネ移行の現実的な進め方、サーキュラーエコノミー、テクノロジーの両義性、本質的なESGガバナンスまで、議論でそのまま使える6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('气候变化早已不是遥远的话题，它与我们每个人的日常生活都息息相关。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Climate Reality &amp; Interconnectedness (息息相关)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">气候变化早已不是遥远的话题，它与我们每个人的日常生活都息息相关。</p>
              <p class="text-xs text-rose-600 font-medium">Qìhòu biànhuà zǎoyǐ bú shì yáoyuǎn de huàtí, tā yǔ wǒmen měi ge rén de rìcháng shēnghuó dōu xīxī-xiāngguān.</p>
              <p class="text-xs text-neutral-600">「気候変動はもはや遠い話題ではなく、私たち一人ひとりの日常生活と密接に関わっています（息息相关）。」問題提起の導入として非常に自然な一文です。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('越来越多跨国企业将碳中和纳入核心战略，加速推进供应链的绿色转型。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Carbon Neutrality &amp; Supply Chain (碳中和)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">越来越多跨国企业将碳中和纳入核心战略，加速推进供应链的绿色转型。</p>
              <p class="text-xs text-rose-600 font-medium">Yuèláiyuè duō kuàguó qǐyè jiāng tànzhōnghé nàrù héxīn zhànlüè, jiāsù tuījìn gōngyìngliàn de lǜsè zhuǎnxíng.</p>
              <p class="text-xs text-neutral-600">「ますます多くの多国籍企業がカーボンニュートラル（碳中和）を中核戦略に組み込み（纳入）、サプライチェーンのグリーントランスフォーメーション（绿色转型）を加速させています。」</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('从传统化石能源过渡到可再生能源，必须兼顾经济稳定，做到循序渐进。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Energy Transition &amp; Pacing (循序渐进)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">从传统化石能源过渡到可再生能源，必须兼顾经济稳定，做到循序渐进。</p>
              <p class="text-xs text-rose-600 font-medium">Cóng chuántǒng huàshí néngyuán guòdù dào kězàishēng néngyuán, bìxū jiāngù jīngjì wěndìng, zuòdào xúnxù-jiànjìn.</p>
              <p class="text-xs text-neutral-600">「従来の化石エネルギーから再生可能エネルギー（可再生能源）へ移行（过渡）するには、経済の安定にも配慮し、段階的に進める（循序渐进）必要があります。」</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('推动循环经济不仅能大幅减少垃圾填埋，还能从源头上降低产品的碳足迹。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Circular Economy &amp; Carbon Footprint (碳足迹)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">推动循环经济不仅能大幅减少垃圾填埋，还能从源头上降低产品的碳足迹。</p>
              <p class="text-xs text-rose-600 font-medium">Tuīdòng xúnhuán jīngjì bùjǐn néng dàfú jiǎnshǎo lājī tiánmái, hái néng cóng yuántóu shàng jiàngdī chǎnpǐn de tànzújì.</p>
              <p class="text-xs text-neutral-600">「循環型経済（循环经济）の推進は、ごみの埋め立て（垃圾填埋）を大幅に減らせるだけでなく、発生源（源头）から製品のカーボンフットプリント（碳足迹）を低減できます。」</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('人工智能和自动化技术是一把双刃剑，在提高生产力的同时也带来了新的能源与伦理挑战。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Tech Ethics &amp; Trade-Offs (双刃剑)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">人工智能和自动化技术是一把双刃剑，在提高生产力的同时也带来了新的能源与伦理挑战。</p>
              <p class="text-xs text-rose-600 font-medium">Réngōng zhìnéng hé zìdònghuà jìshù shì yì bǎ shuāngrènjiàn, zài tígāo shēngchǎnlì de tóngshí yě dàilái le xīn de néngyuán yǔ lúnlǐ tiǎozhàn.</p>
              <p class="text-xs text-neutral-600">「AIと自動化技術は諸刃の剣（双刃剑）であり、生産性を高める一方で、新たなエネルギー消費や倫理的な課題ももたらします。」</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('真正的ESG治理绝非表面功夫，而是为了实现经济、社会与环境的可持续发展。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Authentic ESG &amp; Sustainability (可持续发展)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">真正的ESG治理绝非表面功夫，而是为了实现经济、社会与环境的可持续发展。</p>
              <p class="text-xs text-rose-600 font-medium">Zhēnzhèng de ESG zhìlǐ juéfēi biǎomiàn gōngfu, érshì wèile shíxiàn jīngjì, shèhuì yǔ huánjìng de kěchíxù fāzhǎn.</p>
              <p class="text-xs text-neutral-600">「真のESGガバナンス（ESG治理）は決して表面的なパフォーマンス（表面功夫）ではなく、経済・社会・環境の持続可能な発展（可持续发展）を実現するためのものです。」</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：社会課題・未来予測で光る重要表現（「息息相关 / 循序渐进 / 双刃剑」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 密接な結びつき「息息相关 (xīxī-xiāngguān)」と、多角的な視点「一把双刃剑 (yì bǎ shuāngrènjiàn)」</h4>
              <p class="text-neutral-600">
                ・<strong>息息相关（呼吸と呼吸が通じるほど密接に関わり合っている）：</strong>「<code class="bg-neutral-100 px-1 rounded">A 与/和 B 息息相关</code>」の形で、環境問題・経済・健康など切り離せない関係性を格調高く表します。<br>
                ・<strong>一把双刃剑（諸刃の剣・メリットとリスクの両面を持つ）：</strong>量詞は <code class="bg-neutral-100 px-1 rounded">把</code>。AI、エネルギー転換、グローバル化など「一概に善悪を決められない」未来社会のテーマを客観的に論じる際に欠かせない比喩表現です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">任何技术革新往往都是一把双刃剑，关键在于如何制定合理的监管框架。</code>（あらゆる技術革新は往々にして諸刃の剣であり、鍵は合理的な規制枠組みをどう築くかにある）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 段階的推進「循序渐进 (xúnxù-jiànjìn)」と、押さえておきたい現代ESGキーワード</h4>
              <p class="text-neutral-600">
                ・<strong>循序渐进（順序を追って段階的に着実に進める）：</strong>脱炭素や制度改革のように急激に進めると反動が生じるテーマで、「性急な結果主義（<code class="bg-neutral-100 px-1 rounded">急于求成</code>）」への対比としてよく使われます。<br>
                ・<strong>時事・ビジネスで頻出するESG語彙：</strong><br>
                &nbsp;&nbsp;- <code class="bg-neutral-100 px-1 rounded">碳达峰 (tàndáfēng)</code>／<code class="bg-neutral-100 px-1 rounded">碳中和 (tànzhōnghé)</code>：カーボンピーク／カーボンニュートラル（総称して <code class="bg-neutral-100 px-1 rounded">双碳目标</code>）<br>
                &nbsp;&nbsp;- <code class="bg-neutral-100 px-1 rounded">漂绿 (piǎolǜ)</code>：グリーンウォッシュ（環境に配慮しているように見せかけること。「漂」は漂白の <code class="bg-neutral-100 px-1 rounded">piǎo</code> 第3声で発音注意！）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：国際パネルディスカッション「企業のESGと現実的な移行戦略」（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">

            <div onclick="speak('最近很多公司都在强调ESG和碳中和，但也有人质疑这只是为了品牌形象的“漂绿”行为，你怎么看？')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">モデレーター（「碳中和」＋「漂绿」で鋭く本質を問う！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Zuìjìn hěn duō gōngsī dōu zài qiángdiào ESG hé tànzhōnghé, dàn yě yǒu rén zhìyí zhè zhǐshì wèile pǐnpái xíngxiàng de “piǎolǜ” xíngwéi, nǐ zěnme kàn?</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">最近很多公司都在强调ESG和碳中和，但也有人质疑这只是为了品牌形象的“漂绿”行为，你怎么看？</p>
                <p class="text-xs text-neutral-500">最近多くの企業がESGやカーボンニュートラルを強調していますが、単なるブランドイメージのための「グリーンウォッシュ（漂绿）」ではないかと疑問視する声もあります。どうお考えですか？</p>
              </div>
            </div>

            <div onclick="speak('确实存在这种担忧。不可否认，如果只停留在口号层面就是表面功夫；但从长远来看，可持续发展其实和企业的生存能力息息相关。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「表面功夫」を認めつつ「息息相关」で長期的本質へ転換！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Quèshí cúnzài zhè zhǒng dānyōu. Bùkě fǒurèn, rúguǒ zhǐ tíngliú zài kǒuhào céngmiàn jiùshì biǎomiàn gōngfu; dàn cóng chángyuǎn lái kàn, kěchíxù fāzhǎn qíshí hé qǐyè de shēngcún nénglì xīxī-xiāngguān.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">确实存在这种担忧。不可否认，如果只停留在口号层面就是表面功夫；但从长远来看，可持续发展其实和企业的生存能力息息相关。</p>
                <p class="text-xs text-neutral-500">確かにそのような懸念は存在します。スローガンだけにとどまれば表面的な取り組み（表面功夫）であることは否定できません。しかし長期的に見れば、持続可能な発展は実は企業の存続力と密接に関わっているのです。</p>
              </div>
            </div>

            <div onclick="speak('那面对高昂的转型成本，企业该怎么平衡短期利润和环保责任呢？毕竟激进改革也可能拖慢业务节奏。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">モデレーター（「高昂的转型成本」と短期利益のジレンマを深掘り！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Nà miànduì gāo'áng de zhuǎnxíng chéngběn, qǐyè gāi zěnme pínghéng duǎnqī lìrùn hé huánbǎo zérèn ne? Bìjìng jījìn gǎigé yě kěnéng tuōmàn yèwù jiézòu.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">那面对高昂的转型成本，企业该怎么平衡短期利润和环保责任呢？毕竟激进改革也可能拖慢业务节奏。</p>
                <p class="text-xs text-neutral-500">では高額な移行コスト（高昂的转型成本）に直面した際、企業は短期利益と環境責任をどう両立すべきでしょうか？なんといっても急進的な改革は事業ペースを鈍らせる可能性もあります。</p>
              </div>
            </div>

            <div onclick="speak('环保转型是一把双刃剑，关键在于循序渐进：先从节能降耗和循环设计入手降低隐性成本，再逐步把可再生能源纳入整个供应链。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「双刃剑」＋「循序渐进」で実務的ロードマップを提示！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Huánbǎo zhuǎnxíng shì yì bǎ shuāngrènjiàn, guānjiàn zàiyú xúnxù-jiànjìn: xiān cóng jiénéng jiànghào hé xúnhuán shèjì rùshǒu jiàngdī yǐnxìng chéngběn, zài zhúbù bǎ kězàishēng néngyuán nàrù zhěnggè gōngyìngliàn.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">环保转型是一把双刃剑，关键在于循序渐进：先从节能降耗和循环设计入手降低隐性成本，再逐步把可再生能源纳入整个供应链。</p>
                <p class="text-xs text-neutral-500">環境対応への移行は諸刃の剣であり、鍵は段階的に進めることにあります。まず省エネ・消費削減（节能降耗）と循環型設計から着手して見えないコストを下げ、その上で段階的に再エネをサプライチェーン全体へ組み込んでいくのです。</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 67 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. 重要成語：密接に関わり合っている</span>
            <p class="font-medium text-neutral-900">「気候変動は私たち一人ひとりの日常生活と密接に関わっています（气候变化与我们每个人的日常生活都[ ]）」の空欄に入る四字熟語は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 息息相关 (xīxī-xiāngguān) は「呼吸が通じ合うほど密接に関係している」ことを表す必須表現です。', '不正解！ 漠不关心 (mòbùguānxīn) は「まったく無関心である・冷淡だ」という意味です。', '它与我们每个人的日常生活都息息相关')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 息息相关 (xīxī-xiāngguān)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 息息相关 (xīxī-xiāngguān) は「呼吸が通じ合うほど密接に関係している」ことを表す必須表現です。', '不正解！ 漠不关心 (mòbùguānxīn) は「まったく無関心である・冷淡だ」という意味です。', '它与我们每个人的日常生活都息息相关')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 漠不关心 (mòbùguānxīn)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：段階的に着実に進める</span>
            <p class="font-medium text-neutral-900">「再生可能エネルギーへの移行は経済の安定にも配慮し、段階的に進める必要がある（必须兼顾经济稳定，做到循序[ ]进）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>必须兼顾经济稳定，做到循序</span>
              <span onclick="revealAnswer(2, 'jiàn (渐)', '必须兼顾经济稳定，做到循序渐进')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>进</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：諸刃の剣（利点とリスクの両面）</span>
            <p class="font-medium text-neutral-900">「AIと自動化技術は諸刃の剣です（人工智能和自动化技术是一把[ ]）」の空欄3文字（shuāngrènjiàn）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字3文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['双刃剑', '雙刃劍'], '人工智能和自动化技术是一把双刃剑')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：製品ライフサイクルの温室効果ガス排出量</span>
            <p class="font-medium text-neutral-900">「循環型経済の推進は発生源から製品のカーボンフットプリントを低減できます（还能从源头上降低产品的[ ]）」の空欄に入るESG用語は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 碳足迹 (tànzújì) は個人や製品のライフサイクル全体で排出されるCO2量「カーボンフットプリント」を指す定番用語です。', '不正解！ 汇率差 (huìlǜchā) は為替レートの差額「為替差益・差損」に関する金融用語です。', '从源头上降低产品的碳足迹')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 碳足迹 (tànzújì)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 碳足迹 (tànzújì) は個人や製品のライフサイクル全体で排出されるCO2量「カーボンフットプリント」を指す定番用語です。', '不正解！ 汇率差 (huìlǜchā) は為替レートの差額「為替差益・差損」に関する金融用語です。', '从源头上降低产品的碳足迹')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 汇率差 (huìlǜchā)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「真のESGガバナンスは決して表面的なパフォーマンスではなく、経済・社会・環境の持続可能な発展を実現するためのものです。」の中国語フレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '真正的ESG治理绝非表面功夫，而是为了实现经济、社会与环境的可持续发展。', '真正的ESG治理绝非表面功夫，而是为了实现经济、社会与环境的可持续发展。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 67 Special • Poetic Ocean Imagery &amp; Formal Syntax
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 周深（Zhou Shen）『大鱼』に学ぶ書面語の「将（＝把）」と環境問題でも頻出の多音字「淹没 (yānmò)」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              海と空の境界が溶け合う壮大な自然描写の名曲から、ESG報告書やニュースでも大活躍する書面構文と発音のポイントを学ぼう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">大鱼 (Dàyú / Big Fish)</h4>
                <p class="text-xs text-neutral-500">原唱：周深 (Zhou Shen) ／ 作词：尹约 ／ 作曲：钱雷</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『大鱼』と自然・命の循環】</strong><br>
              2016年のアニメーション映画『大鱼海棠（ビッグ・フィッシュ＆ベゴニア）』の印象曲として発表され、歌手・周深（ジョウ・シェン）の名を一躍中華圏に轟かせた名作。海・波・星空・魚といった雄大な自然のモチーフを通して、命のめぐりと静かな祈りを幻想的に描き出しています。（※歌詞全文はGoogle検索で「周深 大鱼 歌词」と検索してご確認ください）
            </p>
          </div>

          <!-- 歌詞フレーズセクション -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-6">
            <div class="flex justify-between items-center border-b border-neutral-200 pb-3">
              <h4 class="text-md font-bold text-neutral-900 flex items-center space-x-2">
                <i data-lucide="mic" class="w-4 h-4 text-rose-600"></i>
                <span>印象的な一節を聴いてみよう</span>
              </h4>
            </div>

            <div class="space-y-4 text-xs sm:text-sm">
              <div class="p-4 rounded-xl border-2 border-rose-200 bg-rose-50/30 hover-lift transition space-y-1">
                <div class="flex justify-between items-start">
                  <span class="font-bold text-lg text-rose-950">海浪无声将夜幕深深淹没</span>
                  <button onclick="speak('海浪无声将夜幕深深淹没')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 font-medium">Hǎilàng wúshēng jiāng yèmù shēnshēn yānmò</p>
                <p class="text-neutral-700 font-medium">波は音もなく、夜の帳（とばり）を深く飲み込んでいく</p>
                <p class="text-[11px] text-neutral-400 pt-1">出典：周深『大鱼』</p>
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
                  <span class="font-bold text-neutral-900">レポートで品格を上げる「将（＝把）」と環境ニュースの多音字「淹没 (yānmò)」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  歌詞の <code class="bg-neutral-200 px-1 rounded">将 (jiāng)</code> は口語の <code class="bg-neutral-200 px-1 rounded">把 (bǎ)</code> に相当する書面語で、Day 67 の例文 <code class="bg-neutral-200 px-1 rounded">将碳中和纳入核心战略</code> のように、企業方針・論文・国際ニュースでは圧倒的に <code class="bg-neutral-200 px-1 rounded">将</code> が好まれます。また、<code class="bg-neutral-200 px-1 rounded">淹没</code>（水没させる・飲み込む）の「没」は <code class="bg-neutral-200 px-1 rounded">méi</code> ではなく <code class="bg-neutral-200 px-1 rounded">mò</code>（第4声）と読む重要多音字で、気候変動の議論では <code class="bg-neutral-200 px-1 rounded">海平面上升可能会淹没沿海低洼地区</code>（海面上昇は沿岸の低地を水没させる可能性がある）といった文脈で頻出します。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
