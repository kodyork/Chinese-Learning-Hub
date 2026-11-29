const day49Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="award" class="w-3.5 h-3.5"></i>
            <span>Day 49 Week 7 Finale & Comprehensive Review</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 49: Week 7 総復習スペシャル（Day 43〜48 全6シーン＆重要表現マスター）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Week 7 Complete Review • 6 Real-Life Scenes & Native Nuances:</strong>
              <span class="ml-1 text-neutral-300">
                Week 7（Day 43〜48）で攻略した6つの実践シーン（グルメ・買い物・移動・職場・体調ケア・友人＆推し活）の即戦力フレーズと重要構文を一気に総復習します！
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

        <!-- Section 1: Week 7 Best Scene Phrases Review -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="zap" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">1. Week 7 厳選！全6シーンの即戦力フレーズ総ざらい（Day 43〜48）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            今週学んだ6つの日常シーンから、現地での会話でそのまま口から出したい「各日の代表フレーズ」を厳選しました。タップして発音とリズムを再確認しましょう！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 (Day 43) -->
            <div onclick="speak('麻烦帮我做成微辣，今天这顿算我的，千万别跟我抢！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Day 43 • Dining & Polite Bill Battle</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">麻烦帮我做成微辣，今天这顿算我的！</p>
              <p class="text-xs text-rose-600 font-medium">Máfan bāng wǒ zuò chéng wēilà, jīntiān zhè dùn suàn wǒ de!</p>
              <p class="text-xs text-neutral-600">「ピリ辛で作ってください」「今日の食事は私の奢りだよ！」レストランでの辛さカスタムとお会計宣言の定番です。</p>
            </div>

            <!-- Card 2 (Day 44) -->
            <div onclick="speak('版型挺显瘦的，七天之内可以无理由退换吗？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Day 44 • Shopping & Return Policy</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">版型挺显瘦的，七天之内可以无理由退换吗？</p>
              <p class="text-xs text-rose-600 font-medium">Bǎnxíng tǐng xiǎnshòu de, qī tiān zhīnèi kěyǐ wúlǐyóu tuìhuàn ma?</p>
              <p class="text-xs text-neutral-600">「シルエットがすごく細見えするね」「7日以内なら無条件で返品・交換できますか？」試着と購入前確認の必須表現です。</p>
            </div>

            <!-- Card 3 (Day 45) -->
            <div onclick="speak('师傅，在前面路口靠边停就行；赶不上高铁咱们就改签！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Day 45 • Taxi & Rescheduling</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">师傅，靠边停就行；赶不上高铁咱们就改签！</p>
              <p class="text-xs text-rose-600 font-medium">Shīfu, kàobiān tíng jiù xíng; gǎnbushàng gāotiě zánmen jiù gǎiqiān!</p>
              <p class="text-xs text-neutral-600">「運転手さん、路肩に寄せて停めてもらえれば大丈夫です」「新幹線に間に合わなければ予約変更（改签）しよう！」移動トラブルの頼れる味方です。</p>
            </div>

            <!-- Card 4 (Day 46) -->
            <div onclick="speak('真不好意思，今晚实在走不开，急活儿明天上午才能腾出手来。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Day 46 • Workplace & Polite Refusals</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">今晚实在走不开，明天上午才能腾出手来。</p>
              <p class="text-xs text-rose-600 font-medium">Jīnwǎn shízài zǒubukāi, míngtiān shàngwǔ cái néng téngchū shǒu lái.</p>
              <p class="text-xs text-neutral-600">「今夜はどうしても抜けられなくて（走不开）」「明日の午前中にならないと手が空かない（腾出手来）」大人の職場コミュニケーション術です。</p>
            </div>

            <!-- Card 5 (Day 47) -->
            <div onclick="speak('请问有没有不犯困的感冒药？身体要紧，保重身体！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Day 47 • Pharmacy & Caring Wishes</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">有没有不犯困的感冒药？身体要紧，保重！</p>
              <p class="text-xs text-rose-600 font-medium">Yǒu méiyǒu bú fànkùn de gǎnmàoyào? Shēntǐ yàojǐn, bǎozhòng!</p>
              <p class="text-xs text-neutral-600">「眠くならない風邪薬はありますか？」「体が一番大事だから、お大事にしてね！」いざという時の薬局フレーズと温かい気遣いです。</p>
            </div>

            <!-- Card 6 (Day 48) -->
            <div onclick="speak('我彻底入坑这部剧了，直接被圈粉了！简直太离谱了！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Day 48 • Fandom & Emotional Chat</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">彻底入坑了，直接被圈粉！简直太离谱了！</p>
              <p class="text-xs text-rose-600 font-medium">Chèdǐ rùkēng le, zhíjiē bèi quānfěn! Jiǎnzhí tài lípǔ le!</p>
              <p class="text-xs text-neutral-600">「完全に沼落ちした」「一発でファンになっちゃった！」「マジでありえないよ！」友人同士の推し活・近況トークが弾む現代語彙です。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Week 7 Grammar Summary -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="layers" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. Week 7 重要構文・ネイティブ副詞の総整理（Day 43〜48）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-5 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-1.5 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900">【Day 43】予防・願望・選択：「免得 / 恨不得 / 宁可…也不…」</h4>
              <p class="text-neutral-600 text-xs sm:text-sm">
                ・<strong>免得（〜しないように）：</strong><code class="bg-neutral-100 px-1 rounded">早点去排队吧，免得到时候等太久。</code><br>
                ・<strong>恨不得（今すぐ〜したいほどだ） / 宁可…也不…（むしろ〜しても…しない）</strong>
              </p>
            </div>

            <div class="space-y-1.5 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900">【Day 44】納得・決断・コスパ：「毕竟 / 索性 / 划得来・划不来」</h4>
              <p class="text-neutral-600 text-xs sm:text-sm">
                ・<strong>毕竟（なんといっても） / 索性（いっそのこと）：</strong><code class="bg-neutral-100 px-1 rounded">既然都这么百搭，索性一起买了吧！</code><br>
                ・<strong>划得来（割に合う・お得だ） / 划不来（割に合わない・損だ）</strong>
              </p>
            </div>

            <div class="space-y-1.5 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900">【Day 45】苦労の達成・時間余裕・割り切り：「好不容易 / 来得及・来不及 / 大不了」</h4>
              <p class="text-neutral-600 text-xs sm:text-sm">
                ・<strong>好不容易（やっとのことで）：</strong><code class="bg-neutral-100 px-1 rounded">我好不容易才叫到一辆车。</code><br>
                ・<strong>来得及（間に合う） / 大不了（最悪〜すればいい）</strong>
              </p>
            </div>

            <div class="space-y-1.5 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900">【Day 46】一般論・本音・理由追加：「按理说 / 说白了 / 再说」</h4>
              <p class="text-neutral-600 text-xs sm:text-sm">
                ・<strong>按理说（理屈から言えば） / 说白了（はっきり言ってしまえば）：</strong>建前と本音をスマートに切り分ける大人の表現<br>
                ・<strong>再说（それに・おまけに）：</strong>断りや判断の理由を追加補強する接続詞
              </p>
            </div>

            <div class="space-y-1.5 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900">【Day 47】安堵・必然・気遣い：「幸亏 / 免不了 / 保重」</h4>
              <p class="text-neutral-600 text-xs sm:text-sm">
                ・<strong>幸亏（幸いなことに）：</strong><code class="bg-neutral-100 px-1 rounded">幸亏随身带了常备药，不然今天可真难受死了。</code><br>
                ・<strong>免不了（〜は避けられない） / 保重（お大事に・体を大切にする）</strong>
              </p>
            </div>

            <div class="space-y-1.5 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900">【Day 48】貴重・逆張り偶然・納得：「难得 / 偏偏 / 怪不得」</h4>
              <p class="text-neutral-600 text-xs sm:text-sm">
                ・<strong>难得（めったにない・せっかく） / 怪不得（道理で〜なわけだ）</strong><br>
                ・<strong>偏偏（あいにく・よりによって）：</strong><code class="bg-neutral-100 px-1 rounded">平时都不下雨，偏偏今天忘带伞的时候下起了大雨。</code>
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Comprehensive Dialogue -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 総仕上げ実践会話：Week 7 シーン横断ミックス（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('难得周末有空聚一次，结果偏偏遇到大暴雨，我好不容易才打到车赶过来，幸亏没迟到太久！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">Aさん（难得 ＋ 偏偏 ＋ 好不容易 ＋ 幸亏！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Nándé zhōumò yǒukòng jù yí cì, jiéguǒ piānpiān yùdào dà bàoyǔ, wǒ hǎobùróngyì cái dǎdào chē gǎn guòlái, xìngkuī méi chídào tài jiǔ!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">难得周末有空聚一次，结果偏偏遇到大暴雨，我好不容易才打到车赶过来，幸亏没迟到太久！</p>
                <p class="text-xs text-neutral-500">めったにない週末の空き時間に集まれたのに、よりによって豪雨に遭ってしまって、やっとのことでタクシーを捕まえて駆けつけたよ、幸いあまり遅刻せずに済んだ！</p>
              </div>
            </div>

            <div onclick="speak('雨天路滑，安全第一嘛！快坐下点菜吧，我特意提前来占了靠窗的位子，免得到时候排队等太久。今天这顿算我的，千万别跟我抢！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">Bさん（免得 ＋ 今天这顿算我的！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Yǔtiān lù huá, ānquán dì-yī ma! Kuài zuòxià diǎncài ba, wǒ tèyì tíqián lái zhàn le kàochuāng de wèizi, miǎnde dào shíhou páiduì děng tài jiǔ. Jīntiān zhè dùn suàn wǒ de, qiānwàn bié gēn wǒ qiǎng!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">雨天路滑，安全第一嘛！快坐下点菜吧，我特意提前来占了靠窗的位子，免得到时候排队等太久。今天这顿算我的，千万别跟我抢！</p>
                <p class="text-xs text-neutral-500">雨の日は道が滑りやすいし、安全第一だよ！早く座って注文しよう、その時になって長く並ばないようにわざわざ早めに来て窓際の席を取っておいたんだ。今日の食事は私の奢りだから、絶対に私と取り合わないでね！</p>
              </div>
            </div>

            <div onclick="speak('你太贴心了！说白了，大家平时工作都忙，能像这样坐下来好好聊聊天，比什么都珍贵。来，先喝口热茶暖暖身子！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">Aさん（说白了 ＋ 温かい締めくくり！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Nǐ tài tiēxīn le! Shuōbáile, dàjiā píngshí gōngzuò dōu máng, néng xiàng zhèyàng zuò xiàlái hǎohāo liáoliao tiān, bǐ shénme dōu zhēnguì. Lái, xiān hē kǒu rèchá nuǎnnuan shēnzi!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">你太贴心了！说白了，大家平时工作都忙，能像这样坐下来好好聊聊天，比什么都珍贵。来，先喝口热茶暖暖身子！</p>
                <p class="text-xs text-neutral-500">本当に気配りがすごいね！はっきり言ってしまえば、みんな普段は仕事で忙しいんだから、こうやって座ってゆっくりおしゃべりできることが何よりも貴重だよ。さあ、まずは温かいお茶を一口飲んで体を温めよう！</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Week 7 Final Exam (6 Questions) -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Week 7 修了認定！全6シーン総合テスト（全6問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">6 Questions</span>
          </div>

          <!-- Q1 (Day 43) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. Day 43 復習：グルメ・レストラン編</span>
            <p class="font-medium text-neutral-900">「早めに出発してレストランに並ぼうよ、その時になって長く待ちすぎないように（我们早点出发吧，[ ]到时候等太久）」の空欄に入る接続詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 免得 (miǎnde) は望ましくない事態を防ぐ「〜しないように・さもないと」です。', '不正解！ 幸亏 は「幸いなことに・おかげで」を表す副詞です。', '我们早点出发吧，免得到时候等太久')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 免得 (miǎnde)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 免得 (miǎnde) は望ましくない事態を防ぐ「〜しないように・さもないと」です。', '不正解！ 幸亏 は「幸いなことに・おかげで」を表す副詞です。', '我们早点出发吧，免得到时候等太久')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 幸亏 (xìngkuī)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 (Day 44) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. Day 44 復習：ショッピング・コスパ編</span>
            <p class="font-medium text-neutral-900">「割引後でたった200元なんて、本当にお得すぎる（打完折才两百块，真的太[ ]了！）」の空欄に入る表現は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(2, 0, 0, '正解！ 划得来 (huádelái) は支払う費用や労力に見合う「割に合う・お得だ」を表します。', '不正解！ 走不开 (zǒubukāi) は「用事があって抜けられない」という意味です。', '打完折才两百块，真的太划得来了')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 划得来 (huádelái)</button>
              <button onclick="checkQuiz(2, 1, 0, '正解！ 划得来 (huádelái) は支払う費用や労力に見合う「割に合う・お得だ」を表します。', '不正解！ 走不开 (zǒubukāi) は「用事があって抜けられない」という意味です。', '打完折才两百块，真的太划得来了')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 走不开 (zǒubukāi)</button>
            </div>
            <div id="q2-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q3 (Day 45) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. Day 45 復習：タイピングテスト（チケットの便変更）</span>
            <p class="font-medium text-neutral-900">「次の便に予約変更しよう（咱们干脆[ ]下一趟吧！）」の空欄2文字（gǎiqiān）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['改签', '改簽'], '改签')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 (Day 46) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. Day 46 復習：穴埋め問題（手が空く・時間が取れる）</span>
            <p class="font-medium text-neutral-900">「明日の午前中にならないと手が空かない（明天上午才能腾出[ ]来）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>明天上午才能腾出</span>
              <span onclick="revealAnswer(4, 'shǒu (手)', '腾出手来')" id="q4-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>来</span>
            </div>
          </div>

          <!-- Q5 (Day 47) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. Day 47 復習：体調不良・薬局編</span>
            <p class="font-medium text-neutral-900">「薬局で『眠くならない』風邪薬を探しているとき、空欄に入る表現は？（请问有没有[ ]的感冒药？）」</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(5, 0, 0, '正解！ 不犯困 (bú fànkùn) は「眠気が出ない・眠くならない」を表す薬局の必須表現です。', '不正解！ 水泄不通 は「水も漏らさないほどの大渋滞」を表す四字熟語です。', '请问有没有不犯困的感冒药')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 不犯困 (bú fànkùn)</button>
              <button onclick="checkQuiz(5, 1, 0, '正解！ 不犯困 (bú fànkùn) は「眠気が出ない・眠くならない」を表す薬局の必須表現です。', '不正解！ 水泄不通 は「水も漏らさないほどの大渋滞」を表す四字熟語です。', '请问有没有不犯困的感冒药')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 水泄不通 (shuǐxièbùtōng)</button>
            </div>
            <div id="q5-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q6 (Day 48) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q6. Day 48 復習：総合フレーズ</span>
            <p class="font-medium text-neutral-900">「最近このドラマに完全に沼落ちして、一発でファンになっちゃった！」の中国語フレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(6, '我最近彻底入坑这部剧了，直接被圈粉了！', '我最近彻底入坑这部剧了，直接被圈粉了！')" id="q6-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 49 Special • Week 7 Finale Classic
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 周杰伦（Jay Chou）『稻香』に学ぶ日常の幸せと「珍惜」の表現
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              Week 7 の締めくくりは、日常の小さな幸せや友人・故郷への感謝を温かく歌った国民的名曲から、心に響く中国語表現を味わおう！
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
              <strong>【楽曲コラム：『稻香』と日常の小さな幸せ】</strong><br>
              2008年に発表された周杰伦の代表的ヒーリング・ソング。忙しい毎日の中で壁にぶつかったときでも、身近にある笑顔や温かい記憶に目を向ければ何度でも歩き出せるというメッセージが込められており、世代を超えて中華圏の人々の心を支え続けています。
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
                  <span class="font-bold text-lg text-rose-950">珍惜一切，就算没有拥有</span>
                  <button onclick="speak('珍惜一切，就算没有拥有')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 pinyin-text font-medium">Zhēnxī yíqiè, jiùsuàn méiyǒu yōngyǒu</p>
                <p class="text-neutral-700 font-medium">すべてを大切にしよう、たとえ手に入れていなくても</p>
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
                  <span class="font-bold text-neutral-900">動詞「珍惜 (zhēnxī / 大切にする)」と譲歩の接続詞「就算 (jiùsuàn / たとえ〜でも)」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  <code class="bg-neutral-200 px-1 rounded">珍惜</code> は時間・友情・機会など「目に見えない貴重なものを大切に慈しむ」ときに使う重要動詞です（例：<code class="bg-neutral-200 px-1 rounded">珍惜眼前人</code>＝目の前の人を大切にする）。また、<code class="bg-neutral-200 px-1 rounded">就算……</code> は口語で非常によく使われる「たとえ〜だとしても」を表す譲歩の接続詞で、日常会話の表現力を一段と引き上げてくれます。Week 7 完了おめでとうございます！
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
