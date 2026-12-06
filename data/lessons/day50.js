const day50Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="film" class="w-3.5 h-3.5"></i>
            <span>Day 50 Scene Mastery (Week 8 • Day 1)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 50: 映画・ドラマ・本の感想トーク攻略 ＆ 重要表現（令人 / 值得一提的是 / 归根结底）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Week 8 Expressive Conversations & Native Nuances:</strong>
              <span class="ml-1 text-neutral-300">
                「面白い・感動した」の一歩先へ！展開のテンポや伏線回収、感情移入、余韻の深さを語るネイティブの感想表現と、レビュー・批評で映える重要構文をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：映画・ドラマ・本の感想トーク編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            ストーリーの展開・演技力・原作との比較・ネタバレ配慮・鑑賞後の余韻まで、好きな作品の魅力を生き生きと語れる6フレーズです。タップして発音を聴いてみましょう！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('这部电影的剧情紧凑，最后的反转完全出乎意料！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Fast-Paced Plot & Plot Twist</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">这部电影的剧情紧凑，最后的反转完全出乎意料！</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Zhè bù diànyǐng de jùqíng jǐncòu, zuìhòu de fǎnzhuǎn wánquán chūhū yìliào!</p>
              <p class="text-xs text-neutral-600">「この映画はストーリーの展開がテンポよく（紧凑）、最後のどんでん返し（反转）が完全に予想外だった！」映画やサスペンスの感想で真っ先に使いたい定番表現です。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('主角的演技太有代入感了，看得我眼泪止不住地流。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Immersion & Emotional Acting</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">主角的演技太有代入感了，看得我眼泪止不住地流。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Zhǔjué de yǎnjì tài yǒu dàirùgǎn le, kàn de wǒ yǎnlèi zhǐbuzhù de liú.</p>
              <p class="text-xs text-neutral-600">「主役の演技に感情移入しすぎて（代入感）、見ていて涙が止まらなかったよ。」作品の世界に引き込まれる感覚を表す <code class="bg-neutral-100 px-1 rounded">代入感 (dàirùgǎn)</code> は超頻出語彙です。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('这本小说文笔很细腻，越往后读越让人深思。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Thought-Provoking Writing</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">这本小说文笔很细腻，越往后读越让人深思。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Zhè běn xiǎoshuō wénbǐ hěn xìnì, yuè wǎng hòu dú yuè ràng rén shēnsī.</p>
              <p class="text-xs text-neutral-600">「この小説は文章表現（文笔）がとても繊細で、読み進めるほど深く考えさせられる。」読書感想やエッセイについて語るときの知的でスマートなフレーズです。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('说实话，虽然翻拍得不错，但还是原著更有味道。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Remake vs. Original Book</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">说实话，虽然翻拍得不错，但还是原著更有味道。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Shuō shíhuà, suīrán fānpāi de búcuò, dàn háishi yuánzhù gèng yǒu wèidào.</p>
              <p class="text-xs text-neutral-600">「正直なところ、リメイク・実写化（翻拍）も悪くないけれど、やっぱり原作（原著）のほうが味わい深いね。」小説原作のドラマや映画を語るときの鉄板比較表現です。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('我就不剧透了，总之绝对值得你周末刷一遍！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Recommending Without Spoilers</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我就不剧透了，总之绝对值得你周末刷一遍！</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Wǒ jiù bú jùtòu le, zǒngzhī juéduì zhídé nǐ zhōumò shuā yí biàn!</p>
              <p class="text-xs text-neutral-600">「ネタバレ（剧透）はやめておくけど、とにかく週末に一度観る価値が絶対あるよ！」ちなみに2回目を見返すことは <code class="bg-neutral-100 px-1 rounded">二刷 (èrshuā)</code> と言います。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('它的配乐和画面质感都堪称一绝，后劲特别大。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Soundtrack & Lingering Impact</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">它的配乐和画面质感都堪称一绝，后劲特别大。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Tā de pèiyuè hé huàmiàn zhìgǎn dōu kānchēng yìjué, hòujìn tèbié dà.</p>
              <p class="text-xs text-neutral-600">「劇伴音楽（配乐）も映像の質感も最高峰で、観終わった後の余韻（后劲）がすごく強い。」直後にジワジワ効いてくる余韻を <code class="bg-neutral-100 px-1 rounded">后劲大</code> と表現します。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：感想・レビューで差がつく重要表現（「令人 / 值得一提的是 / 归根结底」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 深い感動や印象を表す「令人 (lìngrén / 人を〜させる)」</h4>
              <p class="text-neutral-600">
                口語の <code class="bg-neutral-100 px-1 rounded">让人</code> と同じ「（人々に）〜という感情を抱かせる」という意味ですが、<code class="bg-neutral-100 px-1 rounded">令人</code> は少し引き締まった洗練された響きを持ち、後ろに2音節の動詞・形容詞句（<code class="bg-neutral-100 px-1 rounded">令人感动</code> 感動させる / <code class="bg-neutral-100 px-1 rounded">令人难忘</code> 忘れがたい / <code class="bg-neutral-100 px-1 rounded">令人拍案叫绝</code> 思わず膝を打って絶賛する）を伴うのが特徴です。<br>
                ・<code class="bg-neutral-100 px-1 rounded">结局虽然有点遗憾，但整体依然是一部令人感动的佳作。</code>（結末は少し切ないけれど、全体としてはやはり心を打つ名作だ）<br>
                ・<code class="bg-neutral-100 px-1 rounded">演员对细节的处理非常到位，实在令人佩服。</code>（俳優の細部の演じ分けが実に見事で、本当に感服する）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 特筆点を挙げる「值得一提的是 (zhídé yì tí de shì)」と、本質をまとめる「归根结底 (guīgēn-jiédǐ)」</h4>
              <p class="text-neutral-600">
                ・<strong>值得一提的是（特筆すべきは・とりわけ挙げる価値があるのは）：</strong>作品や出来事の魅力を語る際、「他にも良い点はあるけれど、特に注目してほしいのは〜だ」と焦点を絞る定番のつなぎ表現です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">这部剧的画面很精致，更值得一提的是它的台词功底。</code>（このドラマは映像も精巧だけれど、さらに特筆すべきはセリフの完成度の高さだ）<br>
                ・<strong>归根结底（結局のところ・突き詰めれば）：</strong>さまざまな要素を挙げたあと、根本的な理由や核心を一言で結論づける成語です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">好作品之所以能打动观众，归根结底还是因为足够真诚。</code>（良い作品が観客の心を打つことができるのは、結局のところ十分に誠実だからだ）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：話題のサスペンス映画を語り合うリアルなやり取り（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('你昨天推荐的那部悬疑片我昨晚一口气看完了！剧情太紧凑了，尤其是结局的反转，实在令人拍案叫绝！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">Aさん（「剧情紧凑」＋「令人拍案叫绝」！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Nǐ zuótiān tuījiàn de nà bù xuányípiàn wǒ zuówǎn yìkǒuqì kànwán le! Jùqíng tài jǐncòu le, yóuqí shì jiéjú de fǎnzhuǎn, shízài lìngrén pāi'àn-jiàojué!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">你昨天推荐的那部悬疑片我昨晚一口气看完了！剧情太紧凑了，尤其是结局的反转，实在令人拍案叫绝！</p>
                <p class="text-xs text-neutral-500">昨日君がおすすめしてくれたあのサスペンス映画、昨晩一気に観終わったよ！展開がすごくテンポよくて、特に結末のどんでん返しは本当に思わず膝を打つほど見事だった！</p>
              </div>
            </div>

            <div onclick="speak('对吧！我当时也是看得后劲特别大。更值得一提的是，导演在前半部分埋了好多伏笔，二刷的时候才发现处处都是细节。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">Bさん（「后劲特别大」＋「值得一提的是」＋「伏笔・二刷」！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Duì ba! Wǒ dāngshí yě shì kàn de hòujìn tèbié dà. Gèng zhídé yì tí de shì, dǎoyǎn zài qiánbàn bùfen mái le hǎoduō fúbǐ, èrshuā de shíhou cái fāxiàn chùchù dōu shì xìjié.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">对吧！我当时也是看得后劲特别大。更值得一提的是，导演在前半部分埋了好多伏笔，二刷的时候才发现处处都是细节。</p>
                <p class="text-xs text-neutral-500">でしょ！私も観たときすごく余韻が残ったんだ。さらに特筆すべきは、監督が前半部分にたくさんの伏線（埋伏笔）を張っていて、2周目を観たときに至る所が細かい仕掛けだらけだと気づくんだよ。</p>
              </div>
            </div>

            <div onclick="speak('难怪评分这么高！说实话，现在市面上的商业片不少，但真正能留住人心的，归根结底还是得靠扎实的剧本啊。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">Aさん（「归根结底」で核心をまとめる！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Nánguài píngfēn zhème gāo! Shuō shíhuà, xiànzài shìmiàn shàng de shāngyèpiàn bù shǎo, dàn zhēnzhèng néng liúzhù rénxīn de, guīgēn-jiédǐ háishi děi kào zhāshi de jùběn a.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">难怪评分这么高！说实话，现在市面上的商业片不少，但真正能留住人心的，归根结底还是得靠扎实的剧本啊。</p>
                <p class="text-xs text-neutral-500">道理で評価がこんなに高いわけだ！正直、今世の中には商業映画が少なくないけれど、本当に人の心を掴んで離さないのは、結局のところしっかりした脚本にかかっているんだね。</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 50 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. シーン語彙：ネタバレ</span>
            <p class="font-medium text-neutral-900">映画や小説の感想を話すとき、「ネタバレはやめておくね（我就不[ ]了）」の空欄に入る単語は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 剧透 (jùtòu) は物語の結末や展開を明かす「ネタバレ（をする）」を表す超頻出語彙です。', '不正解！ 原著 (yuánzhù) は映像化作品の元になった「原作」という意味です。', '我就不剧透了')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 剧透 (jùtòu)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 剧透 (jùtòu) は物語の結末や展開を明かす「ネタバレ（をする）」を表す超頻出語彙です。', '不正解！ 原著 (yuánzhù) は映像化作品の元になった「原作」という意味です。', '我就不剧透了')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 原著 (yuánzhù)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：鑑賞後の余韻</span>
            <p class="font-medium text-neutral-900">「観終わった後の余韻がすごく強い（后[ ]特别大）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>后</span>
              <span onclick="revealAnswer(2, 'jìn (劲)', '后劲特别大')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>特别大</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：感情移入・没入感</span>
            <p class="font-medium text-neutral-900">「主役の演技に感情移入しすぎる（主角的演技太有[ ]感了）」の空欄2文字（dàirù）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['代入'], '代入感')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：特筆すべきポイントを挙げる</span>
            <p class="font-medium text-neutral-900">「このドラマは映像も精巧だけれど、さらに特筆すべきはセリフの完成度だ（这部剧的画面很精致，更[ ]它的台词功底）」の空欄に入るフレーズは？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 值得一提的是 (zhídé yì tí de shì) はレビューや感想で「特筆すべきは〜だ」と注目点を挙げる表現です。', '不正解！ 归根结底 は「結局のところ・突き詰めれば」と根本的な結論をまとめる成語です。', '更值得一提的是它的台词功底')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 值得一提的是 (zhídé yì tí de shì)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 值得一提的是 (zhídé yì tí de shì) はレビューや感想で「特筆すべきは〜だ」と注目点を挙げる表現です。', '不正解！ 归根结底 は「結局のところ・突き詰めれば」と根本的な結論をまとめる成語です。', '更值得一提的是它的台词功底')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 归根结底 (guīgēn-jiédǐ)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「良い作品が観客の心を打つことができるのは、結局のところ十分に誠実だからだ。」のフルフレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '好作品之所以能打动观众，归根结底还是因为足够真诚。', '好作品之所以能打动观众，归根结底还是因为足够真诚。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 50 Special • Iconic Film Theme Song
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 周杰伦（Jay Chou）『不能说的秘密』に学ぶ対比強調「不是…，是…」と経験の「曾」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              映画トーク回にぴったりな中華圏青春映画の金字塔の主題歌から、名セリフのように美しい中国語構文を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">不能说的秘密 (Bùnéng Shuō de Mìmì / Secret)</h4>
                <p class="text-xs text-neutral-500">原唱：周杰伦 (Jay Chou)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：映画『不能说的秘密』と伏線回収の傑作】</strong><br>
              2007年に周杰伦が初監督・主演・音楽を手がけて大ヒットした同名映画の主題歌。音楽学校の古いピアノを巡るタイムトラベルと切ない伏線回収を描いた本作は、まさに「2周目（二刷）を観るとすべての意味が分かる」映画の代表格として今も愛されています。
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
                  <span class="font-bold text-lg text-rose-950">最美的不是下雨天，是曾与你躲过雨的屋檐</span>
                  <button onclick="speak('最美的不是下雨天，是曾与你躲过雨的屋檐')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 pinyin-text font-medium">Zuì měi de bú shì xiàyǔtiān, shì céng yǔ nǐ duǒguò yǔ de wūyán</p>
                <p class="text-neutral-700 font-medium">最も美しいのは雨の日ではなく、かつて君と一緒に雨宿りをした軒先なんだ</p>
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
                  <span class="font-bold text-neutral-900">強調の対比「不是 A，是 B（AではなくBだ）」と「的」の省略による名詞句化</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  冒頭の <code class="bg-neutral-200 px-1 rounded">最美的</code> は後ろの名詞（<code class="bg-neutral-200 px-1 rounded">时光</code> や <code class="bg-neutral-200 px-1 rounded">记忆</code>）を省略し、「最も美しいもの」という名詞句を作っています。そこに <code class="bg-neutral-200 px-1 rounded">不是 A，是 B</code> を組み合わせることで、「本質はAではなくBなのだ」と印象的に言い切る、感想トークやスピーチでもそのまま応用できる名構文です。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
