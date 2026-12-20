const day64Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="briefcase" class="w-3.5 h-3.5"></i>
            <span>Day 64 Executive Mastery (Week 10 • Day 1)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 64: グローバルビジネス交渉・プロジェクト推進＆リスク管理攻略 ＆ 重要表現（权衡 / 落实 / 当务之急）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Global Negotiation, Trade-Offs &amp; Project Execution:</strong>
              <span class="ml-1 text-neutral-300">
                Week 10 の開幕は、多国籍ビジネスや案件推進で決定的な差がつく「優先順位の明確化・遅延リスクの早期共有・QCD（コスト／品質／納期）のトレードオフ調整・条件交渉・アクションの落とし込み」まで、信頼を勝ち取るプロフェッショナルな中国語をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：案件推進・交渉＆合意形成編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            スコープの切り分けから、遅延リスクのエスカレーション、QCDの比較検討、価格・支払条件の交渉、会議後のタスク確定まで、現場で即戦力になる6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('目前时间比较紧，当务之急是先锁定核心需求，非关键功能可以放到下一期。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Scope Prioritization (当务之急)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">目前时间比较紧，当务之急是先锁定核心需求，非关键功能可以放到下一期。</p>
              <p class="text-xs text-rose-600 font-medium">Mùqián shíjiān bǐjiào jǐn, dāngwùzhījí shì xiān suǒdìng héxīn xūqiú, fēi guānjiàn gōngnéng kěyǐ fàng dào xià yì qī.</p>
              <p class="text-xs text-neutral-600">「現在スケジュールがかなりタイトなので、最優先事項（当务之急）はまずコア要件を確定させる（锁定核心需求）ことで、重要度の低い機能は次のフェーズ（下一期）に回せます。」</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('这个环节存在延期风险，我建议提前准备备用方案，以免影响整体上线节点。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Risk Escalation &amp; Contingency</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">这个环节存在延期风险，我建议提前准备备用方案，以免影响整体上线节点。</p>
              <p class="text-xs text-rose-600 font-medium">Zhè ge huánjié cúnzài yánqī fēngxiǎn, wǒ jiànyì tíqián zhǔnbèi bèiyòng fāng'àn, yǐmiǎn yǐngxiǎng zhěngtǐ shàngxiàn jiédiǎn.</p>
              <p class="text-xs text-neutral-600">「この工程には遅延リスクがあるため、全体のリリース予定日（上线节点）に影響が出ないよう、事前にバックアップ案（备用方案）を準備しておくことを提案します。」</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('在成本、质量和交付周期之间，我们需要权衡利弊，找出最符合商业目标的方案。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Weighing Trade-Offs (权衡利弊)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">在成本、质量和交付周期之间，我们需要权衡利弊，找出最符合商业目标的方案。</p>
              <p class="text-xs text-rose-600 font-medium">Zài chéngběn, zhìliàng hé jiāofù zhōuqī zhījiān, wǒmen xūyào quánhéng lìbì, zhǎochū zuì fúhé shāngyè mùbiāo de fāng'àn.</p>
              <p class="text-xs text-neutral-600">「コスト・品質・納期（交付周期）の間でメリットとデメリットを比較検討し（权衡利弊）、ビジネス目標に最も合致する案を見つけ出す必要があります。」</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('如果贵方能适当调整付款节奏，我们在报价上还可以争取一定的灵活空间。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Win-Win Negotiation Terms</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">如果贵方能适当调整付款节奏，我们在报价上还可以争取一定的灵活空间。</p>
              <p class="text-xs text-rose-600 font-medium">Rúguǒ guìfāng néng shìdàng tiáozhěng fùkuǎn jiézòu, wǒmen zài bàojià shàng hái kěyǐ zhēngqǔ yídìng de línghuó kōngjiān.</p>
              <p class="text-xs text-neutral-600">「もし貴社でお支払いスケジュール（付款节奏）を適度に調整していただけるなら、見積価格（报价）の面でも一定の柔軟な余地を確保できるよう調整します。」</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('今天的会议结论非常明确，接下来要尽快把每项行动任务落实到具体负责人。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Execution &amp; Ownership (落实)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">今天的会议结论非常明确，接下来要尽快把每项行动任务落实到具体负责人。</p>
              <p class="text-xs text-rose-600 font-medium">Jīntiān de huìyì jiélùn fēicháng míngquè, jiēxiàlái yào jǐnkuài bǎ měi xiàng xíngdòng rènwu luòshí dào jùtǐ fùzérén.</p>
              <p class="text-xs text-neutral-600">「本日の会議の結論は非常に明確ですので、次は速やかに各アクションアイテムを具体的な担当者へ割り当てて実行に移しましょう（落实到具体负责人）。」</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('这个需求我们完全理解，但要想按期保质完成，还需要贵团队尽快提供关键数据。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Constructive Boundary &amp; Dependencies</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">这个需求我们完全理解，但要想按期保质完成，还需要贵团队尽快提供关键数据。</p>
              <p class="text-xs text-rose-600 font-medium">Zhè ge xūqiú wǒmen wánquán lǐjiě, dàn yào xiǎng ànqī bǎozhì wánchéng, hái xūyào guì tuánduì jǐnkuài tígōng guānjiàn shùjù.</p>
              <p class="text-xs text-neutral-600">「このご要望は十分に理解しておりますが、期限通りかつ品質を保って（按期保质）完了させるには、貴チームから至急重要データをご提供いただく必要があります。」</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：エグゼクティブ水準の重要表現（「权衡 / 落实 / 当务之急」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① トレードオフを見極める「权衡 (quánhéng)」と、最優先事項の「当务之急 (dāngwùzhījí)」</h4>
              <p class="text-neutral-600">
                ・<strong>权衡（天秤にかけて比較・衡量する）：</strong>「权」は分銅、「衡」は秤の竿を意味し、複数の制約条件を比較して最適解を選ぶ場面で欠かせない動詞です。定番の結びつきは <code class="bg-neutral-100 px-1 rounded">权衡利弊</code>（利害得失を比較検討する）や <code class="bg-neutral-100 px-1 rounded">经过反复权衡</code>（何度も比較検討した末に）。<br>
                ・<strong>当务之急（当面の急務・最優先で取り組むべき課題）：</strong><code class="bg-neutral-100 px-1 rounded">目前/眼下的当务之急是……</code> の形で用いると、冷静かつ論理的に会議の論点を1点に絞り込めます。<br>
                例：<code class="bg-neutral-100 px-1 rounded">眼下的当务之急是先排查故障原因，再向客户同步最新进展。</code>（目下の最優先事項は、まず障害原因を特定し、それから顧客に最新進捗を共有することだ）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 計画を実行に落とし込む万能動詞「落实 (luòshí)」</h4>
              <p class="text-neutral-600">
                「アイデアや方針を机上の空論にせず、着実に実行・定着させる」ことを表すビジネス中国語の最重要キーワードです。<br>
                ・<code class="bg-neutral-100 px-1 rounded">落实到人</code>（担当者レベルまで明確に落とし込む）<br>
                ・<code class="bg-neutral-100 px-1 rounded">落实细节</code>（細部を詰め切る・具体化する）<br>
                ・<code class="bg-neutral-100 px-1 rounded">这项政策已经正式落实下来了。</code>（この方針はすでに正式に実行へ移された）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：リリース直前の仕様追加＆納期調整ミーティング（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">

            <div onclick="speak('下个月就要正式上线了，但新加的定制功能工作量很大，咱们能保证同时如期交付吗？')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">関係者（「如期交付」の可否をストレートに確認！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Xià ge yuè jiù yào zhèngshì shàngxiàn le, dàn xīnjiā de dìngzhì gōngnéng gōngzuòliàng hěn dà, zánmen néng bǎozhèng tóngshí rúqī jiāofù ma?</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">下个月就要正式上线了，但新加的定制功能工作量很大，咱们能保证同时如期交付吗？</p>
                <p class="text-xs text-neutral-500">来月には正式リリースですが、新しく追加されたカスタム機能の工数（工作量）がかなり大きいので、同時に期日通り納品（如期交付）できると保証できますか？</p>
              </div>
            </div>

            <div onclick="speak('坦白说，如果所有需求都挤在一起，质量风险会比较高。咱们需要权衡利弊，当务之急是先保住核心版本按期上线。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「权衡利弊」＋「当务之急」でリスクを率直に提示！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Tǎnbái shuō, rúguǒ suǒyǒu xūqiú dōu jǐ zài yìqǐ, zhìliàng fēngxiǎn huì bǐjiào gāo. Zánmen xūyào quánhéng lìbì, dāngwùzhījí shì xiān bǎozhù héxīn bǎnběn ànqī shàngxiàn.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">坦白说，如果所有需求都挤在一起，质量风险会比较高。咱们需要权衡利弊，当务之急是先保住核心版本按期上线。</p>
                <p class="text-xs text-neutral-500">率直に申し上げますと、すべての要件を一度に詰め込むと品質リスクがかなり高まります。得失を比較検討する必要があり、最優先事項はまずコアバージョンを期日通りにリリースすることです。</p>
              </div>
            </div>

            <div onclick="speak('有道理，我们也不希望为了赶进度牺牲用户体验。那您建议定制功能怎么安排比较妥当？')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">関係者（リスクを理解し、代替案を打診！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Yǒu dàolǐ, wǒmen yě bù xīwàng wèile gǎn jìndù xīshēng yònghù tǐyàn. Nà nín jiànyì dìngzhì gōngnéng zěnme ānpái bǐjiào tuǒdang?</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">有道理，我们也不希望为了赶进度牺牲用户体验。那您建议定制功能怎么安排比较妥当？</p>
                <p class="text-xs text-neutral-500">おっしゃる通りですね、我々もスケジュールに追われてユーザー体験（用户体验）を犠牲にはしたくありません。ではカスタム機能はどのように調整するのが妥当とお考えですか？</p>
              </div>
            </div>

            <div onclick="speak('我们可以分阶段交付：一期先把主流程跑通，二期再补齐定制模块。会后我马上把里程碑和分工落实下来发您确认。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「分阶段交付」＋「里程碑」＋「落实」で合意形成！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Wǒmen kěyǐ fēn jiēduàn jiāofù: yì qī xiān bǎ zhǔ liúchéng pǎotōng, èr qī zài bǔqí dìngzhì mókuài. Huìhòu wǒ mǎshàng bǎ lǐchéngbēi hé fēngōng luòshí xiàlái fā nín quèrèn.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">我们可以分阶段交付：一期先把主流程跑通，二期再补齐定制模块。会后我马上把里程碑和分工落实下来发您确认。</p>
                <p class="text-xs text-neutral-500">段階的な納品（分阶段交付）が可能です。フェーズ1でまず主要フローを稼働させ、フェーズ2でカスタムモジュールを揃えます。会議後にすぐマイルストーン（里程碑）と役割分担を具体化してご確認用にお送りします。</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 64 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. ビジネス語彙：当面の急務・最優先事項</span>
            <p class="font-medium text-neutral-900">「現在スケジュールがタイトなので、最優先事項はまずコア要件を確定させることだ（目前时间比较紧，[ ]是先锁定核心需求）」の空欄に入る四字熟語は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 当务之急 (dāngwùzhījí) は「今すぐ取り組むべき最優先課題」を指す知的な定番表現です。', '不正解！ 微不足道 (wēibùzúdào) は「取るに足らない・極めて小さい」という意味の四字熟語です。', '当务之急是先锁定核心需求')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 当务之急 (dāngwùzhījí)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 当务之急 (dāngwùzhījí) は「今すぐ取り組むべき最優先課題」を指す知的な定番表現です。', '不正解！ 微不足道 (wēibùzúdào) は「取るに足らない・極めて小さい」という意味の四字熟語です。', '当务之急是先锁定核心需求')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 微不足道 (wēibùzúdào)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：利害得失を比較検討する</span>
            <p class="font-medium text-neutral-900">「コスト・品質・納期の間でメリットとデメリットを比較検討する必要がある（我们需要权[ ]利弊，找出最合适的方案）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>我们需要权</span>
              <span onclick="revealAnswer(2, 'héng (衡)', '我们需要权衡利弊，找出最合适的方案')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>利弊，找出最合适的方案</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：確実に実行・定着させる</span>
            <p class="font-medium text-neutral-900">「速やかに各アクションアイテムを具体的な担当者へ割り当てて実行に移しましょう（尽快把每项任务[ ]到具体负责人）」の空欄2文字（luòshí）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['落实', '落實'], '把每项任务落实到具体负责人')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：期限通りかつ品質を保って</span>
            <p class="font-medium text-neutral-900">「このプロジェクトを期限通りかつ品質を保って完了させたい（我们希望[ ]完成这个项目）」の空欄に入る表現は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 按期保质 (ànqī bǎozhì) は「スケジュールを守り、かつ品質を保証する」という意味のプロフェッショナル定番表現です。', '不正解！ 半途而废 (bàntú-érfèi) は「途中で投げ出す」という意味の四字熟語です。', '我们希望按期保质完成这个项目')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 按期保质 (ànqī bǎozhì)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 按期保质 (ànqī bǎozhì) は「スケジュールを守り、かつ品質を保証する」という意味のプロフェッショナル定番表現です。', '不正解！ 半途而废 (bàntú-érfèi) は「途中で投げ出す」という意味の四字熟語です。', '我们希望按期保质完成这个项目')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 半途而废 (bàntú-érfèi)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「もし貴社でお支払いスケジュールを適度に調整していただけるなら、見積価格の面でも一定の柔軟な余地を確保できます。」の中国語フレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '如果贵方能适当调整付款节奏，我们在报价上还可以争取一定的灵活空间。', '如果贵方能适当调整付款节奏，我们在报价上还可以争取一定的灵活空间。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 64 Special • Rock Anthem of Determination
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 五月天（Mayday）『倔强』に学ぶ発音注意語「倔强 (juéjiàng)」と強調副詞「绝对」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              困難な交渉やプロジェクトを最後までやり抜くエネルギーをくれる中華圏ロックの金字塔から、発音の落とし穴と決意の表現を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">倔强 (Juéjiàng / Stubborn)</h4>
                <p class="text-xs text-neutral-500">原唱：五月天 (Mayday) ／ 词曲：阿信 (Ashin)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『倔强』と信念を貫く強さ】</strong><br>
              台湾を代表するロックバンド五月天（Mayday）の代表曲で、ボーカル阿信（アシン）が作詞・作曲を手がけた名曲。周囲の常識や逆風にも屈せず、自分の信じる道を真っ直ぐ握りしめ続ける姿を描いた歌詞は、挑戦するすべての人の背中を押し続けています。（※歌詞全文はGoogle検索で「五月天 倔强 歌词」と検索してご確認ください）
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
                  <span class="font-bold text-lg text-rose-950">我和我最后的倔强，握紧双手绝对不放</span>
                  <button onclick="speak('我和我最后的倔强，握紧双手绝对不放')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 font-medium">Wǒ hé wǒ zuìhòu de juéjiàng, wòjǐn shuāngshǒu juéduì bú fàng</p>
                <p class="text-neutral-700 font-medium">僕と僕の最後の意地（倔强）、両手を強く握りしめて絶対に離さない</p>
                <p class="text-[11px] text-neutral-400 pt-1">出典：五月天『倔强』</p>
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
                  <span class="font-bold text-neutral-900">HSK頻出の発音トラップ「倔强 (juéjiàng)」と結果補語「握紧」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  「强」は通常「強い」の意味では <code class="bg-neutral-200 px-1 rounded">qiáng</code>（第2声）ですが、「頑固・意地を張る・折れない心」を表す <code class="bg-neutral-200 px-1 rounded">倔强</code> では標準音で <code class="bg-neutral-200 px-1 rounded">jiàng</code>（第4声）と発音する有名な多音字です。また、<code class="bg-neutral-200 px-1 rounded">握紧</code>（固く握る）のように動詞＋<code class="bg-neutral-200 px-1 rounded">紧</code> の組み合わせは、<code class="bg-neutral-200 px-1 rounded">抓紧时间</code>（時間を無駄にせず急ぐ）のようにビジネスの現場でも大活躍する結果補語です。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
