const day66Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="compass" class="w-3.5 h-3.5"></i>
            <span>Day 66 Executive Mastery (Week 10 • Day 3)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 66: 採用面接・キャリア戦略・強みの言語化＆自己PR攻略 ＆ 重要表現（脱颖而出 / 独当一面 / 短板）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Interviews, Personal Branding &amp; Career Architecture:</strong>
              <span class="ml-1 text-neutral-300">
                外資・グローバル企業の採用面接や評価面談で決定的な印象を残す「差別化された強みの言語化・数値に基づく実績アピール（STAR法）・自立して任せられる力の提示・弱点の建設的な伝え方・中長期のキャリアビジョン・逆質問」まで、ワンランク上の自己PR中国語をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：面接・強みの言語化＆キャリア設計編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            他の候補者との差別化から、ゼロイチの実績提示、一人前の当事者意識、弱みと改善プロセスのセット回答、3〜5年後のキャリア軸、評価基準を尋ねる逆質問まで、本番でそのまま使える6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('我最大的优势在于具备跨文化视野和执行力，这让我在同类候选人中能够脱颖而出。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Differentiation &amp; Core Edge (脱颖而出)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我最大的优势在于具备跨文化视野和执行力，这让我在同类候选人中能够脱颖而出。</p>
              <p class="text-xs text-rose-600 font-medium">Wǒ zuì dà de yōushì zàiyú jùbèi kuàwénhuà shìyě hé zhíxínglì, zhè ràng wǒ zài tónglèi hòuxuǎnrén zhōng nénggòu tuōyǐng-érchū.</p>
              <p class="text-xs text-neutral-600">「私の最大の強みは異文化の視野（跨文化视野）と実行力を備えている点にあり、これにより同種の候補者の中で頭一つ抜け出す（脱颖而出）ことができます。」</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('在上一段工作经历中，我从零到一搭建了自动化流程，帮团队把整体效率提升了百分之四十。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">0-to-1 Impact &amp; Metrics (从零到一)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">在上一段工作经历中，我从零到一搭建了自动化流程，帮团队把整体效率提升了百分之四十。</p>
              <p class="text-xs text-rose-600 font-medium">Zài shàng yí duàn gōngzuò jīnglì zhōng, wǒ cóng líng dào yī dājiàn le zìdònghuà liúchéng, bāng tuánduì bǎ zhěngtǐ xiàolǜ tíshēng le bǎifēnzhī sìshí.</p>
              <p class="text-xs text-neutral-600">「前職ではゼロからイチで自動化フローを構築し（从零到一搭建）、チームの全体効率を40%向上させました。」定性評価を数値で裏付ける王道の自己PRです。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('经过两年的项目历练，我现在已经能够在跨部门协调和风险管控方面独当一面。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Ownership &amp; Readiness (独当一面)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">经过两年的项目历练，我现在已经能够在跨部门协调和风险管控方面独当一面。</p>
              <p class="text-xs text-rose-600 font-medium">Jīngguò liǎng nián de xiàngmù lìliàn, wǒ xiànzài yǐjīng nénggòu zài kuàbùmén xiétiáo hé fēngxiǎn guǎnkòng fāngmiàn dúdāng-yímiàn.</p>
              <p class="text-xs text-neutral-600">「2年間のプロジェクト経験（历练）を経て、現在は部門横断の調整（跨部门协调）とリスク管理において、一人で責任を持って任せられる（独当一面）ようになりました。」</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('如果说我目前还有什么短板，那就是有时过于追求细节；为此我一直在通过复盘和排优先级来不断弥补。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Weakness &amp; Growth Loop (短板 / 复盘)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">如果说我目前还有什么短板，那就是有时过于追求细节；为此我一直在通过复盘和排优先级来不断弥补。</p>
              <p class="text-xs text-rose-600 font-medium">Rúguǒ shuō wǒ mùqián hái yǒu shénme duǎnbǎn, nà jiùshì yǒushí guòyú zhuīqiú xìjié; wèicǐ wǒ yìzhí zài tōngguò fùpán hé pái yōuxiānjí lái búduàn míbǔ.</p>
              <p class="text-xs text-neutral-600">「現在まだ課題（短板）があるとすれば、時に細部を追求しすぎることです。そのため振り返り（复盘）と優先順位付け（排优先级）を通じて絶えず補うようにしています。」</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('未来三到五年，我计划在这个领域持续深耕，逐步成长为兼顾技术理解与商业视角的复合型人才。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Long-Term Career Vision (深耕)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">未来三到五年，我计划在这个领域持续深耕，逐步成长为兼顾技术理解与商业视角的复合型人才。</p>
              <p class="text-xs text-rose-600 font-medium">Wèilái sān dào wǔ nián, wǒ jìhuà zài zhè ge lǐngyù chíxù shēngēng, zhúbù chéngzhǎng wéi jiāngù jìshù lǐjiě yǔ shāngyè shìjiǎo de fùhéxíng réncái.</p>
              <p class="text-xs text-neutral-600">「今後3〜5年は、この分野を深く掘り下げ続け（持续深耕）、技術理解とビジネス視点を兼ね備えたクロスファンクショナル人材（复合型人才）へ着実に成長する計画です。」</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('请问如果我有幸加入团队，贵公司会如何衡量我在入职前九十天内的工作表现？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">High-Impact Reverse Question</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">请问如果我有幸加入团队，贵公司会如何衡量我在入职前九十天内的工作表现？</p>
              <p class="text-xs text-rose-600 font-medium">Qǐngwèn rúguǒ wǒ yǒuxìng jiārù tuánduì, guì gōngsī huì rúhé héngliáng wǒ zài rùzhí qián jiǔshí tiān nèi de gōngzuò biǎoxiàn?</p>
              <p class="text-xs text-neutral-600">「もし幸運にもチームに加われるとしたら、御社では入社後90日間の私のパフォーマンスをどのように評価（衡量）されますか？」入社意欲と成果志向を同時に伝える最強の逆質問です。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：評価面談・面接で圧倒的信頼を生む重要表現（「脱颖而出 / 独当一面 / 短板」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 才能が際立つ「脱颖而出 (tuōyǐng-érchū)」と、独り立ちの「独当一面 (dúdāng-yímiàn)」</h4>
              <p class="text-neutral-600">
                ・<strong>脱颖而出（多くの人の中で才能が際立って現れる）：</strong>『史記』の「毛遂自薦」の故事（袋の中の錐の穂先が自然と外に突き出る）に由来する成語。単なる自慢ではなく、「能力・実績によって際立つ」と洗練されたトーンで語れます。<br>
                ・<strong>独当一面（一人で一つの局面・領域を責任を持って担う）：</strong>面接官が最も重視する「即戦力・自走力」を一言で表すキラーフレーズです（発音注意：「当」は第1声の <code class="bg-neutral-100 px-1 rounded">dāng</code>）。<br>
                例：<code class="bg-neutral-100 px-1 rounded">她入职不到一年，就已经能独立对接海外客户、独当一面了。</code>（彼女は入社1年未満で、すでに海外顧客と単独でやり取りし、一人前に任せられるようになった）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 強み・弱みの鉄板メタファー「短板 (duǎnbǎn)」と成長習慣の「复盘 (fùpán)」</h4>
              <p class="text-neutral-600">
                ・<strong>短板（弱点・ボトルネックになる短い板）：</strong>木桶の水の量は一番短い板の高さで決まるという「木桶効果（木桶效应）」に由来する現代ビジネス語です。対語は強みを表す <code class="bg-neutral-100 px-1 rounded">长板 (chángbǎn)</code>。面接では <code class="bg-neutral-100 px-1 rounded">补齐短板</code>（弱点を補う）と <code class="bg-neutral-100 px-1 rounded">发挥长板</code>（強みを伸ばす）を使い分けると非常にスマートです。<br>
                ・<strong>复盘（振り返り・ポストモーテム）：</strong>もともとは囲碁で対局後に手順を再現・検証する言葉。プロジェクト後や週次の振り返りに必ず使われる頻出語です（例：<code class="bg-neutral-100 px-1 rounded">每次项目结束后我们都会及时复盘</code>＝案件終了のたびに適時振り返りを行う）。
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：最終役員面接「強み・弱み・3年後のキャリアビジョン」（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">

            <div onclick="speak('请简要介绍一下，在众多候选人中，您认为自己最核心的竞争力是什么？')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">面接官（他の候補者との決定的な差別化ポイントを確認！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Qǐng jiǎnyào jièshào yíxià, zài zhòngduō hòuxuǎnrén zhōng, nín rènwéi zìjǐ zuì héxīn de jìngzhēnglì shì shénme?</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">请简要介绍一下，在众多候选人中，您认为自己最核心的竞争力是什么？</p>
                <p class="text-xs text-neutral-500">簡単にご紹介いただけますか。多くの候補者の中で、ご自身の最も核心的な競争力（核心竞争力）は何だとお考えですか？</p>
              </div>
            </div>

            <div onclick="speak('我的核心竞争力在于兼具业务统筹与落地执行能力。上家公司我曾主导新项目，不仅能独当一面推进跨部门协作，还帮团队节省了三成成本。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「在于兼具……」＋「独当一面」＋定量成果で即答！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Wǒ de héxīn jìngzhēnglì zàiyú jiānjù yèwù tǒngchóu yǔ luòdì zhíxíng nénglì. Shàng jiā gōngsī wǒ céng zhǔdǎo xīn xiàngmù, bùjǐn néng dúdāng-yímiàn tuījìn kuàbùmén xiézuò, hái bāng tuánduì jiéshěng le sānchéng chéngběn.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">我的核心竞争力在于兼具业务统筹与落地执行能力。上家公司我曾主导新项目，不仅能独当一面推进跨部门协作，还帮团队节省了三成成本。</p>
                <p class="text-xs text-neutral-500">私の核心的な強みは、業務の全体統括力（业务统筹）と実行・定着力を兼ね備えている点にあります。前職では新規案件を主導し、部門横断の連携を一人でやり切っただけでなく、チームのコストを3割削減しました。</p>
              </div>
            </div>

            <div onclick="speak('听起来履历很扎实！那您觉得自己目前还有哪些短板，以及未来三年有什么职业规划？')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">面接官（自己認識の深さ「短板」と中長期の「职业规划」を質問！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Tīng qǐlái lǚlì hěn zhāshi! Nà nín juéde zìjǐ mùqián hái yǒu nǎxiē duǎnbǎn, yǐjí wèilái sān nián yǒu shénme zhíyè guīhuà?</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">听起来履历很扎实！那您觉得自己目前还有哪些短板，以及未来三年有什么职业规划？</p>
                <p class="text-xs text-neutral-500">とても確かな経歴（履历很扎实）ですね！ではご自身で現在まだどのような弱点（短板）があるとお感じか、そして今後3年間のキャリアプラン（职业规划）を教えてください。</p>
              </div>
            </div>

            <div onclick="speak('我在大型团队管理上经验还需积累，所以平时会定期复盘不断补齐短板。长期来看，我希望在这个赛道深耕，成长为能带队破局的复合型人才。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「补齐短板」＋「赛道深耕」＋「带队破局」で格調高く締めくくる！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Wǒ zài dàxíng tuánduì guǎnlǐ shàng jīngyàn hái xū jīlěi, suǒyǐ píngshí huì dìngqī fùpán búduàn bǔqí duǎnbǎn. Chángqī lái kàn, wǒ xīwàng zài zhè ge sàidào shēngēng, chéngzhǎng wéi néng dàiduì pòjú de fùhéxíng réncái.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">我在大型团队管理上经验还需积累，所以平时会定期复盘不断补齐短板。长期来看，我希望在这个赛道深耕，成长为能带队破局的复合型人才。</p>
                <p class="text-xs text-neutral-500">大規模チームのマネジメント経験はまだ蓄積が必要ですので、普段から定期的に振り返り（复盘）を行い、着実に弱点を補っています。長期的にはこの領域（赛道）を掘り下げ、チームを率いて局面を打開できる（带队破局）複合型人材へ成長したいと考えています。</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 66 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. キャリア成語：多くの候補者の中で際立つ</span>
            <p class="font-medium text-neutral-900">「これにより同種の候補者の中で頭一つ抜け出すことができます（这让我在同类候选人中能够[ ]）」の空欄に入る四字熟語は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 脱颖而出 (tuōyǐng-érchū) は多くの人の中で才能や実績が際立って表れることを表す、自己PRの定番成語です。', '不正解！ 画蛇添足 (huàshé-tiānzú) は「余計なことをしてかえって台無しにする（蛇足）」という意味です。', '这让我在同类候选人中能够脱颖而出')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 脱颖而出 (tuōyǐng-érchū)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 脱颖而出 (tuōyǐng-érchū) は多くの人の中で才能や実績が際立って表れることを表す、自己PRの定番成語です。', '不正解！ 画蛇添足 (huàshé-tiānzú) は「余計なことをしてかえって台無しにする（蛇足）」という意味です。', '这让我在同类候选人中能够脱颖而出')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 画蛇添足 (huàshé-tiānzú)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：一人で責任を持って任せられる</span>
            <p class="font-medium text-neutral-900">「現在は部門横断の調整において一人前に任せられるようになりました（我现在已经能够在跨部门协调方面独[ ]一面）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>我现在已经能够在跨部门协调方面独</span>
              <span onclick="revealAnswer(2, 'dāng (当)', '我现在已经能够在跨部门协调方面独当一面')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>一面</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：弱点・課題（木桶の短い板）</span>
            <p class="font-medium text-neutral-900">「もし現在まだ何か弱点があるとすれば…（如果说我目前还有什么[ ]）」の空欄2文字（duǎnbǎn）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['短板'], '如果说我目前还有什么短板')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：腰を据えて専門領域を深掘りする</span>
            <p class="font-medium text-neutral-900">「今後3〜5年は、この分野を深く掘り下げ続ける計画です（未来三到五年，我计划在这个领域持续[ ]）」の空欄に入る動詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 深耕 (shēngēng) は「土地を深く耕す」から転じて、特定業界や専門分野で腰を据えて専門性を極めることを意味する頻出ビジネス語です。', '不正解！ 敷衍 (fūyǎn) は「いい加減に済ます・お茶を濁す」という意味のネガティブな動詞です。', '未来三到五年，我计划在这个领域持续深耕')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 深耕 (shēngēng)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 深耕 (shēngēng) は「土地を深く耕す」から転じて、特定業界や専門分野で腰を据えて専門性を極めることを意味する頻出ビジネス語です。', '不正解！ 敷衍 (fūyǎn) は「いい加減に済ます・お茶を濁す」という意味のネガティブな動詞です。', '未来三到五年，我计划在这个领域持续深耕')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 敷衍 (fūyǎn)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「もし幸運にもチームに加われるとしたら、御社では入社後90日間の私のパフォーマンスをどのように評価されますか？」の中国語フレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '请问如果我有幸加入团队，贵公司会如何衡量我在入职前九十天内的工作表现？', '请问如果我有幸加入团队，贵公司会如何衡量我在入职前九十天内的工作表现？')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 66 Special • Fierce Rock Anthem of Ambition
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. GALA『追梦赤子心』に学ぶ方向表現「向前跑」と状態描写「迎着（〜に正面から立ち向かって）」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              大きなキャリアチェンジや挑戦の場面で胸に火をつける現代中国ロックの名曲から、逆風に負けない強い語感を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">追梦赤子心 (Zhuīmèng Chìzǐxīn / Chase Your Dream)</h4>
                <p class="text-xs text-neutral-500">原唱：GALA ／ 词曲：苏朵</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『追梦赤子心』と「赤子之心」の意味】</strong><br>
              北京発のインディーロックバンド GALA が2011年に発表し、映画主題歌やオーディション番組を通じて世代を超えて愛される熱狂的な応援歌。タイトルの「赤子心」は純粋で汚れのない情熱や初心を意味し、自分の目標に向かって泥臭くても走り続ける姿勢が、転職や起業・進学に挑む多くの人々のテーマソングになっています。（※歌詞全文はGoogle検索で「GALA 追梦赤子心 歌词」と検索してご確認ください）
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
                  <span class="font-bold text-lg text-rose-950">向前跑，迎着冷眼和嘲笑</span>
                  <button onclick="speak('向前跑，迎着冷眼和嘲笑')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 font-medium">Xiàng qián pǎo, yíngzhe lěngyǎn hé cháoxiào</p>
                <p class="text-neutral-700 font-medium">前へ走れ、冷たい視線や嘲笑にも正面から立ち向かいながら</p>
                <p class="text-[11px] text-neutral-400 pt-1">出典：GALA『追梦赤子心』</p>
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
                  <span class="font-bold text-neutral-900">困難に正面から向き合う「迎着……（〜を迎え撃ちながら）」と「不忘初心」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  動詞 <code class="bg-neutral-200 px-1 rounded">迎 (yíng)</code> に持続を表す <code class="bg-neutral-200 px-1 rounded">着</code> を添えた <code class="bg-neutral-200 px-1 rounded">迎着……</code> は、「（風・朝日・逆境・視線などに）正面から向き合いながら」という躍動感ある表現です（例：<code class="bg-neutral-200 px-1 rounded">迎难而上</code>＝困難に立ち向かって前進する、という四字熟語は面接の志望動機・困難克服エピソードでも大人気です）。さらにタイトルの「赤子心」のニュアンスをビジネス面接で表現するときは <code class="bg-neutral-200 px-1 rounded">保持初心</code>（初心を保ち続ける）と言い換えると、非常に品格ある表現になります。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
