const day56Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="award" class="w-3.5 h-3.5"></i>
            <span>Day 56 Week 8 Finale & Comprehensive Review</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 56: Week 8 総復習スペシャル（Day 50〜55 全6シーン＆重要表現マスター）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Week 8 Complete Review • 6 Expressive Scenes & Native Nuances:</strong>
              <span class="ml-1 text-neutral-300">
                Week 8（Day 50〜55）で攻略した6つの実践シーン（作品感想・悩み相談・やんわり反論・旅行トラブル・習慣＆美容・ユーモア会話術）の即戦力フレーズと重要構文を一気に総復習します！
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

        <!-- Section 1: Week 8 Best Scene Phrases Review -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="zap" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">1. Week 8 厳選！全6シーンの即戦力フレーズ総ざらい（Day 50〜55）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            今週学んだ6つの表現豊かなシーンから、ネイティブとの会話でそのまま使いたい「各日の代表フレーズ」を厳選しました。タップして発音とリズムを再確認しましょう！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 (Day 50) -->
            <div onclick="speak('这部电影的剧情紧凑，最后的反转完全出乎意料；我就不剧透了！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Day 50 • Movies, Books & Spoiler-Free Reviews</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">剧情紧凑，最后的反转出乎意料；我就不剧透了！</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Jùqíng jǐncòu, zuìhòu de fǎnzhuǎn chūhū yìliào; wǒ jiù bú jùtòu le!</p>
              <p class="text-xs text-neutral-600">「展開がテンポよくて、最後のどんでん返しが予想外だった；ネタバレはやめておくね！」作品レビューの鉄板表現です。</p>
            </div>

            <!-- Card 2 (Day 51) -->
            <div onclick="speak('我特别理解你的心情，不管你最后怎么选，我都无条件支持你！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Day 51 • Empathy & Unconditional Support</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我特别理解你的心情，不管怎么选我都无条件支持你！</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Wǒ tèbié lǐjiě nǐ de xīnqíng, bùguǎn zěnme xuǎn wǒ dōu wútiáojiàn zhīchí nǐ!</p>
              <p class="text-xs text-neutral-600">「君の気持ちはすごくよく分かるよ、どんな選択をしようと無条件で応援するから！」寄り添いと励ましの名フレーズです。</p>
            </div>

            <!-- Card 3 (Day 52) -->
            <div onclick="speak('你说的很有道理，不过换个角度来看，不如先想个折中的办法。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Day 52 • Polite Counterarguments & Compromise</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">你说的很有道理，不过换个角度来看，先想个折中的办法。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Nǐ shuō de hěn yǒu dàolǐ, búguò huàn ge jiǎodù lái kàn, xiān xiǎng ge zhézhōng de bànfǎ.</p>
              <p class="text-xs text-neutral-600">「おっしゃることはもっともですが、別の角度から見て、まずは折衷案を考えましょう。」大人の議論術の王道です。</p>
            </div>

            <!-- Card 4 (Day 53) -->
            <div onclick="speak('我刚才把东西落在出租车上了，如果有消息请第一时间联系我！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Day 53 • Travel Emergencies & Lost Items</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我把东西落在出租车上了，有消息请第一时间联系我！</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Wǒ bǎ dōngxi là zài chūzūchē shàng le, yǒu xiāoxi qǐng dì-yī shíjiān liánxì wǒ!</p>
              <p class="text-xs text-neutral-600">「タクシーに荷物を置き忘れてしまって、何か情報が入ったら真っ先に連絡してください！」旅先の緊急対応表現です。</p>
            </div>

            <!-- Card 5 (Day 54) -->
            <div onclick="speak('自从戒掉睡前刷手机，我的作息规律多了，整个人神清气爽！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Day 54 • Fitness, Skincare & Healthy Habits</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">自从戒掉睡前刷手机，我的作息规律多了，神清气爽！</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Zìcóng jièdiào shuìqián shuā shǒujī, wǒ de zuòxī guīlǜ duō le, shénqīng-qìshuǎng!</p>
              <p class="text-xs text-neutral-600">「寝る前のスマホをやめてから生活リズムが規則正しくなって、全身スッキリ爽快だよ！」習慣改善の定番フレーズです。</p>
            </div>

            <!-- Card 6 (Day 55) -->
            <div onclick="speak('你这也太夸张了吧！月底我的钱包比脸还干净！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Day 55 • Humor, Banter & Witty Metaphors</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">你这也太夸张了吧！月底我的钱包比脸还干净！</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Nǐ zhè yě tài kuāzhāng le ba! Yuèdǐ wǒ de qiánbāo bǐ liǎn hái gānjìng!</p>
              <p class="text-xs text-neutral-600">「それ大げさすぎでしょ！月末の私の財布は顔よりもキレイ（スッカラカン）だよ！」会話が弾むユーモア術です。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Week 8 Grammar Summary -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="layers" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. Week 8 重要構文・ネイティブ表現の総整理（Day 50〜55）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-5 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-1.5 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900">【Day 50】感動・特筆・本質：「令人 / 值得一提的是 / 归根结底」</h4>
              <p class="text-neutral-600 text-xs sm:text-sm">
                ・<strong>令人（人を〜させる） / 值得一提的是（特筆すべきは〜だ）</strong><br>
                ・<strong>归根结底（結局のところ・突き詰めれば）：</strong><code class="bg-neutral-100 px-1 rounded">好作品之所以能打动观众，归根结底还是因为足够真诚。</code>
              </p>
            </div>

            <div class="space-y-1.5 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900">【Day 51】提案・受容・気持ちの切り替え：「倒不如 / 话虽这么说 / 想开点」</h4>
              <p class="text-neutral-600 text-xs sm:text-sm">
                ・<strong>倒不如（むしろ〜したほうがいい）：</strong><code class="bg-neutral-100 px-1 rounded">与其在这里胡思乱想，倒不如直接找他坦诚地聊一聊。</code><br>
                ・<strong>话虽这么说（そうは言っても） / 想开点（気楽に考える・くよくよしない）</strong>
              </p>
            </div>

            <div class="space-y-1.5 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900">【Day 52】控えめな指摘・高度な譲歩・論点整理：「未免 / 固然…但… / 换句话说」</h4>
              <p class="text-neutral-600 text-xs sm:text-sm">
                ・<strong>未免（いささか〜すぎる・少し〜のきらいがある）：</strong><code class="bg-neutral-100 px-1 rounded">现在就下结论，未免有点儿操之过急。</code><br>
                ・<strong>固然…，但…（確かに〜ではあるが、しかし…） / 换句话说（言い換えれば）</strong>
              </p>
            </div>

            <div class="space-y-1.5 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900">【Day 53】仮定・強い念押し・迅速対応：「万一 / 务必 / 及时」</h4>
              <p class="text-neutral-600 text-xs sm:text-sm">
                ・<strong>万一（万が一〜したら） / 务必（必ず〜するように）：</strong><code class="bg-neutral-100 px-1 rounded">贵重物品请务必随身携带。</code><br>
                ・<strong>及时（タイムリーに・遅れずにすぐに）：</strong><code class="bg-neutral-100 px-1 rounded">多亏工作人员及时联系了司机。</code>
              </p>
            </div>

            <div class="space-y-1.5 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900">【Day 54】段階的変化・継続・成果の実感：「逐渐 / 坚持下来 / 见效」</h4>
              <p class="text-neutral-600 text-xs sm:text-sm">
                ・<strong>逐渐（次第に・だんだんと） / 坚持下来（やり抜く・継続しきる）</strong><br>
                ・<strong>见效（効果が出る・効き目が現れる）：</strong><code class="bg-neutral-100 px-1 rounded">这套拉伸动作特别见效，练完肩膀立刻轻松了不少。</code>
              </p>
            </div>

            <div class="space-y-1.5 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900">【Day 55】誇張・極限願望・話題の切り出し：「简直 / 恨不得 / 别提了」</h4>
              <p class="text-neutral-600 text-xs sm:text-sm">
                ・<strong>简直（まるで〜のようだ） / 恨不得（〜したくてたまらない）</strong><br>
                ・<strong>别提了（もう言わないで・話すのも嫌になるよ）：</strong><code class="bg-neutral-100 px-1 rounded">别提了，今天简直是我有史以来最倒霉的一天！</code>
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Comprehensive Dialogue -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 総仕上げ実践会話：Week 8 シーン横断ミックス（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('别提了！我前几天出差差点把笔记本落在高铁上，幸亏列车员及时帮我找了回来，现在想起来还让人后怕！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">Aさん（别提了 ＋ 落在 ＋ 及时！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Bié tí le! Wǒ qián jǐ tiān chūchāi chàdiǎn bǎ bǐjìběn là zài gāotiě shàng, xìngkuī lièchēyuán jíshí bāng wǒ zhǎo le huílái, xiànzài xiǎng qǐlái hái ràng rén hòupà!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">别提了！我前几天出差差点把笔记本落在高铁上，幸亏列车员及时帮我找了回来，现在想起来还让人后怕！</p>
                <p class="text-xs text-neutral-500">もう聞かないでよ！数日前の出張で危うくノートPCを新幹線に置き忘れるところだったんだ、幸い乗務員さんがすぐに見つけて戻してくれたけど、今思い出してもゾッとするよ！</p>
              </div>
            </div>

            <div onclick="speak('找回来就好！万一真丢了里面的资料，那可就麻烦大了。下次下车前务必再回头检查一遍座位！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">Bさん（万一 ＋ 务必で頼もしいアドバイス！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Zhǎo huílái jiù hǎo! Wànyī zhēn diū le lǐmiàn de zīliào, nà kě jiù máfan dà le. Xià cì xiàchē qián wùbì zài huítóu jiǎnchá yí biàn zuòwèi!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">找回来就好！万一真丢了里面的资料，那可就麻烦大了。下次下车前务必再回头检查一遍座位！</p>
                <p class="text-xs text-neutral-500">戻ってきて本当によかった！万が一中の資料まで失くしていたら大変なことになっていたよ。今度降りる前は必ずもう一度振り返って座席を確認しなくちゃね！</p>
              </div>
            </div>

            <div onclick="speak('话虽这么说，可最近工作节奏太快，人一忙起来难免顾此失彼。倒不如这周末咱们一起去健身房流流汗、彻底放松一下！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">Aさん（话虽这么说 ＋ 倒不如でリフレッシュ提案！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Huà suī zhème shuō, kě zuìjìn gōngzuò jiézòu tài kuài, rén yì máng qǐlái nánmiǎn gùcǐ-shībǐ. Dàobùrú zhè zhōumò zánmen yìqǐ qù jiànshēnfáng liúliu hàn, chèdǐ fàngsōng yíxià!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">话虽这么说，可最近工作节奏太快，人一忙起来难免顾此失彼。倒不如这周末咱们一起去健身房流流汗、彻底放松一下！</p>
                <p class="text-xs text-neutral-500">そうは言っても、最近は仕事のペースが速すぎて、忙しくなるとどうしてもあちこち抜けが出ちゃうんだよね。むしろ今週末は一緒にジムで汗を流して、思い切りリラックスしたほうがいいよ！</p>
              </div>
            </div>

            <div onclick="speak('太赞成啦！归根结底，只有把身体和心情都调整到最佳状态，生活和工作才能逐渐步入正轨嘛！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">Bさん（归根结底 ＋ 逐渐でスマートに締めくくり！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Tài zànchéng la! Guīgēn-jiédǐ, zhǐyǒu bǎ shēntǐ hé xīnqíng dōu tiáozhěng dào zuìjiā zhuàngtài, shēnghuó hé gōngzuò cái néng zhújiàn bùrù zhèngguǐ ma!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">太赞成啦！归根结底，只有把身体和心情都调整到最佳状态，生活和工作才能逐渐步入正轨嘛！</p>
                <p class="text-xs text-neutral-500">大賛成！結局のところ、体と心の両方をベストな状態に整えてこそ、生活も仕事も次第に良い軌道に乗っていくんだからね！</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Week 8 Final Exam (6 Questions) -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Week 8 修了認定！全6シーン総合テスト（全6問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">6 Questions</span>
          </div>

          <!-- Q1 (Day 50) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. Day 50 復習：作品レビュー・本質まとめ</span>
            <p class="font-medium text-neutral-900">「良い作品が観客の心を打つことができるのは、結局のところ十分に誠実だからだ（好作品之所以能打动观众，[ ]还是因为足够真诚）」の空欄に入る成語は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 归根结底 (guīgēn-jiédǐ) は「結局のところ・突き詰めれば」と根本的な理由をまとめる成語です。', '不正解！ 值得一提的是 は「特筆すべきは〜だ」と注目点を挙げるときに使います。', '归根结底还是因为足够真诚')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 归根结底 (guīgēn-jiédǐ)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 归根结底 (guīgēn-jiédǐ) は「結局のところ・突き詰めれば」と根本的な理由をまとめる成語です。', '不正解！ 值得一提的是 は「特筆すべきは〜だ」と注目点を挙げるときに使います。', '归根结底还是因为足够真诚')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 值得一提的是 (zhídé yì tí de shì)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 (Day 51) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. Day 51 復習：穴埋め問題（悩み相談・励まし）</span>
            <p class="font-medium text-neutral-900">「気楽に考えなよ！まだ若いんだから（想[ ]点！你还年轻）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>想</span>
              <span onclick="revealAnswer(2, 'kāi (开)', '想开点！你还年轻')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>点！你还年轻</span>
            </div>
          </div>

          <!-- Q3 (Day 52) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. Day 52 復習：タイピングテスト（議論・合意形成）</span>
            <p class="font-medium text-neutral-900">「まずは折衷案を考えたほうがいいよ（不如先想个[ ]的办法）」の空欄2文字（zhézhōng）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['折中'], '折中的办法')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 (Day 53) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. Day 53 復習：旅行トラブル・念押し表現</span>
            <p class="font-medium text-neutral-900">「何か情報が入りましたら、必ず真っ先に私へご連絡ください（如果有任何消息，请[ ]第一时间联系我）」の空欄に入る副詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 务必 (wùbì) は「必ず〜するように・くれぐれも〜してください」と強い念押しを表す副詞です。', '不正解！ 未免 は「いささか〜すぎる」と控えめに指摘するときに使う副詞です。', '请务必第一时间联系我')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 务必 (wùbì)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 务必 (wùbì) は「必ず〜するように・くれぐれも〜してください」と強い念押しを表す副詞です。', '不正解！ 未免 は「いささか〜すぎる」と控えめに指摘するときに使う副詞です。', '请务必第一时间联系我')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 未免 (wèimiǎn)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 (Day 54) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. Day 54 復習：穴埋め問題（習慣の継続）</span>
            <p class="font-medium text-neutral-900">「本当に続けきれるなんて感心するよ！（真佩服你能坚持[ ]来！）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>真佩服你能坚持</span>
              <span onclick="revealAnswer(5, 'xià (下)', '真佩服你能坚持下来！')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>来！</span>
            </div>
          </div>

          <!-- Q6 (Day 55) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q6. Day 55 復習：総合フレーズ</span>
            <p class="font-medium text-neutral-900">「あの時は気まずすぎて、穴があったら入りたいくらいだったよ！」の中国語フレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(6, '我当时尴尬得恨不得找个地缝钻进去！', '我当时尴尬得恨不得找个地缝钻进去！')" id="q6-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 56 Special • Week 8 Finale Classic
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 五月天（Mayday）『知足』に学ぶ仮定の「如果」と動詞「拥有（手に入れる・持つ）」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              Week 8 の締めくくりは、日常にある小さな幸せと「足るを知る」心の豊かさを歌った中華圏の不朽の名曲から、温かく余韻の残る中国語表現を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">知足 (Zhīzú / Contentment)</h4>
                <p class="text-xs text-neutral-500">原唱：五月天 (Mayday)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『知足』と「足るを知る」美しい美学】</strong><br>
              2005年に五月天が発表したアコースティック・バラードの金字塔。タイトルの『知足』は老子の言葉「知足者富（足るを知る者は富む）」に由来し、愛する人の笑顔やかけがえのない瞬間に出会えたこと自体への感謝を優しく歌い上げています。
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
                  <span class="font-bold text-lg text-rose-950">如果我爱上你的笑容，要怎么收藏要怎么拥有</span>
                  <button onclick="speak('如果我爱上你的笑容，要怎么收藏要怎么拥有')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 pinyin-text font-medium">Rúguǒ wǒ àishàng nǐ de xiàoróng, yào zěnme shōucáng yào zěnme yōngyǒu</p>
                <p class="text-neutral-700 font-medium">もし君の笑顔を好きになってしまったら、どうやって大切にしまい、どうやって自分のものにすればいいのだろう</p>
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
                  <span class="font-bold text-neutral-900">結果補語「爱上（好きになる）」と抽象的な所有を表す「拥有（yōngyǒu）」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  動詞 <code class="bg-neutral-200 px-1 rounded">爱</code>（愛する）や <code class="bg-neutral-200 px-1 rounded">喜欢</code> の後ろに結果補語 <code class="bg-neutral-200 px-1 rounded">上</code> をつけた <code class="bg-neutral-200 px-1 rounded">爱上</code> は、「（あるきっかけで）好きになる・恋に落ちる」という感情の発生・定着を表します。また、<code class="bg-neutral-200 px-1 rounded">拥有</code> は単なる物の所有（有）よりも深く、「才能・記憶・幸せ・絆などを自分のものとして持つ」ときに使われる洗練された動詞です。Week 8 完了おめでとうございます！
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
