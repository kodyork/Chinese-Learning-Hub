const day52Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="messages-square" class="w-3.5 h-3.5"></i>
            <span>Day 52 Scene Mastery (Week 8 • Day 3)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 52: 意見交換・やんわり反論・議論攻略 ＆ 重要表現（未免 / 固然…但… / 换句话说）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Week 8 Expressive Conversations & Native Nuances:</strong>
              <span class="ml-1 text-neutral-300">
                「それは違う」と直接ぶつかるのではなく、相手の立場を尊重しながら自分の見解をスマートに伝える大人の議論フレーズと、論理的な譲歩・言い換え構文をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：意見交換・やんわり反論・議論編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            まず相手の理屈に一定の理解を示してから別の視点を切り出すクッション表現から、建設的な折衷案の提示まで、議論の場が一気に洗練される6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('你说的很有道理，不过换个角度来看的话，情况可能不太一样。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Acknowledging & Shifting Perspective</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">你说的很有道理，不过换个角度来看的话，情况可能不太一样。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Nǐ shuō de hěn yǒu dàolǐ, búguò huàn ge jiǎodù lái kàn de huà, qíngkuàng kěnéng bú tài yíyàng.</p>
              <p class="text-xs text-neutral-600">「おっしゃることはもっともですが、ただ別の角度から見てみると、状況は少し違うかもしれません。」相手の顔を立てつつ反論に入る王道のクッション表現です。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('我原则上同意你的看法，只是在具体执行上还有待商榷。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Agreeing in Principle, Questioning Details</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我原则上同意你的看法，只是在具体执行上还有待商榷。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Wǒ yuánzé shàng tóngyì nǐ de kànfǎ, zhǐshì zài jùtǐ zhíxíng shàng hái yǒudài shāngquè.</p>
              <p class="text-xs text-neutral-600">「原則としてはあなたの見解に賛成ですが、ただ具体的な実行面ではまだ検討の余地があります（有待商榷）。」会議や企画の議論で使えるプロフェッショナルな一言です。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('这么做短期内确实见效快，但从长远来看未必划算。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Short-Term vs. Long-Term View</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">这么做短期内确实见效快，但从长远来看未必划算。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Zhème zuò duǎnqī nèi quèshí jiànxiào kuài, dàn cóng chángyuǎn lái kàn wèibì huásuàn.</p>
              <p class="text-xs text-neutral-600">「そうすれば短期的には確かに効果が出やすいですが、長い目で見ると（从长远来看）必ずしも得策とは言えません（未必划算）。」論理的な比較に欠かせない定番表現です。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('我并不是反对这个方案，而是担心时间上会太赶。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Clarifying True Intent</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我并不是反对这个方案，而是担心时间上会太赶。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Wǒ bìng bú shì fǎnduì zhège fāng'àn, érshì dānxīn shíjiān shàng huì tài gǎn.</p>
              <p class="text-xs text-neutral-600">「この案自体に反対しているわけではなくて、スケジュール的にタイトになりすぎるのを懸念しているんです。」誤解を防ぎつつ懸念点を伝える <code class="bg-neutral-100 px-1 rounded">并不是…，而是…</code> の好例です。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('与其争论谁对谁错，不如先想个折中的办法。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Proposing a Compromise</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">与其争论谁对谁错，不如先想个折中的办法。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Yǔqí zhēnglùn shéi duì shéi cuò, bùrú xiān xiǎng ge zhézhōng de bànfǎ.</p>
              <p class="text-xs text-neutral-600">「誰が正しくて誰が間違っているかを議論するより、まずは折衷案（折中的办法）を考えたほうがいいよ。」平行線の議論を前に進める建設的なフレーズです。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('说到底，咱们的出发点是一致的，都是为了把事情做好。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Finding Common Ground</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">说到底，咱们的出发点是一致的，都是为了把事情做好。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Shuō dàodǐ, zánmen de chūfādiǎn shì yízhì de, dōu shì wèile bǎ shìqing zuò hǎo.</p>
              <p class="text-xs text-neutral-600">「突き詰めれば、私たちの出発点（目的）は一致しています、どちらも物事をうまくやり遂げるためですから。」議論の場を丸く収める温かい締めくくり表現です。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：論理的な議論・反論で差がつく重要表現（「未免 / 固然…但… / 换句话说」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 控えめな指摘・評価を表す「未免 (wèimiǎn / いささか〜すぎる・どうしても〜のきらいがある)」</h4>
              <p class="text-neutral-600">
                相手のやり方や見解に対して「ちょっと行き過ぎではないか・少し極端ではないか」と角を立てずに指摘するときに使う非常に上品な副詞です。後ろに <code class="bg-neutral-100 px-1 rounded">太 / 有点儿</code> を伴うのが定番です。<br>
                ・<code class="bg-neutral-100 px-1 rounded">仅仅因为一次失误就全盘否定他的努力，未免太武断了。</code>（たった一度のミスだけで彼の努力を全面否定するのは、いささか独断的すぎるよ）<br>
                ・<code class="bg-neutral-100 px-1 rounded">现在就下结论，未免有点儿操之过急。</code>（今すぐ結論を下すのは、少し焦りすぎのきらいがあるね）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 高度な譲歩「固然…，但… (gùrán…, dàn…)」と、論点整理の「换句话说 (huàn jù huà shuō)」</h4>
              <p class="text-neutral-600">
                ・<strong>固然…，但…（確かに〜ではあるが、しかし…）：</strong>口語の「虽然…，但…」よりも議論・評論にふさわしい知的な響きを持ち、「前件の事実は疑いようがないと認めた上で、より重要な後件を主張する」ときに使います。<br>
                例：<code class="bg-neutral-100 px-1 rounded">效率固然重要，但产品的质量才是根本。</code>（効率も確かに重要だが、製品の品質こそが根本だ）<br>
                ・<strong>换句话说（言い換えれば・つまり別の表現をすると）：</strong>議論が複雑になったとき、自分の主張や相手の意図を分かりやすく言い換えて整理する定番のつなぎ表現です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">换句话说，我们不仅要追求速度，更要注重可持续性。</code>（言い換えれば、私たちはスピードを追求するだけでなく、持続可能性も重視しなければならないのです）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：リモートワークと出社勤務のバランスを巡る意見交換（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('我觉得远程办公能省下不少通勤时间，工作效率明显更高，完全没必要每天去公司。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">同僚A（完全リモート賛成派の意見）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Wǒ juéde yuǎnchéng bàngōng néng shěngxià bùshǎo tōngqín shíjiān, gōngzuò xiàolǜ míngxiǎn gèng gāo, wánquán méi bìyào měitiān qù gōngsī.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">我觉得远程办公能省下不少通勤时间，工作效率明显更高，完全没必要每天去公司。</p>
                <p class="text-xs text-neutral-500">リモートワークなら通勤時間をかなり節約できるし、仕事の効率も明らかに上がるから、毎日会社に行く必要は全くないと思うよ。</p>
              </div>
            </div>

            <div onclick="speak('你说的很有道理，远程办公固然灵活方便，但如果完全取消线下见面，团队沟通未免会变得有些生疏。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「你说的很有道理」＋「固然…但…」＋「未免」！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Nǐ shuō de hěn yǒu dàolǐ, yuǎnchéng bàngōng gùrán línghuó fāngbiàn, dàn rúguǒ wánquán qǔxiāo xiànxià jiànmiàn, tuánduì gōutōng wèimiǎn huì biànde yǒuxiē shēngshū.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">你说的很有道理，远程办公固然灵活方便，但如果完全取消线下见面，团队沟通未免会变得有些生疏。</p>
                <p class="text-xs text-neutral-500">おっしゃることはもっともで、リモートワークは確かに柔軟で便利だけれど、もし対面で会うのを完全にやめてしまったら、チームのコミュニケーションがいささか疎遠になってしまうきらいがあるよね。</p>
              </div>
            </div>

            <div onclick="speak('换句话说，你更倾向于线上线下结合的混合办公模式？')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">同僚A（「换句话说」で相手の意図を確認！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Huàn jù huà shuō, nǐ gèng qīngxiàng yú xiànshàng xiànxià jiéhé de hùnhé bàngōng móshì?</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">换句话说，你更倾向于线上线下结合的混合办公模式？</p>
                <p class="text-xs text-neutral-500">言い換えれば、君はオンラインとオフラインを組み合わせたハイブリッド勤務のほうが望ましいと考えているんだね？</p>
              </div>
            </div>

            <div onclick="speak('没错！每周集中两天在公司头脑风暴，其余时间居家处理各自的任务，这样既能保证效率，又能兼顾协作。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（折衷案でスマートに合意！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Méicuò! Měi zhōu jízhōng liǎng tiān zài gōngsī tóunǎo fēngbào, qíyú shíjiān jūjiā chǔlǐ gèzì de rènwu, zhèyàng jì néng bǎozhèng xiàolǜ, yòu néng jiāngù xiézuò.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">没错！每周集中两天在公司头脑风暴，其余时间居家处理各自的任务，这样既能保证效率，又能兼顾协作。</p>
                <p class="text-xs text-neutral-500">その通り！毎週2日間会社に集まってブレストをして、残りの時間は在宅で各自のタスクを進めれば、効率も保証できるし、連携も両立できるからね。</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 52 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. シーン語彙：折衷案・妥協点</span>
            <p class="font-medium text-neutral-900">「まずは折衷案を考えたほうがいいよ（不如先想个[ ]的办法）」の空欄に入る形容詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 折中 (zhézhōng) は双方の主張の間を取る「折衷の・妥協点を見出す」を表す議論の必須単語です。', '不正解！ 武断 (wǔduàn) は根拠なく決めつける「独断的だ」という意味です。', '不如先想个折中的办法')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 折中 (zhézhōng)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 折中 (zhézhōng) は双方の主張の間を取る「折衷の・妥協点を見出す」を表す議論の必須単語です。', '不正解！ 武断 (wǔduàn) は根拠なく決めつける「独断的だ」という意味です。', '不如先想个折中的办法')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 武断 (wǔduàn)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：検討の余地がある</span>
            <p class="font-medium text-neutral-900">「具体的な実行面ではまだ検討の余地があります（在具体执行上还有待商[ ]）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>还有待商</span>
              <span onclick="revealAnswer(2, 'què (榷)', '有待商榷')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：別の角度から見る</span>
            <p class="font-medium text-neutral-900">「別の角度から見てみると（换个[ ]来看的话）」の空欄2文字（jiǎodù）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['角度'], '换个角度来看')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：控えめな指摘・評価</span>
            <p class="font-medium text-neutral-900">「たった一度のミスだけで彼の努力を全面否定するのは、いささか独断的すぎるよ（仅仅因为一次失误就全盘否定他的努力，[ ]太武断了）」の空欄に入る副詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 未免 (wèimiǎn) は相手の意見や行動に対し「いささか〜すぎる・少し〜のきらいがある」とやんわり指摘する副詞です。', '不正解！ 固然 は「確かに〜ではあるが」と前件を認める譲歩の接続詞です。', '未免太武断了')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 未免 (wèimiǎn)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 未免 (wèimiǎn) は相手の意見や行動に対し「いささか〜すぎる・少し〜のきらいがある」とやんわり指摘する副詞です。', '不正解！ 固然 は「確かに〜ではあるが」と前件を認める譲歩の接続詞です。', '未免太武断了')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 固然 (gùrán)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「効率も確かに重要だが、製品の品質こそが根本だ。」のフルフレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '效率固然重要，但产品的质量才是根本。', '效率固然重要，但产品的质量才是根本。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 52 Special • Introspective Mandopop Classic
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 林俊杰（JJ Lin）『不为谁而作的歌』に学ぶ譲歩の「就算」と「终于」のニュアンス
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              視点を変えて世界や他者と向き合う深いメッセージを込めた名曲から、心に響く表現を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">不为谁而作的歌 (Bú Wèi Shéi Ér Zuò de Gē / Twilight)</h4>
                <p class="text-xs text-neutral-500">原唱：林俊杰 (JJ Lin)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『不为谁而作的歌』と異なる視点への共感】</strong><br>
              2015年に林俊杰が発表し、台湾のグラミー賞と称される金曲奨で最優秀作曲賞などを受賞した名曲。特定の誰かのためではなく、日々の中で見えない誰かの支えにふと気づく瞬間を壮大なメロディで描き、相手の立場に立って考えることの大切さを静かに問いかけます。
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
                  <span class="font-bold text-lg text-rose-950">梦为努力浇了水，爱在背后往前推</span>
                  <button onclick="speak('梦为努力浇了水，爱在背后往前推')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 pinyin-text font-medium">Mèng wèi nǔlì jiāo le shuǐ, ài zài bèihòu wǎng qián tuī</p>
                <p class="text-neutral-700 font-medium">夢が努力に水を注ぎ、愛が後ろから前へと背中を押してくれる</p>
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
                  <span class="font-bold text-neutral-900">対象・利益を示す介詞「为 (wèi)」と方向を表す介詞「往 + 方向 + 动词」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  前半の <code class="bg-neutral-200 px-1 rounded">为努力浇了水</code>（努力のために水を注いだ）では、介詞 <code class="bg-neutral-200 px-1 rounded">为</code> が動作の恩恵を受ける対象を表しています（議論でも「<code class="bg-neutral-200 px-1 rounded">为团队着想</code>＝チームのために考える」のように頻出します）。また、後半の <code class="bg-neutral-200 px-1 rounded">往前推</code> の <code class="bg-neutral-200 px-1 rounded">往 + 方向</code> は「前へ向かって押す」という動作の向きを簡潔に示す便利な語順です。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
