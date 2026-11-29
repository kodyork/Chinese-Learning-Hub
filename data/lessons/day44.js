const day44Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
            <span>Day 44 Scene Mastery (Week 7 • Day 2)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 44: ショッピング・試着・返品交換攻略 ＆ 重要表現（毕竟 / 索性 / 划得来・划不来）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Week 7 Real-Life Scenes & Native Nuances:</strong>
              <span class="ml-1 text-neutral-300">
                サイズやシルエットの細かな相談、コスパの良さ、初期不良や返品交換の交渉まで、買い物シーンのリアル会話と納得・決断を表す重要表現をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：ショッピング・試着・返品交換編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            店員さんへのサイズ確認から、試着後の感想、割引チェック、そして交換・返品の丁寧な交渉まで、ショッピングで即戦力になる6フレーズです。タップして発音を聴いてみましょう！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('请问这件有大一码的吗？我可以试穿一下吗？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Asking for Sizes & Trying On</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">请问这件有大一码的吗？我可以试穿一下吗？</p>
              <p class="text-xs text-rose-600 font-medium">Qǐngwèn zhè jiàn yǒu dà yì mǎ de ma? Wǒ kěyǐ shìchuān yíxià ma?</p>
              <p class="text-xs text-neutral-600">「すみません、これのワンサイズ上（大一码）はありますか？ちょっと試着してもいいですか？」ワンサイズ下なら <code class="bg-neutral-100 px-1 rounded">小一码 (xiǎo yì mǎ)</code> に変えるだけで応用できます。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('版型挺显瘦的，就是袖子稍微有点长。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Checking Fit & Silhouette</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">版型挺显瘦的，就是袖子稍微有点长。</p>
              <p class="text-xs text-rose-600 font-medium">Bǎnxíng tǐng xiǎnshòu de, jiùshì xiùzi shāowēi yǒudiǎn cháng.</p>
              <p class="text-xs text-neutral-600">「シルエット（版型）がすごく細見え（显瘦）するけど、ただ袖が少しだけ長いかな。」試着室の前で友達や店員さんと話すときの超リアル表現です。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('面料摸起来很舒服，性价比也挺高的。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Material & Cost Performance</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">面料摸起来很舒服，性价比也挺高的。</p>
              <p class="text-xs text-rose-600 font-medium">Miànliào mō qǐlái hěn shūfu, xìngjiàbǐ yě tǐng gāo de.</p>
              <p class="text-xs text-neutral-600">「生地（面料）の手触りがすごく気持ちいいし、コスパ（性价比）もかなり高いね。」品質と価格のバランスを褒めるときの鉄板フレーズです。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('请问现在买的话有什么优惠活动吗？能用券吗？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Discounts & Coupons</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">请问现在买的话有什么优惠活动吗？能用券吗？</p>
              <p class="text-xs text-rose-600 font-medium">Qǐngwèn xiànzài mǎi de huà yǒu shénme yōuhuì huódòng ma? Néng yòng quàn ma?</p>
              <p class="text-xs text-neutral-600">「すみません、今買うと何か割引キャンペーン（优惠活动）はありますか？クーポン（券）は使えますか？」お会計前に一言聞くだけでお得になることが多いです。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('不好意思，这件衣服有点开线，能帮我换一件新的吗？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Exchanging a Defective Item</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">不好意思，这件衣服有点开线，能帮我换一件新的吗？</p>
              <p class="text-xs text-rose-600 font-medium">Bù hǎoyìsi, zhè jiàn yīfu yǒudiǎn kāixiàn, néng bāng wǒ huàn yí jiàn xīn de ma?</p>
              <p class="text-xs text-neutral-600">「すみません、この服が少しほつれている（开线）んですが、新しいものに交換してもらえますか？」在庫から綺麗なものを持ってきてもらうときの丁寧な表現です。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('如果不合适的话，七天之内可以无理由退换吗？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Return & Exchange Policy</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">如果不合适的话，七天之内可以无理由退换吗？</p>
              <p class="text-xs text-rose-600 font-medium">Rúguǒ bù héshì de huà, qī tiān zhīnèi kěyǐ wúlǐyóu tuìhuàn ma?</p>
              <p class="text-xs text-neutral-600">「もし合わなかった場合、7日以内なら無条件で返品・交換（退换）できますか？」中国の通販や店舗で定番の「7日間無理由返品制度」を確認するフレーズです。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：買い物・判断で差がつく重要表現（「毕竟 / 索性 / 划得来・划不来」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 納得の理由を示す「毕竟 (bìjìng)」と、思い切った決断「索性 (suǒxìng)」</h4>
              <p class="text-neutral-600">
                ・<strong>毕竟（なんといっても・結局のところ）：</strong>最も根本的な理由を挙げて「〜なのだから仕方ない／〜なんだから当然だ」と結論を裏付けるB2必須の副詞です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">这件大衣虽然有点贵，但毕竟是纯羊毛的，能穿好几年。</code>（このコートは少し高いけれど、なんといっても純ウール製だから何年も着られるよ）<br>
                ・<strong>索性（いっそのこと・思い切って）：</strong>迷った末に「それならもう〜してしまおう！」と踏み切る決断を表す副詞です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">既然两个颜色都这么百搭，索性一起买了吧！</code>（どちらもこんなに合わせやすい色なんだから、いっそのこと両方買っちゃおうよ！）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② コスパ・損得を表す離合動詞「划得来 (huádelái) / 划不来 (huábulái)」</h4>
              <p class="text-neutral-600">
                支払うお金や労力に対して見返りがあるかどうか（割に合う・合わない）を判断する、ネイティブの買い物会話の超頻出表現です。<br>
                ・<strong>划得来（割に合う・お得だ）：</strong><code class="bg-neutral-100 px-1 rounded">打完折才两百块，真的太划得来了！</code>（割引後でたった200元なんて、本当にお得すぎる！）<br>
                ・<strong>划不来（割に合わない・損だ）：</strong><code class="bg-neutral-100 px-1 rounded">专门跑一趟退货太费时间了，有点划不来。</code>（わざわざ返品しに行くのは時間がかかりすぎて、ちょっと割に合わないな）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：セレクトショップで迷ったときのリアルなやり取り（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('这件风衣版型真不错，穿上特别显瘦！不过价格稍微有点超出预算了。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">Aさん</span>
                <span class="font-bold text-lg text-neutral-900 block">Zhè jiàn fēngyī bǎnxíng zhēn búcuò, chuān shàng tèbié xiǎnshòu! Búguò jiàgé shāowēi yǒudiǎn chāochū yùsuàn le.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">这件风衣版型真不错，穿上特别显瘦！不过价格稍微有点超出预算了。</p>
                <p class="text-xs text-neutral-500">このトレンチコートはシルエットがすごくいいね、着るとすごく細見えする！ただ値段が少しだけ予算オーバーかな。</p>
              </div>
            </div>

            <div onclick="speak('一分钱一分货嘛！毕竟面料和做工都这么讲究，而且现在商场正好有满减活动，算下来其实挺划得来的。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">Bさん（「毕竟」＋「划得来」！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Yì fēn qián yì fēn huò ma! Bìjìng miànliào hé zuògōng dōu zhème jiǎngjiu, érqiě xiànzài shāngchǎng zhènghǎo yǒu mǎnjiǎn huódòng, suàn xiàlái qíshí tǐng huádelái de.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">一分钱一分货嘛！毕竟面料和做工都这么讲究，而且现在商场正好有满减活动，算下来其实挺划得来的。</p>
                <p class="text-xs text-neutral-500">値段相応の品質だよ！なんといっても生地も縫製もこんなにこだわっているし、それに今ショッピングモールでちょうど購入額に応じた割引キャンペーンをやっているから、計算すると実はかなりお得だよ。</p>
              </div>
            </div>

            <div onclick="speak('你这么一分析还真是！那我索性连那条围巾一起搭着买了吧，省得以后还得专门跑一趟。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">Aさん（「索性」で思い切った決断！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Nǐ zhème yì fēnxī hái zhēn shì! Nà wǒ suǒxìng lián nà tiáo wéijīn yìqǐ dāzhe mǎi le ba, shěngde yǐhòu hái děi zhuānmén pǎo yí tàng.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">你这么一分析还真是！那我索性连那条围巾一起搭着买了吧，省得以后还得专门跑一趟。</p>
                <p class="text-xs text-neutral-500">君にそう分析されると確かにそうだね！じゃあ、いっそのことあのマフラーも合わせて一緒に買っちゃおうかな、後でわざわざ買いに来る手間が省けるしね。</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 44 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. シーン語彙：試着室での感想</span>
            <p class="font-medium text-neutral-900">服を試着して「この服はシルエットがすごく細見えする！」と褒めるときの定番表現は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 显瘦 (xiǎnshòu) は「スリムに見える・細見えする」を表すショッピング必須単語です。', '不正解！ 开线 (kāixiàn) は服の縫い目が「ほつれる」という意味です。', '显瘦')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 显瘦 (xiǎnshòu)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 显瘦 (xiǎnshòu) は「スリムに見える・細見えする」を表すショッピング必須単語です。', '不正解！ 开线 (kāixiàn) は服の縫い目が「ほつれる」という意味です。', '显瘦')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 开线 (kāixiàn)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：コスパ（コストパフォーマンス）</span>
            <p class="font-medium text-neutral-900">「コスパがとても高い（性[ ]比很高）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>性</span>
              <span onclick="revealAnswer(2, 'jià (价)', '性价比')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>比很高</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：返品・交換</span>
            <p class="font-medium text-neutral-900">「7日以内なら無条件で返品・交換できますか？（七天之内可以无理由[ ]吗？）」の空欄2文字（tuìhuàn）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['退换', '退換'], '退换')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：思い切った決断を表す「索性」</span>
            <p class="font-medium text-neutral-900">「どちらもこんなに合わせやすい色なんだから、いっそのこと両方買っちゃおう！（既然两个颜色都这么百搭，[ ]一起买了吧！）」の空欄に入る副詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 索性 (suǒxìng) は迷った末に「いっそのこと・思い切って」と決断するときに使う副詞です。', '不正解！ 毕竟 は「なんといっても・結局のところ」と根本的な理由を挙げる副詞です。', '既然两个颜色都这么百搭，索性一起买了吧')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 索性 (suǒxìng)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 索性 (suǒxìng) は迷った末に「いっそのこと・思い切って」と決断するときに使う副詞です。', '不正解！ 毕竟 は「なんといっても・結局のところ」と根本的な理由を挙げる副詞です。', '既然两个颜色都这么百搭，索性一起买了吧')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 毕竟 (bìjìng)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「このコートは少し高いけれど、なんといっても純ウール製だから何年も着られるよ。」のフルフレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '这件大衣虽然有点贵，但毕竟是纯羊毛的，能穿好几年。', '这件大衣虽然有点贵，但毕竟是纯羊毛的，能穿好几年。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 44 Special • Stylish Urban Ballad
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 蔡健雅（Tanya Chua）『红色高跟鞋』に学ぶ比較・形容の洗練表現
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              ファッションアイテム「赤いハイヒール」をモチーフにした大人気ソングから、対象の魅力を的確に言い表す表現を学ぼう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">红色高跟鞋 (Hóngsè Gāogēnxié / Red High Heels)</h4>
                <p class="text-xs text-neutral-500">原唱：蔡健雅 (Tanya Chua)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『红色高跟鞋』と都会的なセンス】</strong><br>
              シンガポール出身のシンガーソングライター蔡健雅が2008年に発表した代表的ヒット曲。「ショーウィンドウの中で一目惚れした一足の赤いハイヒール」への愛着を通して、理想の相手への惹かれる気持ちを軽やかなジャズ・ポップ調のメロディに乗せて歌い上げています。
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
                  <span class="font-bold text-lg text-rose-950">该怎么形容你最贴切，拿什么跟你作比较才特别</span>
                  <button onclick="speak('该怎么形容你最贴切，拿什么跟你作比较才特别')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 pinyin-text font-medium">Gāi zěnme xíngróng nǐ zuì tiēqiè, ná shénme gēn nǐ zuò bǐjiào cái tèbié</p>
                <p class="text-neutral-700 font-medium">どうやって君を形容すれば一番ぴったりくるだろう、何を持ってきて君と比べれば特別だと言えるだろう</p>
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
                  <span class="font-bold text-neutral-900">「形容…贴切（ぴったり形容する）」と介詞「拿…跟…作比较（〜を持って…と比較する）」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  <code class="bg-neutral-200 px-1 rounded">贴切 (tiēqiè)</code> は言葉や比喩が状況・対象に「しっくり当てはまる・的確である」ことを表すハイレベルな形容詞です。また、<code class="bg-neutral-200 px-1 rounded">拿 A 跟 B 作比较</code>（Aを材料にしてBと比較する）は、買い物で2つの商品を比べる際にも「<code class="bg-neutral-200 px-1 rounded">拿这两件作比较</code>（この2着を比べてみる）」のように応用できる便利なフレーズです。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
