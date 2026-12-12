const day58Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="smartphone" class="w-3.5 h-3.5"></i>
            <span>Day 58 Scene Mastery (Week 9 • Day 2)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 58: SNS・ネットトレンド・キャッシュレス＆ライブコマース生活攻略 ＆ 重要表現（动不动 / 眼看着 / 冲着）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Modern Digital Life, Live Commerce &amp; Social Media Slang:</strong>
              <span class="ml-1 text-neutral-300">
                現在の中国語圏の日常に欠かせない「SNSでのバズ・口コミ（种草／拔草）・ライブコマースのクーポン争奪戦・QRコード決済と割り勘・宅配ステーション受け取り」まで、リアルな現代口語をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：SNS・キャッシュレス＆ライブ通販編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            SNSの投稿を見て欲しくなる瞬間から、ライブ配信でのまとめ買い、スマホ決済、地雷回避レビューまで、現地の若者や同僚との会話で飛び交う6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('最近小红书上到处都在刷屏这家咖啡馆，我也被彻底种草了！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Viral Posts &amp; Getting Hooked (种草)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">最近小红书上到处都在刷屏这家咖啡馆，我也被彻底种草了！</p>
              <p class="text-xs text-rose-600 font-medium">Zuìjìn Xiǎohóngshū shàng dàochù dōu zài shuāpíng zhè jiā kāfēiguǎn, wǒ yě bèi chèdǐ zhòngcǎo le!</p>
              <p class="text-xs text-neutral-600">「最近RED（小紅書）の至る所でこのカフェの投稿がタイムラインを埋め尽くしていて（刷屏）、私もすっかり欲しくなっちゃった（被种草）！」SNSの口コミで購買意欲が湧くことを <code class="bg-neutral-100 px-1 rounded">种草 (zhòngcǎo)</code> と言います。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('昨晚蹲在直播间抢到了半价优惠券，再凑单买两件性价比超高！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Live Commerce &amp; Bundle Deals</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">昨晚蹲在直播间抢到了半价优惠券，再凑单买两件性价比超高！</p>
              <p class="text-xs text-rose-600 font-medium">Zuówǎn dūn zài zhíbōjiān qiǎngdào le bànjià yōuhuìquàn, zài còudān mǎi liǎng jiàn xìngjiàbǐ chāo gāo!</p>
              <p class="text-xs text-neutral-600">「昨晩ライブ配信ルーム（直播间）に張り付いて半額クーポンをゲットして、さらに割引適用額までまとめ買い（凑单）したらコスパ（性价比）が超最高だった！」中国ECセールの定番用語です。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('出门根本不用带钱包，直接手机扫码买单，待会儿咱们微信AA就行！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Cashless QR Payment &amp; Splitting Bills</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">出门根本不用带钱包，直接手机扫码买单，待会儿咱们微信AA就行！</p>
              <p class="text-xs text-rose-600 font-medium">Chūmén gēnběn búyòng dài qiánbāo, zhíjiē shǒujī sǎomǎ mǎidān, dāihuìr zánmen Wēixìn AA jiù xíng!</p>
              <p class="text-xs text-neutral-600">「出かける時は財布なんて全然持ち歩く必要ないよ、直接スマホでQR決済（扫码买单）して、あとでWeChatで割り勘（AA）すればOK！」キャッシュレス生活の基本フレーズです。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('多亏看了评论区的真实测评，差点就跟风买回来踩雷了，果断拔草！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Authentic Reviews &amp; Avoiding Duds (拔草)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">多亏看了评论区的真实测评，差点就跟风买回来踩雷了，果断拔草！</p>
              <p class="text-xs text-rose-600 font-medium">Duōkuī kàn le pínglùnqū de zhēnshí cèpíng, chàdiǎn jiù gēnfēng mǎi huílái cǎiléi le, guǒduàn bácǎo!</p>
              <p class="text-xs text-neutral-600">「コメント欄のリアルなレビュー（测评）を見たおかげで、危うく流行りに乗って買って失敗する（踩雷）ところだった、きっぱり買うのをやめた（拔草）よ！」</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('睡前本来只想看五分钟短视频，结果算法太懂我，一刷就停不下来！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Short Videos &amp; Algorithm Rabbit Hole</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">睡前本来只想看五分钟短视频，结果算法太懂我，一刷就停不下来！</p>
              <p class="text-xs text-rose-600 font-medium">Shuìqián běnlái zhǐ xiǎng kàn wǔ fēnzhōng duǎnshìpín, jiéguǒ suànfǎ tài dǒng wǒ, yì shuā jiù tíng bu xiàlái!</p>
              <p class="text-xs text-neutral-600">「寝る前に本当は5分だけショート動画を見るつもりだったのに、アルゴリズム（算法）が私の好みを分かりすぎていて、見始めたら止まらなくなった！」共感度100%の日常会話です。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('麻烦把快递直接放在家门口或者楼下的驿站吧，我晚上回去再取。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Delivery &amp; Parcel Pickup Stations</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">麻烦把快递直接放在家门口或者楼下的驿站吧，我晚上回去再取。</p>
              <p class="text-xs text-rose-600 font-medium">Máfan bǎ kuàidì zhíjiē fàng zài jiāménkǒu huòzhě lóuxià de yìzhàn ba, wǒ wǎnshang huíqù zài qǔ.</p>
              <p class="text-xs text-neutral-600">「宅配便は直接玄関のドアの前か階下の宅配ステーション（驿站）に置いておいてください、夜帰ってから受け取ります。」ネット通販の受け取り指示に必須の一言です。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：生きた口語で差がつく重要表現（「动不动 / 眼看着 / 冲着」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 何かというとすぐ〜する「动不动 (dòngbudòng)」と、みるみる変化する「眼看着 (yǎnkànzhe)」</h4>
              <p class="text-neutral-600">
                ・<strong>动不动（ちょっとしたことですぐ〜する・ややもすると〜する）：</strong>頻度が高すぎることへの驚きや呆れを込める超頻出副詞です（後ろに <code class="bg-neutral-100 px-1 rounded">就</code> を伴うことが多いです）。<br>
                例：<code class="bg-neutral-100 px-1 rounded">他动不动就熬夜刷手机，难怪白天总是没精神。</code>（彼は何かというとすぐ夜更かししてスマホをいじる、昼間いつも元気がないのも無理はない）<br>
                ・<strong>眼看着（目の前でみるみるうちに・まもなく〜しそうだ）：</strong>状況が急速に進行する臨場感を表します。<br>
                例：<code class="bg-neutral-100 px-1 rounded">眼看着倒计时只剩最后三秒，优惠券瞬间就被抢光了！</code>（カウントダウンが残り3秒になるのを目の当たりにした瞬間、クーポンはあっという間に争奪戦でなくなった！）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 目的・評判・魅力に惹かれて行動する「冲着 (chòngzhe / 〜目当てで・〜に惹かれて)」</h4>
              <p class="text-neutral-600">
                ※この場合の「冲」は第4声（<code class="bg-neutral-100 px-1 rounded">chòng</code>）で発音します。「特定の評判・メリット・人の誠意などを目当てにして行動する」ことを表すネイティブ必須の口語表現です。<br>
                ・<code class="bg-neutral-100 px-1 rounded">大家都是冲着这家店的口碑和超高性价比来的。</code>（みんなこの店の口コミと超高いコスパ目当てで来ているんだ）<br>
                ・<code class="bg-neutral-100 px-1 rounded">冲着你这么真诚的推荐，我决定今晚就去直播间蹲一蹲！</code>（君がそこまで本気で勧めてくれるのに免じて、今晩さっそくライブ配信を覗いてみることにするよ！）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：SNSで話題のカフェ＆クーポン活用作戦（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('你看小红书了吗？最近到处都在刷屏那家新开的复古咖啡馆，大家都是冲着他家的限定甜品去的！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">Aさん（「刷屏」＋「冲着」でトレンド話題を切り出す！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Nǐ kàn Xiǎohóngshū le ma? Zuìjìn dàochù dōu zài shuāpíng nà jiā xīnkāi de fùgǔ kāfēiguǎn, dàjiā dōu shì chòngzhe tājiā de xiàndìng tiánpǐn qù de!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">你看小红书了吗？最近到处都在刷屏那家新开的复古咖啡馆，大家都是冲着他家的限定甜品去的！</p>
                <p class="text-xs text-neutral-500">RED見た？最近どこもかしこも新しくオープンしたレトロカフェの投稿で持ちきりで、みんなあそこの限定スイーツ目当てで行ってるんだよ！</p>
              </div>
            </div>

            <div onclick="speak('我早就被种草啦！不过听说周末排队动不动就要等两个小时，咱们不如工作日下午抽空去吧。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">Bさん（「被种草」＋「动不动」で混雑を回避する提案！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Wǒ zǎo jiù bèi zhòngcǎo la! Búguò tīngshuō zhōumò páiduì dòngbudòng jiù yào děng liǎng ge xiǎoshí, zánmen bùrú gōngzuòrì xiàwǔ chōukòng qù ba.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">我早就被种草啦！不过听说周末排队动不动就要等两个小时，咱们不如工作日下午抽空去吧。</p>
                <p class="text-xs text-neutral-500">とっくにチェック済み（被种草）だよ！でも週末の行列は何かというとすぐ2時間待ちになるらしいから、平日の午後に時間を作って行ったほうがよさそうだね。</p>
              </div>
            </div>

            <div onclick="speak('好主意！对了，我昨晚蹲在直播间还抢到了他家的团购代金券，两张一起买性价比超高，到时候直接扫码核销就行。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">Aさん（「直播间」＋「扫码核销」でスマートにクーポン活用！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Hǎo zhǔyi! Duì le, wǒ zuówǎn dūn zài zhíbōjiān hái qiǎngdào le tājiā de tuángòu dàijīnquàn, liǎng zhāng yìqǐ mǎi xìngjiàbǐ chāo gāo, dào shíhou zhíjiē sǎomǎ héxiāo jiù xíng.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">好主意！对了，我昨晚蹲在直播间还抢到了他家的团购代金券，两张一起买性价比超高，到时候直接扫码核销就行。</p>
                <p class="text-xs text-neutral-500">いいアイデア！そうそう、昨晩ライブ配信に張り付いてあそこの共同購入クーポン（团购代金券）もゲットしたんだ、2枚セットだとコスパ超最高で、当日直接QRコードで消込（核销）すればOKだよ。</p>
              </div>
            </div>

            <div onclick="speak('太给力了！那我先把券钱微信转给你，咱们可千万别踩雷，去之前再看一眼最新评论区的真实测评！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">Bさん（「太给力了！」＋「踩雷」＋「测评」で念入りチェック！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Tài gěilì le! Nà wǒ xiān bǎ quànqián Wēixìn zhuǎn gěi nǐ, zánmen kě qiānwàn bié cǎiléi, qù zhīqián zài kàn yì yǎn zuìxīn pínglùnqū de zhēnshí cèpíng!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">太给力了！那我先把券钱微信转给你，咱们可千万别踩雷，去之前再看一眼最新评论区的真实测评！</p>
                <p class="text-xs text-neutral-500">頼もしすぎる！じゃあ先にクーポン代をWeChatで送金するね、絶対ハズレ（踩雷）を引かないように、行く前にもう一度最新コメント欄のリアルなレビューを見ておこう！</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 58 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. SNSトレンド語彙：欲しくなる vs 買うのをやめる</span>
            <p class="font-medium text-neutral-900">SNSの口コミを見て「すっかり欲しくなった（魅了された）」を表すネット用語は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 种草 (zhòngcǎo) は心の中に欲求の草が生える＝「口コミで欲しくなる」、逆に買うのをやめることは 拔草 (bácǎo) と言います。', '不正解！ 拔草 (bácǎo) は「（レビューを見て）買うのをやめる・熱が冷める」という反対の意味になります。', '我也被彻底种草了')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 种草 (zhòngcǎo)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 种草 (zhòngcǎo) は心の中に欲求の草が生える＝「口コミで欲しくなる」、逆に買うのをやめることは 拔草 (bácǎo) と言います。', '不正解！ 拔草 (bácǎo) は「（レビューを見て）買うのをやめる・熱が冷める」という反対の意味になります。', '我也被彻底种草了')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 拔草 (bácǎo)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：何かというとすぐ〜する</span>
            <p class="font-medium text-neutral-900">「彼は何かというとすぐ夜更かししてスマホを見る（他动[ ]动就熬夜刷手机）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>他动</span>
              <span onclick="revealAnswer(2, 'bù (不)', '他动不动就熬夜刷手机')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>动就熬夜刷手机</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：割引適用額までまとめ買いする</span>
            <p class="font-medium text-neutral-900">「さらに割引条件までまとめ買いして2点買ったらコスパが超最高だった（再[ ]买两件性价比超高）」の空欄2文字（còudān）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['凑单', '湊單'], '再凑单买两件性价比超高')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：評判や魅力目当てで行動する</span>
            <p class="font-medium text-neutral-900">「みんなこの店の口コミと高いコスパ目当てで来ているんだ（大家都是[ ]这家店的口碑和性价比来的）」の空欄に入る介詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 冲着 (chòngzhe) は「〜目当てで・〜に惹かれて」と動機を表す超頻出表現です。', '不正解！ 未免 は「いささか〜すぎる」と控えめに指摘するときに使う副詞です。', '大家都是冲着这家店的口碑来的')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 冲着 (chòngzhe)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 冲着 (chòngzhe) は「〜目当てで・〜に惹かれて」と動機を表す超頻出表現です。', '不正解！ 未免 は「いささか〜すぎる」と控えめに指摘するときに使う副詞です。', '大家都是冲着这家店的口碑来的')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 未免 (wèimiǎn)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「出かける時は財布を持ち歩く必要はないよ、直接スマホでQR決済してあとで割り勘すればOK！」のフルフレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '出门不用带钱包，直接手机扫码买单，待会儿咱们AA就行！', '出门不用带钱包，直接手机扫码买单，待会儿咱们AA就行！')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 58 Special • Modern Indie Pop Sensation
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 告五人（Accusefive）『爱人错过』に学ぶ経験の「过」と接続詞「只是（ただ〜なだけだ）」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              SNSやショート動画でも大バズりし、現代の中華圏で圧倒的な人気を誇るバンドの名曲から、日常会話でもそのまま使える切なくキャッチーな中国語を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">爱人错过 (Àirén Cuòguò / Somewhere in Time)</h4>
                <p class="text-xs text-neutral-500">原唱：告五人 (Accusefive)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『爱人错过』と現代C-POPの新たなスタンダード】</strong><br>
              台湾・宜蘭出身の男女混成バンド告五人（Accusefive）が2019年に発表し、SNSやライブシーンを通じて中華圏全土で爆発的な人気を獲得した代表曲。「何百年も前にきっと君に愛してると言ったはずなのに、ただ君が忘れて僕も思い出せなかっただけ」というユニークで胸を打つフレーズが世代を超えて愛されています。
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
                  <span class="font-bold text-lg text-rose-950">我肯定在几百年前就说过爱你，只是你忘了，我也没记起</span>
                  <button onclick="speak('我肯定在几百年前就说过爱你，只是你忘了，我也没记起')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 font-medium">Wǒ kěndìng zài jǐ bǎi nián qián jiù shuōguo ài nǐ, zhǐshì nǐ wàng le, wǒ yě méi jìqǐ</p>
                <p class="text-neutral-700 font-medium">僕はきっと何百年も前から君に愛してると言っていたはずだ、ただ君が忘れてしまい、僕も思い出せなかっただけ</p>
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
                  <span class="font-bold text-neutral-900">軽やかな補足・逆接「只是（ただ〜なだけだ）」と結果補語「记起（思い出す）」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  前半の事実を受けつつ「ただし〜というだけなんだ」と理由や補足を添える <code class="bg-neutral-200 px-1 rounded">只是 (zhǐshì)</code> は、日常会話で「嫌いになったわけじゃない、ただ最近忙しいだけだよ（不是不喜欢，只是最近太忙了）」のように頻繁に使われる便利表現です。また、<code class="bg-neutral-200 px-1 rounded">记起</code> は「記憶を呼び起こす・思い出す（＝想起）」という意味で、否定形は <code class="bg-neutral-200 px-1 rounded">没记起</code> となります。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
