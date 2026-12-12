const day62Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="palette" class="w-3.5 h-3.5"></i>
            <span>Day 62 Scene Mastery (Week 9 • Day 6)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 62: アート・映画・読書＆知的な感想を語る表現攻略 ＆ 重要表現（未必 / 共鸣 / 耐人寻味）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Art, Cinema, Literature &amp; Nuanced Critique:</strong>
              <span class="ml-1 text-neutral-300">
                「ただ『面白かった・感動した』だけでなく、作品のどこに心を動かされたのかを自分の言葉で語りたい！」——美術展の鑑賞（看展）、映画のカメラワークや余白（留白）の解釈、読書感想まで、知的な会話が弾む表現をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：美術展・映画鑑賞・読書感想編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            没入型アート展の感想から、文芸映画の映像美、小説の「余白（留白）」の解釈、商業大作とミニシアター作品の比較まで、知的な会話でそのまま使える6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('周末我去美术馆看了一场当代艺术展，那种沉浸式的光影设计特别震撼。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Art Exhibition &amp; Immersive Design</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">周末我去美术馆看了一场当代艺术展，那种沉浸式的光影设计特别震撼。</p>
              <p class="text-xs text-rose-600 font-medium">Zhōumò wǒ qù měishùguǎn kàn le yì chǎng dāngdài yìshùzhǎn, nà zhǒng chénjìnshì de guāngyǐng shèjì tèbié zhènhàn.</p>
              <p class="text-xs text-neutral-600">「週末に美術館で現代アート展（当代艺术展）を観てきましたが、あの没入型（沉浸式）の光と影のデザインには心を揺さぶられました（震撼）。」展示会に行くことを中国語では <code class="bg-neutral-100 px-1 rounded">看展 (kànzhǎn)</code> と言います。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('这部文艺片的镜头语言非常细腻，虽然节奏慢了一点，但越看越耐人寻味。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Cinematography &amp; Nuanced Storytelling</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">这部文艺片的镜头语言非常细腻，虽然节奏慢了一点，但越看越耐人寻味。</p>
              <p class="text-xs text-rose-600 font-medium">Zhè bù wényìpiàn de jìngtóu yǔyán fēicháng xìnì, suīrán jiézòu màn le yìdiǎn, dàn yuè kàn yuè nàirénxúnwèi.</p>
              <p class="text-xs text-neutral-600">「この文芸映画の映像表現（镜头语言）は非常に繊細で、テンポは少しゆっくりですが、観れば観るほど味わい深いです（耐人寻味）。」映画好き同士の会話で重宝する褒め言葉です。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('作者在小说结尾处故意留下了很大的留白，让每个读者都能有自己的解读。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Open Endings &amp; Artistic Blank Space (留白)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">作者在小说结尾处故意留下了很大的留白，让每个读者都能有自己的解读。</p>
              <p class="text-xs text-rose-600 font-medium">Zuòzhě zài xiǎoshuō jiéwěi chù gùyì liúxià le hěn dà de liúbái, ràng měi ge dúzhě dōu néng yǒu zìjǐ de jiědú.</p>
              <p class="text-xs text-neutral-600">「作者は小説の結末部分にあえて大きな余白（留白）を残し、読者一人ひとりが自分なりの解釈（解读）を持てるようにしています。」水墨画の技法に由来する <code class="bg-neutral-100 px-1 rounded">留白</code> は文学・映画批評でも大活躍します。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('好的作品之所以能打动人心，正是因为它能引发观众内心深处的共鸣。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Emotional Resonance &amp; Empathy</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">好的作品之所以能打动人心，正是因为它能引发观众内心深处的共鸣。</p>
              <p class="text-xs text-rose-600 font-medium">Hǎo de zuòpǐn zhī suǒyǐ néng dǎdòng rénxīn, zhèng shì yīnwèi tā néng yǐnfā guānzhòng nèixīn shēnchù de gòngmíng.</p>
              <p class="text-xs text-neutral-600">「優れた作品が人の心を打つ（打动人心）理由は、まさに観客の心の奥底にある共鳴（共鸣）を呼び起こすことができるからです。」<code class="bg-neutral-100 px-1 rounded">之所以……是因为……</code> と組み合わせた知的な構文です。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('票房高的商业大片未必适合每一个人，有时候小众纪录片反而更有温度。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Blockbusters vs. Indie Documentaries</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">票房高的商业大片未必适合每一个人，有时候小众纪录片反而更有温度。</p>
              <p class="text-xs text-rose-600 font-medium">Piàofáng gāo de shāngyè dàpiàn wèibì shìhé měi yí ge rén, yǒushíhou xiǎozhòng jìlùpiàn fǎn'ér gèng yǒu wēndù.</p>
              <p class="text-xs text-neutral-600">「興行収入（票房）の高い商業超大作が必ずしもすべての人に合うとは限らず（未必）、時には通好みのドキュメンタリー（小众纪录片）の方がかえって温かみ（有温度）があります。」</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('每次读完一本发人深省的好书，我都习惯写几句书评把当时的感悟记录下来。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Book Reviews &amp; Capturing Insights</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">每次读完一本发人深省的好书，我都习惯写几句书评把当时的感悟记录下来。</p>
              <p class="text-xs text-rose-600 font-medium">Měi cì dúwán yì běn fārénshēnxǐng de hǎo shū, wǒ dōu xíguàn xiě jǐ jù shūpíng bǎ dāngshí de gǎnwù jìlù xiàlái.</p>
              <p class="text-xs text-neutral-600">「深く考えさせられる（发人深省）良書を一冊読み終えるたびに、私は数行のブックレビュー（书评）を書いてその時の気づきや感慨（感悟）を記録しておく習慣があります。」</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：知的な議論と感想で差がつく重要表現（「未必 / 共鸣 / 耐人寻味」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 断定を避けて冷静な視点を保つ副詞「未必 (wèibì / 必ずしも〜とは限らない)」</h4>
              <p class="text-neutral-600">
                「不一定」よりも少し洗練された響きを持ち、世間の評判や一般的な通念に対して「そうとは限らないのではないか」と客観的・論理的に反論するときに欠かせない副詞です。<br>
                ・<code class="bg-neutral-100 px-1 rounded">口碑爆棚的作品也未必合每个人的口味，审美本来就是很主观的。</code>（口コミが絶賛されている作品でも必ずしも全員の好みに合うとは限らない、美意識はもともと非常に主観的なものだから）<br>
                ・<code class="bg-neutral-100 px-1 rounded">改编自畅销小说的电影未必能超越原著的深度。</code>（ベストセラー小説を脚色した映画が、必ずしも原作の深みを超えられるとは限らない）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 心が響き合う「共鸣 (gòngmíng)」と、噛みしめるほど奥深い「耐人寻味 (nàirénxúnwèi)」</h4>
              <p class="text-neutral-600">
                ・<strong>共鸣（共鳴・心の響き合い）：</strong>動詞 <code class="bg-neutral-100 px-1 rounded">引发共鸣</code>（共鳴を呼び起こす）や <code class="bg-neutral-100 px-1 rounded">产生共鸣</code>（共鳴が生まれる）の形で使う定番の名詞です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">主角在异乡打拼的经历让许多年轻人产生了强烈的共鸣。</code>（主人公が異郷で奮闘する経験は、多くの若者に強い共鳴を生んだ）<br>
                ・<strong>耐人寻味（深く味わう価値がある・含蓄に富んで味わい深い）：</strong>一見シンプルでも、後からじわじわと意味が伝わってくる映画のラスト、絵画、文学表現を褒める最高の四字熟語です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">导演没有直接给出答案，而是用了一个耐人寻味的开放式结局。</code>（監督は直接答えを示すのではなく、含蓄に富んだオープンエンディングを用いた）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：美術館帰りのカフェで語るアート＆映画トーク（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('刚看完这场当代艺术展，你对哪件作品印象最深？我特别喜欢二楼那个用旧报纸和光影做的装置艺术。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">友人（「当代艺术展」＋「装置艺术」で感想を尋ねる！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Gāng kànwán zhè chǎng dāngdài yìshùzhǎn, nǐ duì nǎ jiàn zuòpǐn yìnxiàng zuì shēn? Wǒ tèbié xǐhuan èrlóu nàge yòng jiù bàozhǐ hé guāngyǐng zuò de zhuāngzhì yìshù.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">刚看完这场当代艺术展，你对哪件作品印象最深？我特别喜欢二楼那个用旧报纸和光影做的装置艺术。</p>
                <p class="text-xs text-neutral-500">今この現代アート展を観終わったばかりだけど、どの作品が一番印象に残った？僕は2階にあった古い新聞紙と光影を使ったインスタレーション（装置艺术）がすごく好きだったな。</p>
              </div>
            </div>

            <div onclick="speak('我也是！它没有用任何华丽的辞藻去说教，反而通过大量留白让人自己去思考时间的流逝，特别耐人寻味。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「留白」＋「耐人寻味」で作品の魅力を言語化！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Wǒ yě shì! Tā méiyǒu yòng rènhé huálì de cízǎo qù shuōjiào, fǎn'ér tōngguò dàliàng liúbái ràng rén zìjǐ qù sīkǎo shíjiān de liúshì, tèbié nàirénxúnwèi.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">我也是！它没有用任何华丽的辞藻去说教，反而通过大量留白让人自己去思考时间的流逝，特别耐人寻味。</p>
                <p class="text-xs text-neutral-500">私も！華美な言葉で説教するのではなく、かえってたっぷりの余白（留白）を通じて時の流れを自分で考えさせてくれて、とても味わい深かった（耐人寻味）よね。</p>
              </div>
            </div>

            <div onclick="speak('没错，艺术作品未必非要追求轰轰烈烈的视觉冲击，能和观者产生安静而持久的共鸣才最难得。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">友人（「未必」＋「产生共鸣」でアートの本質に言及！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Méicuò, yìshù zuòpǐn wèibì fēiyào zhuīqiú hōnghōnglièliè de shìjué chōngjī, néng gēn guānzhě chǎnshēng ānjìng ér chíjiǔ de gòngmíng cái zuì nándé.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">没错，艺术作品未必非要追求轰轰烈烈的视觉冲击，能和观者产生安静而持久的共鸣才最难得。</p>
                <p class="text-xs text-neutral-500">その通り、芸術作品は必ずしも派手な視覚的インパクトを追求する必要はなくて、鑑賞者と静かで持続的な共鳴を生み出せることこそ一番貴重だよね。</p>
              </div>
            </div>

            <div onclick="speak('说得真好！喝完这杯咖啡咱们顺路去旁边的独立书店逛逛吧，我正好想找几本关于电影美学的书。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「独立书店」＋「电影美学」で次の文化散策を提案！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Shuō de zhēn hǎo! Hēwán zhè bēi kāfēi zánmen shùnlù qù pángbiān de dúlì shūdiàn guàngguang ba, wǒ zhènghǎo xiǎng zhǎo jǐ běn guānyú diànyǐng měixué de shū.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">说得真好！喝完这杯咖啡咱们顺路去旁边的独立书店逛逛吧，我正好想找几本关于电影美学的书。</p>
                <p class="text-xs text-neutral-500">本当にいい言葉だね！このコーヒーを飲み終えたらついでに隣の独立系書店をぶらっと見て回ろうよ、ちょうど映画美学に関する本を何冊か探したかったんだ。</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 62 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. アート・文学語彙：あえて描き込まず想像に委ねる「余白」</span>
            <p class="font-medium text-neutral-900">「作者は小説の結末部分にあえて大きな余白を残し、読者が自分なりの解釈を持てるようにしている（作者在结尾处故意留下了很大的[ ]）」の空欄に入る芸術用語は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 留白 (liúbái) は水墨画の技法から転じて、映画・文学・デザインで「あえて語らず鑑賞者の想像に委ねる余白」を表す洗練された表現です。', '不正解！ 票房 (piàofáng) は映画の「興行収入・チケット売上」という意味です。', '作者在结尾处故意留下了很大的留白')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 留白 (liúbái)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 留白 (liúbái) は水墨画の技法から転じて、映画・文学・デザインで「あえて語らず鑑賞者の想像に委ねる余白」を表す洗練された表現です。', '不正解！ 票房 (piàofáng) は映画の「興行収入・チケット売上」という意味です。', '作者在结尾处故意留下了很大的留白')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 票房 (piàofáng)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：必ずしも〜とは限らない</span>
            <p class="font-medium text-neutral-900">「興行収入の高い商業超大作が必ずしもすべての人に合うとは限らない（票房高的商业大片未[ ]适合每一个人）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>票房高的商业大片未</span>
              <span onclick="revealAnswer(2, 'bì (必)', '商业大片未必适合每一个人')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>适合每一个人</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：心の響き合い・共感</span>
            <p class="font-medium text-neutral-900">「優れた作品は観客の心の奥底にある共鳴を呼び起こすことができる（好的作品能引发观众内心深处的[ ]）」の空欄2文字（gòngmíng）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['共鸣', '共鳴'], '引发观众内心深处的共鸣')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：深く味わう価値がある・含蓄に富む</span>
            <p class="font-medium text-neutral-900">「この文芸映画はテンポは少しゆっくりですが、観れば観るほど味わい深いです（这部文艺片虽然节奏慢了一点，但越看越[ ]）」の空欄に入る四字熟語は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 耐人寻味 (nàirénxúnwèi) は「じっくり噛みしめるほど深い意味や面白さが湧いてくる」という最高の褒め言葉です。', '不正解！ 手忙脚乱 (shǒumáng-jiǎoluàn) は「慌てふためく・てんてこ舞いする」という意味です。', '越看越耐人寻味')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 耐人寻味 (nàirénxúnwèi)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 耐人寻味 (nàirénxúnwèi) は「じっくり噛みしめるほど深い意味や面白さが湧いてくる」という最高の褒め言葉です。', '不正解！ 手忙脚乱 (shǒumáng-jiǎoluàn) は「慌てふためく・てんてこ舞いする」という意味です。', '越看越耐人寻味')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 手忙脚乱 (shǒumáng-jiǎoluàn)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「深く考えさせられる良書を一冊読み終えるたびに、私は数行のブックレビューを書いてその時の感悟を記録します。」の後半フレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '我都习惯写几句书评把当时的感悟记录下来。', '我都习惯写几句书评把当时的感悟记录下来。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 62 Special • Classical Aesthetics &amp; Poetic Lyricism
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 周杰伦（Jay Chou）『青花瓷』に学ぶ対比の接続詞「而（〜であるのに対し）」と中国伝統美学
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              名作詞家・方文山が宋代の青磁の美しさをモチーフに紡いだ「中国風（チャイニーズ・スタイル）」楽曲の最高峰から、絵画のように美しい中国語を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">青花瓷 (Qīnghuācí / Blue and White Porcelain)</h4>
                <p class="text-xs text-neutral-500">原唱：周杰伦 (Jay Chou) ／ 作词：方文山 (Vincent Fang)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『青花瓷』と「天青色」の美学】</strong><br>
              2007年に発表された周杰伦（ジェイ・チョウ）の代表作で、金曲奨「最優秀楽曲賞」「最優秀作詞賞」をダブル受賞した名曲。中国陶磁器の至宝・汝窯（じょよう）の神秘的な青磁色「天青色」は、雨上がりの空の色と同じように職人が人為的に作れるものではなく「霧雨の空を待って初めて生まれる」という伝承から、愛する人を静かに待ち続ける情景を描き出しています。（※歌詞全文はGoogle検索で「周杰伦 青花瓷 歌词」と検索してご確認ください）
            </p>
          </div>

          <!-- 歌詞フレーズセクション -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-6">
            <div class="flex justify-between items-center border-b border-neutral-200 pb-3">
              <h4 class="text-md font-bold text-neutral-900 flex items-center space-x-2">
                <i data-lucide="mic" class="w-4 h-4 text-rose-600"></i>
                <span>不朽の一節を聴いてみよう</span>
              </h4>
            </div>

            <div class="space-y-4 text-xs sm:text-sm">
              <div class="p-4 rounded-xl border-2 border-rose-200 bg-rose-50/30 hover-lift transition space-y-1">
                <div class="flex justify-between items-start">
                  <span class="font-bold text-lg text-rose-950">天青色等烟雨，而我在等你</span>
                  <button onclick="speak('天青色等烟雨，而我在等你')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 font-medium">Tiānqīngsè děng yānyǔ, ér wǒ zài děng nǐ</p>
                <p class="text-neutral-700 font-medium">天青色の磁器は霧雨の訪れを待ち、そして私はあなたを待っている</p>
                <p class="text-[11px] text-neutral-400 pt-1">出典：周杰伦『青花瓷』</p>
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
                  <span class="font-bold text-neutral-900">並列・対比の接続詞「而 (ér / そして・一方で）」による知的なリズム</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  このフレーズはわずか10文字の中に、自然の摂理（<code class="bg-neutral-200 px-1 rounded">天青色等烟雨</code>）と人の想い（<code class="bg-neutral-200 px-1 rounded">我在等你</code>）を接続詞 <code class="bg-neutral-200 px-1 rounded">而 (ér)</code> で美しく対比させています。<code class="bg-neutral-200 px-1 rounded">而</code> は会話やエッセイ、レビューなどで2つの事柄を洗練されたリズムで対比させるときに非常に役立つ万能接続詞です（例：<code class="bg-neutral-200 px-1 rounded">有些电影追求热闹的特效，而真正经典的电影往往触动心灵</code>＝派手な特撮を追求する映画もあれば、一方で本当に名作と呼ばれる映画は往々にして心を揺さぶる）。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
