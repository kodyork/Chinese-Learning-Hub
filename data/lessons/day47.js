const day47Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="heart-pulse" class="w-3.5 h-3.5"></i>
            <span>Day 47 Scene Mastery (Week 7 • Day 5)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 47: 体調不良・薬局・お見舞い気遣い攻略 ＆ 重要表現（幸亏 / 免不了 / 保重）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Week 7 Real-Life Scenes & Native Nuances:</strong>
              <span class="ml-1 text-neutral-300">
                頭痛や胃腸の不調のニュアンス表現、薬局での薬選び・服用方法の確認、体調を崩した相手への温かい気遣いまで、いざという時に頼れるリアル会話と重要表現をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：体調不良・薬局・お見舞い気遣い編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            「ちょっと風邪気味かも」から、症状の具体的な説明、薬局での相談、相手を労わる温かい声かけまで、心と体を守る実践フレーズ6選です！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('我好像有点着凉了，嗓子干痒，头也一跳一跳地疼。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Describing Cold & Headache Symptoms</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我好像有点着凉了，嗓子干痒，头也一跳一跳地疼。</p>
              <p class="text-xs text-rose-600 font-medium">Wǒ hǎoxiàng yǒudiǎn zháoliáng le, sǎngzi gānyǎng, tóu yě yítiào-yítiào de téng.</p>
              <p class="text-xs text-neutral-600">「ちょっと寝冷え（風邪をひいた）したみたいで、喉がイガイガするし、頭もズキズキ（一跳一跳地）痛むんだ。」症状のニュアンスがリアルに伝わる表現です。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('今天胃有点不舒服，总觉得反酸恶心，没什么胃口。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Stomachache & Loss of Appetite</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">今天胃有点不舒服，总觉得反酸恶心，没什么胃口。</p>
              <p class="text-xs text-rose-600 font-medium">Jīntiān wèi yǒudiǎn bù shūfu, zǒng juéde fǎnsuān ěxin, méi shénme wèikǒu.</p>
              <p class="text-xs text-neutral-600">「今日は胃の調子が少し悪くて、ずっと胃酸がこみ上げてムカムカ（反酸恶心）するし、あまり食欲がないんだ。」旅行中の食べ過ぎや疲れの時に役立ちます。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('请问有没有不犯困的感冒药？饭前吃还是饭后吃？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Asking at the Pharmacy</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">请问有没有不犯困的感冒药？饭前吃还是饭后吃？</p>
              <p class="text-xs text-rose-600 font-medium">Qǐngwèn yǒu méiyǒu bú fànkùn de gǎnmàoyào? Fànqián chī háishi fànhòu chī?</p>
              <p class="text-xs text-neutral-600">「すみません、眠くならない（不犯困）風邪薬はありますか？食前に飲みますか、それとも食後ですか？」薬局で薬剤師さんに確認するときの必須フレーズです。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('我对青霉素过敏，麻烦帮我开一种刺激性小一点的药。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Stating Allergies & Side Effects</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我对青霉素过敏，麻烦帮我开一种刺激性小一点的药。</p>
              <p class="text-xs text-rose-600 font-medium">Wǒ duì qīngméisù guòmǐn, máfan bāng wǒ kāi yì zhǒng cìjīxìng xiǎo yìdiǎn de yào.</p>
              <p class="text-xs text-neutral-600">「私はペニシリン（青霉素）アレルギーがあるので、胃への刺激が少ない薬を出していただけますか？」<code class="bg-neutral-100 px-1 rounded">对……过敏</code>（〜にアレルギーがある）は必ず覚えておきたい表現です。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('身体要紧，你赶紧回去好好歇着，工作上的事交给我吧！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Caring for a Sick Friend/Coworker</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">身体要紧，你赶紧回去好好歇着，工作上的事交给我吧！</p>
              <p class="text-xs text-rose-600 font-medium">Shēntǐ yàojǐn, nǐ gǎnjǐn huíqù hǎohāo xiēzhe, gōngzuò shàng de shì jiāo gěi wǒ ba!</p>
              <p class="text-xs text-neutral-600">「体が一番大事だから、早く帰ってゆっくり休んで、仕事のことは私に任せて！」体調を崩した同僚や友人を安心させる頼もしい気遣い表現です。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('最近换季温差大，你一定要注意保暖，多喝热水，保重身体！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Warm Get-Well Wishes</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">最近换季温差大，你一定要注意保暖，多喝热水，保重身体！</p>
              <p class="text-xs text-rose-600 font-medium">Zuìjìn huànjì wēnchā dà, nǐ yídìng yào zhùyì bǎonuǎn, duō hē rèshuǐ, bǎozhòng shēntǐ!</p>
              <p class="text-xs text-neutral-600">「最近は季節の変わり目で寒暖差が大きいから、暖かくして白湯をたくさん飲んで、お大事にしてね！」中華圏ならではの温かい気遣いフレーズです。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：日常の気遣い・備えで差がつく重要表現（「幸亏 / 免不了 / 保重」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 危機一髪の安堵を表す「幸亏 (xìngkuī / 幸いなことに・おかげで)」</h4>
              <p class="text-neutral-600">
                ある有利な条件のおかげで悪い事態を免れたときの「よかった〜、〜のおかげで助かったよ！」を表す超頻出の副詞です。後ろに <code class="bg-neutral-100 px-1 rounded">不然 / 否则</code>（そうでなければ〜だった）を伴うことも多いです。<br>
                ・<code class="bg-neutral-100 px-1 rounded">幸亏包里随身带着常备药，不然今天可真难受死了。</code>（幸いなことにバッグに常備薬を入れて持ち歩いていたよ、そうでなければ今日は本当に辛くてたまらなかった）<br>
                ・<code class="bg-neutral-100 px-1 rounded">幸亏及时去医院看了医生，现在已经好多了。</code>（幸い早めに病院へ行って先生に診てもらったおかげで、今はもうずいぶん良くなったよ）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 避けられない傾向を表す「免不了 (miǎnbuliǎo)」と、お見舞いの定番「保重 (bǎozhòng)」</h4>
              <p class="text-neutral-600">
                ・<strong>免不了（〜は避けられない・どうしても〜しがちだ）：</strong>ある環境や状況のもとでは、一定の現象や苦労がどうしても生じてしまうことを表すB2重要表現です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">刚到一个新环境，水土不服也是免不了的。</code>（新しい環境に来たばかりの頃は、気候や水が合わないのも避けられないことだよ）<br>
                ・<strong>保重（お大事に・体を大切にする）：</strong>動詞としても単独の挨拶（<code class="bg-neutral-100 px-1 rounded">多保重！</code>＝くれぐれもお大事に！）としても使われる、誠実で温かい気遣いの言葉です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">你最近工作太拼了，千万要保重身体啊！</code>（君は最近仕事を頑張りすぎているから、くれぐれも体を大切にしてね！）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：出張先で体調を崩した同僚を気遣うリアルなやり取り（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('看你脸色不太好，是不是哪里不舒服？出差在外奔波，免不了会有点水土不服。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">同僚A（「免不了」で優しく気遣う！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Kàn nǐ liǎnsè bú tài hǎo, shì bú shì nǎlǐ bù shūfu? Chūchāi zàiwài bēnbō, miǎnbuliǎo huì yǒudiǎn shuǐtǔbùfú.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">看你脸色不太好，是不是哪里不舒服？出差在外奔波，免不了会有点水土不服。</p>
                <p class="text-xs text-neutral-500">顔色があまり良くないみたいだけど、どこか具合が悪い？出張で外を飛び回っていると、どうしても少し土地の水が合わないこともあるよね。</p>
              </div>
            </div>

            <div onclick="speak('昨晚吹了点冷风，好像着凉了，嗓子干痒，头也有点一跳一跳地疼。幸亏随身带了感冒药，刚才已经吃过一片了。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（症状説明＋「幸亏」！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Zuówǎn chuī le diǎn lěngfēng, hǎoxiàng zháoliáng le, sǎngzi gānyǎng, tóu yě yǒudiǎn yítiào-yítiào de téng. Xìngkuī suíshēn dài le gǎnmàoyào, gāngcái yǐjīng chīguò yí piàn le.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">昨晚吹了点冷风，好像着凉了，嗓子干痒，头也有点一跳一跳地疼。幸亏随身带了感冒药，刚才已经吃过一片了。</p>
                <p class="text-xs text-neutral-500">昨晩ちょっと冷たい風に当たって風邪をひいたみたいで、喉がイガイガするし、頭も少しズキズキ痛むんだ。幸い常備の風邪薬を持ち歩いていたから、さっき1錠飲んだよ。</p>
              </div>
            </div>

            <div onclick="speak('身体要紧！下午的收尾工作交给我吧，你赶紧回酒店好好歇着，多喝热水，保重身体！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">同僚A（「身体要紧」＋「保重身体」！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Shēntǐ yàojǐn! Xiàwǔ de shōuwěi gōngzuò jiāo gěi wǒ ba, nǐ gǎnjǐn huí jiǔdiàn hǎohāo xiēzhe, duō hē rèshuǐ, bǎozhòng shēntǐ!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">身体要紧！下午的收尾工作交给我吧，你赶紧回酒店好好歇着，多喝热水，保重身体！</p>
                <p class="text-xs text-neutral-500">体が一番大事だよ！午後の仕上げの仕事は私に任せて、君は早くホテルに戻ってゆっくり休んで、白湯をたくさん飲んでお大事にしてね！</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 47 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. シーン語彙：薬局での確認</span>
            <p class="font-medium text-neutral-900">薬局で「眠くならない風邪薬はありますか？」と尋ねるときに使う「眠くならない」の表現は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 不犯困 (bú fànkùn) は「眠気が出ない・眠くならない」を表す薬局での必須表現です。', '不正解！ 水土不服 (shuǐtǔbùfú) は「土地の水や気候が合わない」という意味の四字熟語です。', '不犯困')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 不犯困 (bú fànkùn)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 不犯困 (bú fànkùn) は「眠気が出ない・眠くならない」を表す薬局での必須表現です。', '不正解！ 水土不服 (shuǐtǔbùfú) は「土地の水や気候が合わない」という意味の四字熟語です。', '不犯困')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 水土不服 (shuǐtǔbùfú)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：アレルギーを伝える</span>
            <p class="font-medium text-neutral-900">「私はペニシリンにアレルギーがある（我对青霉素过[ ]）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>我对青霉素过</span>
              <span onclick="revealAnswer(2, 'mǐn (敏)', '我对青霉素过敏')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：体を大切にする・お大事に</span>
            <p class="font-medium text-neutral-900">「くれぐれもお大事にしてね（千万要[ ]身体啊！）」の空欄2文字（bǎozhòng）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['保重'], '保重')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：危機一髪の安堵を表す「幸亏」</span>
            <p class="font-medium text-neutral-900">「幸いなことにバッグに常備薬を入れて持ち歩いていたよ、そうでなければ今日は本当に辛かった（[ ]包里随身带着常备药，不然今天可真难受死了）」の空欄に入る副詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 幸亏 (xìngkuī) は「幸いなことに・おかげで」と悪い事態を免れた安堵を表します。', '不正解！ 免不了 は「〜は避けられない・どうしても〜しがちだ」という意味です。', '幸亏包里随身带着常备药，不然今天可真难受死了')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 幸亏 (xìngkuī)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 幸亏 (xìngkuī) は「幸いなことに・おかげで」と悪い事態を免れた安堵を表します。', '不正解！ 免不了 は「〜は避けられない・どうしても〜しがちだ」という意味です。', '幸亏包里随身带着常备药，不然今天可真难受死了')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 免不了 (miǎnbuliǎo)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「体が一番大事だから、早く帰ってゆっくり休んで、仕事のことは私に任せて！」のフルフレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '身体要紧，你赶紧回去好好歇着，工作上的事交给我吧！', '身体要紧，你赶紧回去好好歇着，工作上的事交给我吧！')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 47 Special • Heartwarming Mandopop Classic
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 梁静茹（Fish Leong）『暖暖』に学ぶ優しさの表現「对…好」と逆接の「却」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              気遣い・思いやり回にぴったりな、聴くだけで心がぽかぽか温まる名曲から、相手の良さを伝える表現を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">暖暖 (Nuǎnnuǎn / Warm)</h4>
                <p class="text-xs text-neutral-500">原唱：梁静茹 (Fish Leong)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『暖暖』とさりげない思いやり】</strong><br>
              「ラブソングの女王」梁静茹が2006年に発表した代表曲。タイトルの『暖暖』は、台湾の基隆市にある実在の駅名「暖暖駅」からインスピレーションを得ており、見返りを求めずに優しく寄り添ってくれる人の温かさをアコースティックな音色で歌い上げています。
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
                  <span class="font-bold text-lg text-rose-950">我想说其实你很好，你自己却不知道，真心的对我好，不要求回报</span>
                  <button onclick="speak('我想说其实你很好，你自己却不知道，真心的对我好，不要求回报')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 pinyin-text font-medium">Wǒ xiǎng shuō qíshí nǐ hěn hǎo, nǐ zìjǐ què bù zhīdào, zhēnxīn de duì wǒ hǎo, bù yāoqiú huíbào</p>
                <p class="text-neutral-700 font-medium">伝えたいんだ、実は君はとても素敵な人なのに、君自身はそれに気づいていないね。心から僕に優しくしてくれて、見返りも求めない</p>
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
                  <span class="font-bold text-neutral-900">気遣い・親切を表す「对 + 人 + 好」と、主語の後ろに置く逆接「却」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  中国語で「〜に優しくする・大切にする・親切にする」と言うときは、<code class="bg-neutral-200 px-1 rounded">对 + 人 + 很好</code>（例：<code class="bg-neutral-200 px-1 rounded">大家对我都很好</code>＝みんな私にとても親切にしてくれる）という形を日常会話で頻繁に使います。また、<code class="bg-neutral-200 px-1 rounded">你自己却不知道</code> のように副詞 <code class="bg-neutral-200 px-1 rounded">却</code> を主語の直後に置くことで、「周りの人は皆分かっているのに、肝心の君自身は気づいていない」という対比のニュアンスを自然に引き立てています。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
