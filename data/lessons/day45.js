const day45Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="car" class="w-3.5 h-3.5"></i>
            <span>Day 45 Scene Mastery (Week 7 • Day 3)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 45: 移動・タクシー・道案内・予定変更攻略 ＆ 重要表現（好不容易 / 来得及 / 大不了）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Week 7 Real-Life Scenes & Native Nuances:</strong>
              <span class="ml-1 text-neutral-300">
                タクシーの運転手さんとのルート相談、渋滞・遅延の連絡、急なチケット変更の調整まで、移動シーンのリアル会話と時間・決断を表す重要表現をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：移動・タクシー・道案内・予定変更編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            配車アプリやタクシーの降車指示から、道案内、渋滞による遅刻連絡、電車の便変更まで、移動中のトラブルや調整をスマートに乗り切る6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('师傅，麻烦在前面那个路口靠边停一下就行。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Pulling Over in a Taxi</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">师傅，麻烦在前面那个路口靠边停一下就行。</p>
              <p class="text-xs text-rose-600 font-medium">Shīfu, máfan zài qiánmiàn nàge lùkǒu kàobiān tíng yíxià jiù xíng.</p>
              <p class="text-xs text-neutral-600">「運転手さん、すみませんが前のあの交差点で路肩に寄せて停めてもらえれば大丈夫です。」中国ではタクシーや配車ドライバーに <code class="bg-neutral-100 px-1 rounded">师傅 (shīfu)</code> と呼びかけるのが自然です。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('现在早高峰有点堵，咱们走高架会不会快一点？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Discussing Traffic & Routes</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">现在早高峰有点堵，咱们走高架会不会快一点？</p>
              <p class="text-xs text-rose-600 font-medium">Xiànzài zǎogāofēng yǒudiǎn dǔ, zánmen zǒu gāojià huì bú huì kuài yìdiǎn?</p>
              <p class="text-xs text-neutral-600">「今は朝のラッシュ（早高峰）で少し混んでいるので、高架道路（高架）を通ったほうが少し早いでしょうか？」運転手さんとルートを相談するときのこなれた表現です。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('直走大概两百米，看到红绿灯右转就到了。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Giving Clear Directions</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">直走大概两百米，看到红绿灯右转就到了。</p>
              <p class="text-xs text-rose-600 font-medium">Zhízǒu dàgài liǎngbǎi mǐ, kàndào hónglǜdēng yòuzhuǎn jiù dào le.</p>
              <p class="text-xs text-neutral-600">「まっすぐ200メートルほど歩いて、信号（红绿灯）が見えたら右折すれば着きますよ。」シンプルかつ最も伝わりやすい道案内の王道パターンです。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('不好意思，路上堵得水泄不通，我可能要晚到十分钟。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Reporting Traffic Delays</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">不好意思，路上堵得水泄不通，我可能要晚到十分钟。</p>
              <p class="text-xs text-rose-600 font-medium">Bù hǎoyìsi, lùshang dǔ de shuǐxièbùtōng, wǒ kěnéng yào wǎndào shí fēnzhōng.</p>
              <p class="text-xs text-neutral-600">「すみません、道がぎっしり大渋滞していて（水泄不通＝水も漏らさないほど混んでいる）、10分ほど遅れて到着しそうです。」遅刻連絡の定番フレーズです。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('既然赶不上这班高铁了，咱们干脆改签下一趟吧！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Rescheduling Trains & Flights</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">既然赶不上这班高铁了，咱们干脆改签下一趟吧！</p>
              <p class="text-xs text-rose-600 font-medium">Jìrán gǎnbushàng zhè bān gāotiě le, zánmen gāncuì gǎiqiān xià yí tàng ba!</p>
              <p class="text-xs text-neutral-600">「この便の新幹線（高铁）に間に合わない以上、いっそ次の便に予約変更（改签）しようよ！」チケットの日時・便を変更する <code class="bg-neutral-100 px-1 rounded">改签 (gǎiqiān)</code> は旅行の必須単語です。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('我已经到地铁站B口了，你大概还有几分钟能到？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Coordinating Meetup Spots</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我已经到地铁站B口了，你大概还有几分钟能到？</p>
              <p class="text-xs text-rose-600 font-medium">Wǒ yǐjīng dào dìtiězhàn B kǒu le, nǐ dàgài hái yǒu jǐ fēnzhōng néng dào?</p>
              <p class="text-xs text-neutral-600">「私はもう地下鉄の駅のB出口に着いたよ、君はあと何分くらいで着けそう？」待ち合わせで相手の到着見込みを優しく聞くときの定番表現です。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：移動・スケジュール管理で差がつく重要表現（「好不容易 / 来得及 / 大不了」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 苦労の末の達成を表す「好不容易 (hǎobùróngyì / やっとのことで)」</h4>
              <p class="text-neutral-600">
                文字通りは「とても容易ではない」ですが、現代中国語では<strong>「大変な苦労や時間をかけてやっとのことで〜した」</strong>という意味になり、後ろに <code class="bg-neutral-100 px-1 rounded">才</code> を伴うのが定番です。<br>
                ・<code class="bg-neutral-100 px-1 rounded">下雨天打车真难，我好不容易才叫到一辆车。</code>（雨の日はタクシーを捕まえるのが本当に大変で、やっとのことで1台呼べたよ）<br>
                ・<code class="bg-neutral-100 px-1 rounded">大家平时都这么忙，好不容易聚在一起，今天一定要好好聊聊！</code>（みんな普段こんなに忙しいのに、せっかくやっと集まれたんだから、今日はゆっくり話そうよ！）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 時間の余裕を表す可能補語「来得及 (láidejí) / 来不及 (láibují)」と割り切りの「大不了 (dàbuliǎo)」</h4>
              <p class="text-neutral-600">
                ・<strong>来得及（間に合う） / 来不及（間に合わない）：</strong>時間的な余裕があるかどうかを瞬時に伝える日常の超頻出表現です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">时间还早，我们先去买杯咖啡也完全来得及。</code>（時間はまだ早いから、先にコーヒーを1杯買いに行っても十分間に合うよ）<br>
                ・<strong>大不了（最悪の場合でも〜すればいい）：</strong>予定が狂ったときに「最悪〜するだけだから大丈夫！」と前向きに割り切る頼もしい表現です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">别着急，大不了咱们打车过去，也就十几分钟的事。</code>（焦らないで、最悪タクシーで行けばいいんだから、せいぜい10数分のことだよ）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：渋滞と急な予定変更を乗り切るやり取り（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('不好意思，今天下雨路上堵得水泄不通，我好不容易才打到车，可能要晚到十五分钟左右。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">Aさん（「水泄不通」＋「好不容易」！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Bù hǎoyìsi, jīntiān xiàyǔ lùshang dǔ de shuǐxièbùtōng, wǒ hǎobùróngyì cái dǎdào chē, kěnéng yào wǎndào shíwǔ fēnzhōng zuǒyòu.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">不好意思，今天下雨路上堵得水泄不通，我好不容易才打到车，可能要晚到十五分钟左右。</p>
                <p class="text-xs text-neutral-500">すみません、今日は雨で道が大渋滞していて、やっとのことでタクシーを捕まえられたので、15分ほど遅れて着きそうです。</p>
              </div>
            </div>

            <div onclick="speak('没事没事，安全第一！电影七点半才开场，时间完全来得及，你慢慢来不用着急。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">Bさん（「来得及」で安心させる！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Méishì méishì, ānquán dì-yī! Diànyǐng qīdiǎn bàn cái kāichǎng, shíjiān wánquán láidejí, nǐ mànmàn lái búyòng zháojí.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">没事没事，安全第一！电影七点半才开场，时间完全来得及，你慢慢来不用着急。</p>
                <p class="text-xs text-neutral-500">大丈夫だよ、安全第一だからね！映画は7時半から始まるし、時間は十分間に合うから、焦らずゆっくり来てね。</p>
              </div>
            </div>

            <div onclick="speak('太感谢了！万一实在赶不上开场，大不了咱们先去吃晚饭，改签下一场的票也行！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">Aさん（「大不了」＋「改签」！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Tài gǎnxiè le! Wànyī shízài gǎnbushàng kāichǎng, dàbuliǎo zánmen xiān qù chī wǎnfàn, gǎiqiān xià yì chǎng de piào yě xíng!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">太感谢了！万一实在赶不上开场，大不了咱们先去吃晚饭，改签下一场的票也行！</p>
                <p class="text-xs text-neutral-500">本当にありがとう！万が一どうしても上映開始に間に合わなかったら、最悪先に晩ご飯を食べに行って、次の回のチケットに変更してもいいしね！</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 45 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. シーン語彙：タクシーでの降車指示</span>
            <p class="font-medium text-neutral-900">タクシーの運転手さんに「前の交差点で路肩に寄せて停めてください」と伝えるときの表現は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 靠边停 (kàobiān tíng) は「路肩に寄せて停める」を表すタクシー必須表現です。', '不正解！ 早高峰 (zǎogāofēng) は「朝のラッシュアワー」の意味です。', '靠边停')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 靠边停 (kàobiān tíng)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 靠边停 (kàobiān tíng) は「路肩に寄せて停める」を表すタクシー必須表現です。', '不正解！ 早高峰 (zǎogāofēng) は「朝のラッシュアワー」の意味です。', '靠边停')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 早高峰 (zǎogāofēng)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：大渋滞を表す四字熟語</span>
            <p class="font-medium text-neutral-900">「道がぎっしり大渋滞している（堵得水[ ]不通）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>堵得水</span>
              <span onclick="revealAnswer(2, 'xiè (泄)', '堵得水泄不通')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>不通</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：チケットの便変更</span>
            <p class="font-medium text-neutral-900">「次の便に予約変更しよう（咱们干脆[ ]下一趟吧！）」の空欄2文字（gǎiqiān）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['改签', '改簽'], '改签')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：時間の余裕を表す「来得及 / 来不及」</span>
            <p class="font-medium text-neutral-900">「時間はまだ早いから、先にコーヒーを1杯買いに行っても十分間に合うよ（时间还早，我们先去买杯咖啡也完全[ ]）」の空欄に入る表現は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 来得及 (láidejí) は「（時間的に）間に合う」を表す重要表現です。', '不正解！ 来不及 (láibují) は「間に合わない」という否定表現です。', '时间还早，我们先去买杯咖啡也完全来得及')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 来得及 (láidejí)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 来得及 (láidejí) は「（時間的に）間に合う」を表す重要表現です。', '不正解！ 来不及 (láibují) は「間に合わない」という否定表現です。', '时间还早，我们先去买杯咖啡也完全来得及')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 来不及 (láibují)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「雨の日はタクシーを捕まえるのが本当に大変で、やっとのことで1台呼べたよ。」のフルフレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '下雨天打车真难，我好不容易才叫到一辆车。', '下雨天打车真难，我好不容易才叫到一辆车。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 45 Special • Iconic Indie Travel Anthem
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 陈绮贞（Cheer Chen）『旅行的意义』に学ぶ経験の「过」と空間表現「在…上」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              移動・旅のテーマにぴったりな中華圏インディーズ界の金字塔的名曲から、詩的で美しい中国語表現を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">旅行的意义 (Lǚxíng de Yìyì / The Meaning of Travel)</h4>
                <p class="text-xs text-neutral-500">原唱：陈绮贞 (Cheer Chen)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『旅行的意义』と旅の叙情詩】</strong><br>
              台湾のシンガーソングライター陈绮贞が2004年に発表した不朽の名曲。世界中の景色や街を旅して回る相手を見つめながら、「数々の風景を集めても、本当の旅の意味は何なのだろう？」と問いかけるアコースティックの名曲で、今なお旅好きの若者から絶大な支持を集めています。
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
                  <span class="font-bold text-lg text-rose-950">你看过许多美景，你看过许多美女，你迷失在地图上每一道短暂的光阴</span>
                  <button onclick="speak('你看过许多美景，你看过许多美女，你迷失在地图上每一道短暂的光阴')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 pinyin-text font-medium">Nǐ kànguò xǔduō měijǐng, nǐ kànguò xǔduō měinǚ, nǐ míshī zài dìtú shàng měi yí dào duǎnzàn de guāngyīn</p>
                <p class="text-neutral-700 font-medium">君は数多くの美しい景色を見て、数多くの美しい人に出会い、地図上の束の間の光陰のひとつひとつに迷い込んだ</p>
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
                  <span class="font-bold text-neutral-900">経験の「动词 + 过」と帰着地点を示す「迷失在 + 場所」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  前半の <code class="bg-neutral-200 px-1 rounded">看过许多……</code> は過去の経験を表す基本構造です。後半の <code class="bg-neutral-200 px-1 rounded">迷失在地图上……</code> のように、動詞の直後に <code class="bg-neutral-200 px-1 rounded">在 + 場所</code> を置くことで「（地図の上という空間の中で）道に迷う・見失う」という動作の帰着点を鮮やかに描写しています。また、光や川・時間の流れを数える量詞 <code class="bg-neutral-200 px-1 rounded">道</code>（<code class="bg-neutral-200 px-1 rounded">一道光阴</code>）の詩的な響きにも注目です。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
