const day46Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="briefcase" class="w-3.5 h-3.5"></i>
            <span>Day 46 Scene Mastery (Week 7 • Day 4)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 46: 職場・同僚との雑談・角を立てない断り攻略 ＆ 重要表現（按理说 / 说白了 / 再说）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Week 7 Real-Life Scenes & Native Nuances:</strong>
              <span class="ml-1 text-neutral-300">
                ランチの誘いや残業の労い、お誘いや急な依頼を角を立てずにやんわり断る大人の会話術まで、職場で信頼されるリアル表現と論理的な本音トーク構文をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：職場雑談・角を立てない断り編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            職場の同僚と距離を縮めるランチの誘いや労いから、どうしても都合がつかないときの角が立たない断り方まで、毎日使える実践フレーズ6選です！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('中午一起去吃饭吧，听说楼下新开了一家面馆。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Inviting Coworkers to Lunch</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">中午一起去吃饭吧，听说楼下新开了一家面馆。</p>
              <p class="text-xs text-rose-600 font-medium">Zhōngwǔ yìqǐ qù chīfàn ba, tīngshuō lóuxià xīn kāi le yì jiā miànguǎn.</p>
              <p class="text-xs text-neutral-600">「昼ごはん一緒に行こうよ、ビルの下に新しく麺屋さんがオープンしたらしいよ。」職場の雑談で一番自然にお誘いできる鉄板フレーズです。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('最近项目赶得紧，辛苦了，忙完这阵好好歇歇！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Appreciating Hard Work</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">最近项目赶得紧，辛苦了，忙完这阵好好歇歇！</p>
              <p class="text-xs text-rose-600 font-medium">Zuìjìn xiàngmù gǎn de jǐn, xīnkǔ le, mángwán zhè zhèn hǎohāo xiēxie!</p>
              <p class="text-xs text-neutral-600">「最近プロジェクトのスケジュールがタイトでお疲れさま、この山場を越えたらゆっくり休んでね！」忙しい同僚を気遣う温かい一言です。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('真不好意思，今晚家里有点事实在走不开，下次我请大家！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Politely Declining an Invitation</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">真不好意思，今晚家里有点事实在走不开，下次我请大家！</p>
              <p class="text-xs text-rose-600 font-medium">Zhēn bù hǎoyìsi, jīnwǎn jiālǐ yǒudiǎn shì shízài zǒubukāi, xià cì wǒ qǐng dàjiā!</p>
              <p class="text-xs text-neutral-600">「本当に申し訳ないんだけど、今夜は家でちょっと用事があってどうしても抜けられなくて（走不开）、次回みんなにご馳走するよ！」角を立てずに食事会を断る模範解答です。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('我手头这几个急活儿还没收尾，恐怕得明天上午才能腾出手来。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Negotiating Urgent Requests</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我手头这几个急活儿还没收尾，恐怕得明天上午才能腾出手来。</p>
              <p class="text-xs text-rose-600 font-medium">Wǒ shǒutóu zhè jǐ ge jíhuór hái méi shōuwěi, kǒngpà děi míngtiān shàngwǔ cái néng téngchū shǒu lái.</p>
              <p class="text-xs text-neutral-600">「今手元の急ぎの仕事（急活儿）がまだ片付いていなくて、おそらく明日の午前中にならないと手が空かない（腾出手来）と思います。」無理な即答を避けるプロの調整術です。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('多亏有你帮忙，不然我一个人真搞不定！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Thanking a Coworker's Help</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">多亏有你帮忙，不然我一个人真搞不定！</p>
              <p class="text-xs text-rose-600 font-medium">Duōkuī yǒu nǐ bāngmáng, bùrán wǒ yí ge rén zhēn gǎobudìng!</p>
              <p class="text-xs text-neutral-600">「君が手伝ってくれたおかげだよ、そうでなければ私一人では本当に片付かなかった（搞不定）！」同僚のモチベーションを上げる最高の感謝表現です。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('我这边弄完了，先走一步啦，你们也别太晚！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Leaving the Office Gracefully</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我这边弄完了，先走一步啦，你们也别太晚！</p>
              <p class="text-xs text-rose-600 font-medium">Wǒ zhèbiān nòngwán le, xiān zǒu yí bù la, nǐmen yě bié tài wǎn!</p>
              <p class="text-xs text-neutral-600">「私の方は終わったので、お先に失礼しますね（先走一步）、みんなもあまり遅くならないようにね！」日本の「お先に失礼します」にあたる自然な退勤挨拶です。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：大人の議論・理由説明で差がつく重要表現（「按理说 / 说白了 / 再说」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 一般論から切り出す「按理说 (ànlǐshuō)」と、本質を突く「说白了 (shuōbáile)」</h4>
              <p class="text-neutral-600">
                ・<strong>按理说（理屈から言えば・本来なら）：</strong>一般的なルールや常識をまず認めた上で、その後に「但是 / 可（しかし実際は〜）」と例外や現実の難しさを続けるときの万能クッション表現です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">按理说周末不应该加班，可这次客户催得实在太急了。</code>（理屈から言えば週末に残業すべきではないけれど、今回はクライアントの催促があまりにも急でね）<br>
                ・<strong>说白了（はっきり言ってしまえば・要するに）：</strong>建前や遠回しな言い方をやめて、核心・本音をズバリ言い表すときの超ネイティブな挿入句です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">说白了，大家并不是怕累，而是希望努力能被看到。</code>（はっきり言ってしまえば、みんな疲れるのを嫌がっているのではなく、努力が認められることを望んでいるんだ）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 理由を追加する接続詞「再说 (zàishuō / それに・おまけに)」</h4>
              <p class="text-neutral-600">
                すでに1つ目の理由を述べたあと、「それに加えてさらに〜という事情もある」とダメ押しの理由を付け足すときに使います（口語では断りの理由を補強するのに非常に便利です）。<br>
                ・<code class="bg-neutral-100 px-1 rounded">今晚我得早点回去，家里还有事；再说明天一早还有重要会议呢。</code>（今夜は早めに帰らないといけないんだ、家に用事があるし、それに明日の朝一番に重要な会議もあるからね）<br>
                ※なお、文末で「<code class="bg-neutral-100 px-1 rounded">以后再说吧</code>」のように動詞として使うと「また今度考えよう（先送りしよう）」という意味になります。
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：仕事終わりのお誘いを角を立てずに断るやり取り（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('最近项目赶得紧，大家都辛苦了！今晚部门打算聚餐放松一下，你也一起来吧？')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">同僚A（労い＋食事会のお誘い）</span>
                <span class="font-bold text-lg text-neutral-900 block">Zuìjìn xiàngmù gǎn de jǐn, dàjiā dōu xīnkǔ le! Jīnwǎn bùmén dǎsuàn jùcān fàngsōng yíxià, nǐ yě yìqǐ lái ba?</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">最近项目赶得紧，大家都辛苦了！今晚部门打算聚餐放松一下，你也一起来吧？</p>
                <p class="text-xs text-neutral-500">最近プロジェクトがタイトでみんなお疲れさま！今夜部署のみんなで食事会をしてリフレッシュしようと思ってるんだけど、君も一緒に来ない？</p>
              </div>
            </div>

            <div onclick="speak('按理说这么难得的聚会我肯定要去的，可真不好意思，今晚家里有点事实在走不开；再说明天一早我还得给客户做汇报呢。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「按理说」＋「走不开」＋「再说」！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Ànlǐshuō zhème nándé de jùhuì wǒ kěndìng yào qù de, kě zhēn bù hǎoyìsi, jīnwǎn jiālǐ yǒudiǎn shì shízài zǒubukāi; zàishuō míngtiān yìzǎo wǒ hái děi gěi kèhù zuò huìbào ne.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">按理说这么难得的聚会我肯定要去的，可真不好意思，今晚家里有点事实在走不开；再说明天一早我还得给客户做汇报呢。</p>
                <p class="text-xs text-neutral-500">理屈から言えばこんなめったにない集まりは絶対に行くべきなんだけど、本当に申し訳ない、今夜は家で用事があってどうしても抜けられなくて；それに明日の朝一番にクライアントへ報告もしないといけないんだ。</p>
              </div>
            </div>

            <div onclick="speak('完全理解，工作和家里要紧！那你先忙，等忙完这阵咱们再约，下次可不许推辞啦！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">同僚A（スマートなフォロー）</span>
                <span class="font-bold text-lg text-neutral-900 block">Wánquán lǐjiě, gōngzuò hé jiālǐ yàojǐn! Nà nǐ xiān máng, děng mángwán zhè zhèn zánmen zài yuē, xià cì kě bù xǔ tuīcí la!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">完全理解，工作和家里要紧！那你先忙，等忙完这阵咱们再约，下次可不许推辞啦！</p>
                <p class="text-xs text-neutral-500">よく分かるよ、仕事と家庭が大事だからね！じゃあ先に仕事片付けて、この山場が過ぎたらまた誘うから、次は断りなしだよ！</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 46 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. シーン語彙：手が空く・時間が取れる</span>
            <p class="font-medium text-neutral-900">急な仕事の依頼に対して「明日の午前中にならないと手が空かないと思います」と伝えるときの慣用表現は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 腾出手来 (téngchū shǒu lái) は「（別の作業から）手を空ける・時間が取れるようになる」を表す職場の超頻出表現です。', '不正解！ 先走一步 (xiān zǒu yí bù) は「お先に失礼します」の挨拶です。', '腾出手来')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 腾出手来 (téngchū shǒu lái)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 腾出手来 (téngchū shǒu lái) は「（別の作業から）手を空ける・時間が取れるようになる」を表す職場の超頻出表現です。', '不正解！ 先走一步 (xiān zǒu yí bù) は「お先に失礼します」の挨拶です。', '腾出手来')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 先走一步 (xiān zǒu yí bù)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：用事があって抜けられない</span>
            <p class="font-medium text-neutral-900">「今夜は用事があってどうしても抜けられない（今晚有点事实在走不[ ]）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>今晚有点事实在走不</span>
              <span onclick="revealAnswer(2, 'kāi (开)', '走不开')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：手におえない・片付かない</span>
            <p class="font-medium text-neutral-900">「私一人では本当に片付かない・無理だ（我一个人真[ ]！）」の空欄3文字（gǎobudìng）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字3文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['搞不定'], '搞不定')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：本音・核心を切り出す「说白了」</span>
            <p class="font-medium text-neutral-900">「はっきり言ってしまえば、みんな疲れるのを嫌がっているのではなく、努力が認められることを望んでいるんだ（[ ]，大家并不是怕累，而是希望努力能被看到）」の空欄に入る表現は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 说白了 (shuōbáile) は遠回しな言い方をやめて「はっきり言ってしまえば・要するに」と本質を述べる表現です。', '不正解！ 按理说 は「理屈から言えば・本来なら」という一般論の導入に使います。', '说白了，大家并不是怕累，而是希望努力能被看到')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 说白了 (shuōbáile)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 说白了 (shuōbáile) は遠回しな言い方をやめて「はっきり言ってしまえば・要するに」と本質を述べる表現です。', '不正解！ 按理说 は「理屈から言えば・本来なら」という一般論の導入に使います。', '说白了，大家并不是怕累，而是希望努力能被看到')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 按理说 (ànlǐshuō)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「理屈から言えば週末に残業すべきではないけれど、今回はクライアントの催促があまりにも急でね。」のフルフレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '按理说周末不应该加班，可这次客户催得实在太急了。', '按理说周末不应该加班，可这次客户催得实在太急了。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 46 Special • Working Generation Anthem
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 李荣浩（Li Ronghao）『年少有为』に学ぶ仮定の「假如」と四字熟語表現
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              仕事や人生の岐路に立つ大人たちの心を揺さぶる大ヒットバラードから、洗練された中国語表現を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">年少有为 (Niánshào Yǒuwéi / Young and Promising)</h4>
                <p class="text-xs text-neutral-500">原唱：李荣浩 (Li Ronghao)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『年少有为』と働く世代のリアルな共感】</strong><br>
              シンガーソングライター李荣浩が2018年にリリースした代表曲。「若い頃は経済的な余裕や自信がなく大切な人を守れなかったけれど、今や仕事で成功を収めて『年少有为（若くして成功した有望な人物）』と呼ばれるようになった」というほろ苦いストーリーが、キャリアを積む多くの社会人の共感を呼びました。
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
                  <span class="font-bold text-lg text-rose-950">假如我年少有为不自卑，懂得什么是珍贵</span>
                  <button onclick="speak('假如我年少有为不自卑，懂得什么是珍贵')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 pinyin-text font-medium">Jiǎrú wǒ niánshào yǒuwéi bú zìbēi, dǒngde shénme shì zhēnguì</p>
                <p class="text-neutral-700 font-medium">もしも僕が若くして成功を収めて卑屈にならず、何が本当に大切なのかを分かっていたなら</p>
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
                  <span class="font-bold text-neutral-900">反実仮想にも使える「假如 (jiǎrú)」と評価の成語「年少有为 (niánshào yǒuwéi)」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  <code class="bg-neutral-200 px-1 rounded">假如</code> は「もし〜ならば」を表す仮定の接続詞で、特に「現実とは異なる過去や現在を思い描く（もしあの時〜だったら）」文脈でよく使われます。また、<code class="bg-neutral-200 px-1 rounded">年少有为</code> は「若くして才能を発揮し将来有望である・成功している」という最大級の褒め言葉の四字熟語です。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
