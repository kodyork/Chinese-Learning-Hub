const day53Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="luggage" class="w-3.5 h-3.5"></i>
            <span>Day 53 Scene Mastery (Week 8 • Day 4)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 53: 旅行トラブル・ホテル・紛失物対応攻略 ＆ 重要表現（万一 / 务必 / 及时）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Week 8 Expressive Conversations & Native Nuances:</strong>
              <span class="ml-1 text-neutral-300">
                ホテルでの部屋交換やレイトチェックアウト、タクシーでの忘れ物確認、遅延証明の発行まで、いざという時に冷静に交渉できる実践会話と重要表現をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：旅行トラブル・ホテル・紛失物対応編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            チェックイン時の予約確認トラブルから、客室設備の不具合相談、置き忘れの捜索依頼、遅延証明・領収書の発行まで、海外旅行・出張で必ず役立つ6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('你好，我明明在网上预订成功了，怎么查不到我的订单呢？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Booking Discrepancy at Check-In</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">你好，我明明在网上预订成功了，怎么查不到我的订单呢？</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Nǐ hǎo, wǒ míngmíng zài wǎngshàng yùdìng chénggōng le, zěnme chábúdào wǒ de dìngdān ne?</p>
              <p class="text-xs text-neutral-600">「こんにちは、ネットで確かに予約完了しているはずなのに、どうして私の予約（订单）が見つからないのでしょうか？」事実と異なる状況を伝える <code class="bg-neutral-100 px-1 rounded">明明</code> が効いています。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('不好意思，我们房间空调好像坏了，方便帮我们换一间房吗？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Room Issue & Requesting a Room Change</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">不好意思，我们房间空调好像坏了，方便帮我们换一间房吗？</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Bù hǎoyìsi, wǒmen fángjiān kōngtiáo hǎoxiàng huài le, fāngbiàn bāng wǒmen huàn yì jiān fáng ma?</p>
              <p class="text-xs text-neutral-600">「すみません、私たちの部屋のエアコンが壊れているみたいで、部屋を替えていただくことは可能でしょうか？」フロントへ丁寧に部屋交換を頼む定番表現です。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('麻烦帮我查一下，我刚才好像把充电宝落在出租车后座上了。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Reporting Forgotten Belongings</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">麻烦帮我查一下，我刚才好像把充电宝落在出租车后座上了。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Máfan bāng wǒ chá yíxià, wǒ gāngcái hǎoxiàng bǎ chōngdiànbǎo là zài chūzūchē hòuzuò shàng le.</p>
              <p class="text-xs text-neutral-600">「すみませんが調べてもらえますか、さっきモバイルバッテリー（充电宝）をタクシーの後部座席に置き忘れた（落在）みたいなんです。」置き忘れには動詞 <code class="bg-neutral-100 px-1 rounded">落 (là)</code> を使います。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('请问可以帮我延迟到两点退房吗？退房后行李还能寄存吗？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Late Check-Out & Luggage Storage</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">请问可以帮我延迟到两点退房吗？退房后行李还能寄存吗？</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Qǐngwèn kěyǐ bāng wǒ yánchí dào liǎngdiǎn tuìfáng ma? Tuìfáng hòu xíngli hái néng jìcún ma?</p>
              <p class="text-xs text-neutral-600">「すみません、チェックアウト（退房）を2時まで延長（延迟）できますか？チェックアウト後も荷物を預ける（寄存）ことはできますか？」ホテル滞在の必須フレーズです。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('因为航班延误需要报销，麻烦帮我开一份延误证明和发票。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Delay Certificate & Receipts</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">因为航班延误需要报销，麻烦帮我开一份延误证明和发票。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Yīnwèi hángbān yánwù xūyào bàoxiāo, máfan bāng wǒ kāi yí fèn yánwù zhèngmíng hé fāpiào.</p>
              <p class="text-xs text-neutral-600">「フライト遅延（航班延误）で経費精算・保険請求（报销）が必要なので、遅延証明書と領収書（发票）を発行してください。」出張や航空トラブルで頼れる一言です。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('如果有任何消息，请第一时间联系我，这是我的手机号。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Urgent Follow-Up Contact</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">如果有任何消息，请第一时间联系我，这是我的手机号。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Rúguǒ yǒu rènhé xiāoxi, qǐng dì-yī shíjiān liánxì wǒ, zhè shì wǒ de shǒujīhào.</p>
              <p class="text-xs text-neutral-600">「何か少しでも情報が入りましたら、真っ先に（第一时间）私に連絡してください、これが私の携帯番号です。」遺失物センターやホテルでの念押しに最適です。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：トラブル予防・緊急対応で差がつく重要表現（「万一 / 务必 / 及时」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 確率の低い悪い事態を想定する「万一 (wànyī / 万が一〜したら)」</h4>
              <p class="text-neutral-600">
                「起こる可能性は低いけれど、もし起きてしまったら困る事態」を仮定するときに使う接続詞です。文末に <code class="bg-neutral-100 px-1 rounded">怎么办</code>（どうしよう）や対処法を続けるのが定番パターンです。<br>
                ・<code class="bg-neutral-100 px-1 rounded">出门在外，最好把护照首页拍张照存在手机里，万一丢了也好补办。</code>（旅行や出張に出るときは、パスポートの顔写真ページをスマホに撮っておくといいよ、万が一失くしても再発行しやすいからね）<br>
                ・<code class="bg-neutral-100 px-1 rounded">万一赶不上最后一班地铁，咱们就直接在附近打车回去。</code>（万が一終電の地下鉄に間に合わなければ、近くから直接タクシーで帰ろう）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 強い念押しの「务必 (wùbì)」と、遅滞のない対応「及时 (jíshí)」</h4>
              <p class="text-neutral-600">
                ・<strong>务必（必ず〜するように・くれぐれも〜してください）：</strong>「一定」よりも改まった強い念押しを表す副詞で、ホテルの案内やトラブル時の依頼文でも頻出します。<br>
                例：<code class="bg-neutral-100 px-1 rounded">贵重物品请务必随身携带，不要留在房间里。</code>（貴重品は必ず身につけて持ち歩き、部屋に置いたままにしないでください）<br>
                ・<strong>及时（タイムリーに・遅れずに・すぐに）：</strong>時間差を置かず適切なタイミングで行動することを表す重要語彙です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">多亏酒店工作人员及时联系了司机，东西才顺利找回来。</code>（ホテルのスタッフがすぐに運転手へ連絡してくれたおかげで、無事に荷物が戻ってきたよ）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：ホテル到着時の部屋交換とタクシーの忘れ物対応（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('你好，麻烦帮我查一下，我刚才好像把一个小背包落在出租车后座上了，里面有重要证件！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">宿泊客・あなた（忘れ物発生でフロントへ相談）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Nǐ hǎo, máfan bāng wǒ chá yíxià, wǒ gāngcái hǎoxiàng bǎ yí ge xiǎo bēibāo là zài chūzūchē hòuzuò shàng le, lǐmiàn yǒu zhòngyào zhèngjiàn!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">你好，麻烦帮我查一下，我刚才好像把一个小背包落在出租车后座上了，里面有重要证件！</p>
                <p class="text-xs text-neutral-500">こんにちは、すみませんが調べてもらえますか、さっき小さなリュックをタクシーの後部座席に置き忘れたみたいで、中に重要な身分証が入っているんです！</p>
              </div>
            </div>

            <div onclick="speak('您别着急！请问您有保留打车软件的订单信息或者发票吗？我们马上帮您联系司机，及时把东西送回来。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">ホテルスタッフ（「发票」＋「及时」で迅速対応！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Nín bié zháojí! Qǐngwèn nín yǒu bǎoliú dǎchē ruǎnjiàn de dìngdān xìnxī huòzhě fāpiào ma? Wǒmen mǎshàng bāng nín liánxì sījī, jíshí bǎ dōngxi sòng huílái.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">您别着急！请问您有保留打车软件的订单信息或者发票吗？我们马上帮您联系司机，及时把东西送回来。</p>
                <p class="text-xs text-neutral-500">焦らないでくださいね！配車アプリの注文情報か領収書はお持ちですか？すぐに運転手へ連絡して、遅滞なく荷物を届けてもらうよう手配します。</p>
              </div>
            </div>

            <div onclick="speak('太感谢了！万一司机现在不方便绕回来，我愿意承担往返路费。如果有任何消息，请务必第一时间联系我！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">宿泊客・あなた（「万一」＋「务必」＋「第一时间」！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Tài gǎnxiè le! Wànyī sījī xiànzài bù fāngbiàn rào huílái, wǒ yuànyì chéngdān wǎngfǎn lùfèi. Rúguǒ yǒu rènhé xiāoxi, qǐng wùbì dì-yī shíjiān liánxì wǒ!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">太感谢了！万一司机现在不方便绕回来，我愿意承担往返路费。如果有任何消息，请务必第一时间联系我！</p>
                <p class="text-xs text-neutral-500">本当にありがとうございます！万が一運転手さんが今すぐ戻って来られない場合は、往復の交通費を私が負担します。何か連絡が入りましたら、必ず真っ先に私へご連絡ください！</p>
              </div>
            </div>

            <div onclick="speak('好的没问题，您先回房间休息。另外，之前您提到的空调问题，我们也已经帮您协调好换到安静的楼层了。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">ホテルスタッフ（部屋交換のスマートな案内）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Hǎode méi wèntí, nín xiān huí fángjiān xiūxi. Lìngwài, zhīqián nín tídào de kōngtiáo wèntí, wǒmen yě yǐjīng bāng nín xiétiáo hǎo huàn dào ānjìng de lóucéng le.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">好的没问题，您先回房间休息。另外，之前您提到的空调问题，我们也已经帮您协调好换到安静的楼层了。</p>
                <p class="text-xs text-neutral-500">かしこまりました、まずはお部屋でお休みください。また、先ほどおっしゃっていたエアコンの件も、静かなフロアのお部屋へお替えできるよう手配済みでございます。</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 53 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. シーン語彙：荷物を一時預かりにする</span>
            <p class="font-medium text-neutral-900">「チェックアウト後も荷物を預けることはできますか？（退房后行李还能[ ]吗？）」の空欄に入る動詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 寄存 (jìcún) はホテルのフロントやロッカーなどに「荷物を預ける」を表す旅行必須語彙です。', '不正解！ 报销 (bàoxiāo) は「経費精算する・保険金を請求する」という意味です。', '退房后行李还能寄存吗')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 寄存 (jìcún)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 寄存 (jìcún) はホテルのフロントやロッカーなどに「荷物を預ける」を表す旅行必須語彙です。', '不正解！ 报销 (bàoxiāo) は「経費精算する・保険金を請求する」という意味です。', '退房后行李还能寄存吗')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 报销 (bàoxiāo)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：フライト・電車の遅延</span>
            <p class="font-medium text-neutral-900">「遅延証明書を一通発行してください（帮我开一份延[ ]证明）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>帮我开一份延</span>
              <span onclick="revealAnswer(2, 'wù (误)', '延误证明')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>证明</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：領収書</span>
            <p class="font-medium text-neutral-900">中国で精算用の公式な「領収書」（fāpiào）を表す漢字2文字を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['发票', '發票'], '发票')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：強い念押しを表す副詞</span>
            <p class="font-medium text-neutral-900">「貴重品は必ず身につけて持ち歩き、部屋に置いたままにしないでください（贵重物品请[ ]随身携带，不要留在房间里）」の空欄に入る副詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 务必 (wùbì) は「必ず〜するように・くれぐれも〜してください」と強い念押しを表す副詞です。', '不正解！ 万一 は「万が一〜したら」という仮定の接続詞です。', '贵重物品请务必随身携带，不要留在房间里')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 务必 (wùbì)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 务必 (wùbì) は「必ず〜するように・くれぐれも〜してください」と強い念押しを表す副詞です。', '不正解！ 万一 は「万が一〜したら」という仮定の接続詞です。', '贵重物品请务必随身携带，不要留在房间里')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 万一 (wànyī)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「何か少しでも情報が入りましたら、真っ先に私に連絡してください。」のフルフレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '如果有任何消息，请第一时间联系我。', '如果有任何消息，请第一时间联系我。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 53 Special • Legendary Road-Trip Anthem
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 朴树（Pu Shu）『平凡之路』に学ぶ経験の「曾经…过」と方向補語「跨过・穿过」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              果てしない旅路と人生の歩みを描いた中華圏ロードムービー主題歌の名曲から、ダイナミックな空間表現を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">平凡之路 (Píngfán zhī Lù / The Ordinary Road)</h4>
                <p class="text-xs text-neutral-500">原唱：朴树 (Pu Shu)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『平凡之路』と果てしない旅路】</strong><br>
              中国の孤高のシンガーソングライター朴树が2014年に発表し、ロードムービー映画『后会无期』の主題歌として社会現象的な大ヒットを記録した名曲。数々の山や海を越え、喧騒の中を通り抜けた果てに辿り着く静かな境地を歌い上げ、旅に出る人々の永遠のアンセムとなっています。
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
                  <span class="font-bold text-lg text-rose-950">我曾经跨过山和大海，也穿过人山人海</span>
                  <button onclick="speak('我曾经跨过山和大海，也穿过人山人海')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 pinyin-text font-medium">Wǒ céngjīng kuàguò shān hé dàhǎi, yě chuānguò rénshān-rénhǎi</p>
                <p class="text-neutral-700 font-medium">僕はかつて山と大海を越え、人の波（人山人海）も通り抜けてきた</p>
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
                  <span class="font-bold text-neutral-900">方向補語「动词 + 过（空間を越える・通り抜ける）」と四字熟語「人山人海」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  ここでの <code class="bg-neutral-200 px-1 rounded">跨过</code>（跨いで越える）や <code class="bg-neutral-200 px-1 rounded">穿过</code>（突き抜ける・通り抜ける）の <code class="bg-neutral-200 px-1 rounded">过</code> は、単なる過去経験だけでなく「ある空間や障害を通過して向こう側へ渡る」という方向補語の意味を兼ね備えています（例：<code class="bg-neutral-200 px-1 rounded">穿过马路</code>＝道路を渡る）。また、<code class="bg-neutral-200 px-1 rounded">人山人海</code> は観光地や駅が「人でごった返している・黒山の人だかり」を表す旅行シーンの超定番成語です。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
