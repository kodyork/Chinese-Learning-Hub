const day70Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/35 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-24 -left-24 w-72 h-72 bg-amber-950/20 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="award" class="w-3.5 h-3.5"></i>
            <span>Day 70 Grand Finale (Week 10 • Day 7 • Complete!)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 70: 70日総仕上げ・中国語の美学・詩的表現・ことわざ＆総合ディスカッション攻略 ＆ 重要表現（行百里者半九十 / 水到渠成 / 殊途同归）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Grand Finale — Aesthetics, Poetic Wisdom &amp; Synthesis:</strong>
              <span class="ml-1 text-neutral-300">
                70日間・10週間にわたる学習の総仕上げです！『戦国策』『老子』『易経』や唐詩に息づく名言・成語を、現代の知的な対話・ビジネス・文学談義へ自然に織り込む技術と、「余白（留白）・趣（意境）」を味わう中国語の美学をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：古典の知恵・美学＆総合ディスカッション編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            仕上げの難しさを語る名言から、控えめで深い表現美、積み重ねが実る瞬間、異文化美学の共通点、新しい旅立ち、距離を超えた絆まで、人生や議論を彩る至高の6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('古人常说“行百里者半九十”，越是接近终点，越需要沉住气坚持到底。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Finishing Strong (行百里者半九十)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">古人常说“行百里者半九十”，越是接近终点，越需要沉住气坚持到底。</p>
              <p class="text-xs text-rose-600 font-medium">Gǔrén cháng shuō “xíng bǎilǐ zhě bàn jiǔshí”, yuè shì jiējìn zhōngdiǎn, yuè xūyào chénzhùqì jiānchí dàodǐ.</p>
              <p class="text-xs text-neutral-600">「昔から『百里を行く者は九十を半ばとす』と言うように、ゴールに近づくほど落ち着きを保ち（沉住气）、最後までやり抜くことが求められます。」『戦国策』に由来し、最後の1割が一番難しいことを表します。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('真正高级的表达往往润物细无声，不靠华丽的修辞，却能久久留在人心。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Subtle Aesthetic Power (润物细无声)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">真正高级的表达往往润物细无声，不靠华丽的修辞，却能久久留在人心。</p>
              <p class="text-xs text-rose-600 font-medium">Zhēnzhèng gāojí de biǎodá wǎngwǎng rùnwù xì wúshēng, bú kào huálì de xiūcí, què néng jiǔjiǔ liú zài rénxīn.</p>
              <p class="text-xs text-neutral-600">「本当に洗練された表現は往々にして静かに染み渡り（润物细无声）、華美な修辞（修辞）に頼らなくとも長く人の心に残ります。」杜甫『春夜喜雨』に由来する、控えめな影響力を讃える名句です。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('学语言没有捷径，只要把日常积累做到位，流利表达自然会水到渠成。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Natural Mastery (水到渠成)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">学语言没有捷径，只要把日常积累做到位，流利表达自然会水到渠成。</p>
              <p class="text-xs text-rose-600 font-medium">Xué yǔyán méiyǒu jiéjìng, zhǐyào bǎ rìcháng jīlěi zuò dàowèi, liúlì biǎodá zìrán huì shuǐdào-qúchéng.</p>
              <p class="text-xs text-neutral-600">「語学に近道（捷径）はありませんが、日々の積み重ね（积累 jīlěi）をしっかりやり切れば、流暢な表現は自然と実を結びます（水到渠成）。」水が至れば自然と溝ができる＝機が熟して成功する、という成語です。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('中日的表达习惯虽然各有千秋，但对分寸感与意境的追求其实是殊途同归。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Shared Artistic Ideal (殊途同归)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">中日的表达习惯虽然各有千秋，但对分寸感与意境的追求其实是殊途同归。</p>
              <p class="text-xs text-rose-600 font-medium">Zhōng-Rì de biǎodá xíguàn suīrán gèyǒu-qiānqiū, dàn duì fēncùngǎn yǔ yìjìng de zhuīqiú qíshí shì shūtú-tóngguī.</p>
              <p class="text-xs text-neutral-600">「日中の表現習慣にはそれぞれに良さ（各有千秋）がありますが、ちょうど良い加減（分寸感）や情景と情緒の広がり（意境）を追求する点では、道が異なっても行き着く先は同じ（殊途同归）です。」</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('正如老子所言“千里之行，始于足下”，今天完成七十天打卡，其实也是下一段旅程的新起点。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">New Beginning (千里之行，始于足下)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">正如老子所言“千里之行，始于足下”，今天完成七十天打卡，其实也是下一段旅程的新起点。</p>
              <p class="text-xs text-rose-600 font-medium">Zhèngrú Lǎozǐ suǒ yán “qiānlǐ zhī xíng, shǐ yú zúxià”, jīntiān wánchéng qīshí tiān dǎkǎ, qíshí yě shì xià yí duàn lǚchéng de xīn qǐdiǎn.</p>
              <p class="text-xs text-neutral-600">「まさに老子が述べた『千里の道も一歩から』の通り、今日70日間の継続（打卡）を達成したことも、実は次の旅路の新たな出発点なのです。」『道徳経』第64章の不朽の名言です。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('语言不仅是沟通工具，更是理解彼此的桥梁；所谓“海内存知己，天涯若比邻”，说的正是这种跨越距离的联结。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Bonds Across Distance (海内存知己)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">语言不仅是沟通工具，更是理解彼此的桥梁；所谓“海内存知己，天涯若比邻”，说的正是这种跨越距离的联结。</p>
              <p class="text-xs text-rose-600 font-medium">Yǔyán bùjǐn shì gōutōng gōngjù, gèngshì lǐjiě bǐcǐ de qiáoliáng; suǒwèi “hǎinèi cún zhījǐ, tiānyá ruò bǐlín”, shuō de zhèng shì zhè zhǒng kuàyuè jùlí de liánjié.</p>
              <p class="text-xs text-neutral-600">「言葉は単なる伝達ツールではなく、互いを理解する架け橋です。『海内に知己を存すれば、天涯も比隣の若し』とは、まさにこうした距離を超えた結びつきを言ったものです。」（唐・王勃の詩）</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：古典を現代の対話へ溶け込ませる技術（「行百里者半九十 / 水到渠成 / 殊途同归」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 名言を硬くせず引用する3つの導入フレーム</h4>
              <p class="text-neutral-600">
                成語や漢詩をそのままぽんと放り込むよりも、導入フレームでつなぐと一気にこなれた知的な中国語になります。<br>
                ・<code class="bg-neutral-100 px-1 rounded">古人常说 / 常言道“……”</code>（昔の人／ことわざによく言われるように「……」）<br>
                ・<code class="bg-neutral-100 px-1 rounded">正如……所言，“……”</code>（まさに〜が述べた通り、「……」）<br>
                ・<code class="bg-neutral-100 px-1 rounded">所谓“……”，说的正是……</code>（いわゆる「……」とは、まさに〜のことを指している）<br>
                ※「<strong>行百里者半九十</strong>」は「90里まで来てようやく半分＝締めの詰めが肝心」、「<strong>水到渠成</strong>」は「地道な蓄積が臨界点に達し、無理なく結果が訪れる」という対比で覚えておくと、スピーチや振り返りの結びで大活躍します。
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 70日間の集大成：表現の「格」を一段上げる合成ロジック</h4>
              <p class="text-neutral-600">
                ・<strong>各有千秋（それぞれの持ち味）× 殊途同归（到達点の共有）：</strong>異文化比較でどちらかに優劣をつけず、「違いを讃えつつ本質をつなぐ」最高に洗練されたペアです。<br>
                ・<strong>Week 9〜10 の接続骨格を総動員する：</strong><code class="bg-neutral-100 px-1 rounded">不可否认……，但……</code>（譲歩）＋ <code class="bg-neutral-100 px-1 rounded">与其……不如……</code>（再定義）＋ <code class="bg-neutral-100 px-1 rounded">归根结底</code>（本質提示）＋ <code class="bg-neutral-100 px-1 rounded">不仅……更（是）……</code>（強調）。これらに「<strong>意境</strong>（情景と心が響き合う余韻）」や「<strong>润物细无声</strong>（静かな浸透）」などの美学語彙を重ねると、ネイティブをも唸らせる説得力と品格が生まれます。
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：70日完走を祝う語学パートナーとの美学＆未来トーク（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">

            <div onclick="speak('不知不觉你已经坚持学了七十天中文！回想当初刚起步的时候，现在已经能聊商业谈判、宏观经济和文学美学了，真佩服你的毅力。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">友人（70日完走と多分野での成長を祝福！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Bùzhī-bùjué nǐ yǐjīng jiānchí xué le qīshí tiān Zhōngwén! Huíxiǎng dāngchū gāng qǐbù de shíhou, xiànzài yǐjīng néng liáo shāngyè tánpàn, hóngguān jīngjì hé wénxué měixué le, zhēn pèifu nǐ de yìlì.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">不知不觉你已经坚持学了七十天中文！回想当初刚起步的时候，现在已经能聊商业谈判、宏观经济和文学美学了，真佩服你的毅力。</p>
                <p class="text-xs text-neutral-500">気づけば（不知不觉）もう70日も中国語を続けてきたんだね！始めたばかりの頃を振り返ると、今ではビジネス交渉やマクロ経済、文学の美学まで語れるようになっていて、その継続力（毅力）には本当に感服するよ。</p>
              </div>
            </div>

            <div onclick="speak('其实刚开始也觉得门槛挺高的，但正应了那句“千里之行，始于足下”。每天累积一点点，到了后期很多表达竟然水到渠成了。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「正应了（yìng）」＋「千里之行」＋「水到渠成」で振り返る！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Qíshí gāng kāishǐ yě juéde ménkǎn tǐng gāo de, dàn zhèng yìng le nà jù “qiānlǐ zhī xíng, shǐ yú zúxià”. Měitiān lěijī yìdiǎndiǎn, dào le hòuqī hěn duō biǎodá jìngrán shuǐdào-qúchéng le.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">其实刚开始也觉得门槛挺高的，但正应了那句“千里之行，始于足下”。每天累积一点点，到了后期很多表达竟然水到渠成了。</p>
                <p class="text-xs text-neutral-500">実は最初はハードル（门槛）がかなり高いと感じていたけど、まさに「千里の道も一歩から」の言葉通り（正应了 yìng）だったよ。毎日少しずつ積み重ねていったら、後半にはたくさんの表現が自然と口をついて出るようになったんだ。</p>
              </div>
            </div>

            <div onclick="speak('说得太好了！而且你觉得中文最吸引你的地方是什么？我觉得它和日语虽然各有千秋，但那种点到为止、讲究意境的美感其实是殊途同归。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">友人（「各有千秋」＋「点到为止」＋「殊途同归」で言語の美学を語る！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Shuō de tài hǎo le! Érqiě nǐ juéde Zhōngwén zuì xīyǐn nǐ de dìfang shì shénme? Wǒ juéde tā hé Rìyǔ suīrán gèyǒu-qiānqiū, dàn nà zhǒng diǎndào-wéizhǐ, jiǎngjiu yìjìng de měigǎn qíshí shì shūtú-tóngguī.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">说得太好了！而且你觉得中文最吸引你的地方是什么？我觉得它和日语虽然各有千秋，但那种点到为止、讲究意境的美感其实是殊途同归。</p>
                <p class="text-xs text-neutral-500">本当にいい言葉だね！それに、中国語で一番惹かれるところはどこ？日本語とそれぞれ良さがあるけれど、多くを語らず核心だけ示唆する（点到为止）ところや情景の余韻（意境）を重んじる美意識は、実は行き着く先が同じだと思うんだ。</p>
              </div>
            </div>

            <div onclick="speak('完全同感！好的文字往往润物细无声，既能表达清晰的逻辑，也能传递细腻的情感。所谓“行百里者半九十”，七十天不是终点，而是更深入对话的新起点！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「润物细无声」＋「行百里者半九十」で堂々のフィナーレ！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Wánquán tónggǎn! Hǎo de wénzì wǎngwǎng rùnwù xì wúshēng, jì néng biǎodá qīngxī de luójí, yě néng chuándì xìnì de qínggǎn. Suǒwèi “xíng bǎilǐ zhě bàn jiǔshí”, qīshí tiān bú shì zhōngdiǎn, érshì gèng shēnrù duìhuà de xīn qǐdiǎn!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">完全同感！好的文字往往润物细无声，既能表达清晰的逻辑，也能传递细腻的情感。所谓“行百里者半九十”，七十天不是终点，而是更深入对话的新起点！</p>
                <p class="text-xs text-neutral-500">まったく同感だよ！良い言葉は往々にして静かに心に染み渡り、明晰な論理も繊細な感情も伝えてくれる。「百里を行く者は九十を半ばとす」と言うように、70日はゴールではなく、もっと深い対話への新しい出発点さ！</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 70 ファイナル実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. 古典の名言：終わりを全うすることの難しさ</span>
            <p class="font-medium text-neutral-900">「ゴール直前の最後の1割こそ最も難しく、気を引き締めるべきだ（古人常说“[ ]”，越是接近终点越需要沉住气）」の空欄に入る名言は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 行百里者半九十 (xíng bǎilǐ zhě bàn jiǔshí) は『戦国策』由来の名言で、最後の仕上げこそが道程の半分に匹敵するほど難しいという教えです。', '不正解！ 画饼充饥 (huàbǐng-chōngjī) は「絵に描いた餅で空腹を満たす＝空想で慰める」という意味です。', '古人常说“行百里者半九十”，越是接近终点，越需要沉住气坚持到底。')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 行百里者半九十 (xíng bǎilǐ zhě bàn jiǔshí)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 行百里者半九十 (xíng bǎilǐ zhě bàn jiǔshí) は『戦国策』由来の名言で、最後の仕上げこそが道程の半分に匹敵するほど難しいという教えです。', '不正解！ 画饼充饥 (huàbǐng-chōngjī) は「絵に描いた餅で空腹を満たす＝空想で慰める」という意味です。', '古人常说“行百里者半九十”，越是接近终点，越需要沉住气坚持到底。')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 画饼充饥 (huàbǐng-chōngjī)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：機が熟して自然と実を結ぶ</span>
            <p class="font-medium text-neutral-900">「日々の積み重ねをしっかりやり切れば、流暢な表現は自然と実を結ぶ（只要把日常积累做到位，流利表达自然会水到[ ]成）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>流利表达自然会水到</span>
              <span onclick="revealAnswer(2, 'qú (渠)', '流利表达自然会水到渠成')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>成</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：情景と感情が織りなす世界観・余韻</span>
            <p class="font-medium text-neutral-900">「ちょうど良い加減や情景・余韻の追求は、実は行き着く先が同じだ（对分寸感与[ ]的追求其实是殊途同归）」の空欄2文字（yìjìng）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['意境'], '对分寸感与意境的追求其实是殊途同归')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：道が違っても同じ目的地へ到達する</span>
            <p class="font-medium text-neutral-900">「出発点や表現習慣が異なっていても、最終的に目指す境地は同じであることを表す成語は？」</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 殊途同归 (shūtú-tóngguī) は『易経』由来の成語で、手段や道筋は違っても最終的に同じ結論・境地に至ることを表します。', '不正解！ 南辕北辙 (nányuán-běizhé) は「南へ行くのに車を北に向ける＝目的と行動が正反対になる」という意味です。', '对分寸感与意境的追求其实是殊途同归')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 殊途同归 (shūtú-tóngguī)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 殊途同归 (shūtú-tóngguī) は『易経』由来の成語で、手段や道筋は違っても最終的に同じ結論・境地に至ることを表します。', '不正解！ 南辕北辙 (nányuán-běizhé) は「南へ行くのに車を北に向ける＝目的と行動が正反対になる」という意味です。', '对分寸感与意境的追求其实是殊途同归')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 南辕北辙 (nányuán-běizhé)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ（王勃の名句引用）</span>
            <p class="font-medium text-neutral-900">「いわゆる『海内に知己を存すれば、天涯も比隣の若し』とは、まさにこうした距離を超えた結びつきを言ったものです。」の中国語フレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '所谓“海内存知己，天涯若比邻”，说的正是这种跨越距离的联结。', '所谓“海内存知己，天涯若比邻”，说的正是这种跨越距离的联结。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special (Grand Finale) -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 70 Grand Finale • Classical Poetry Meets Modern Pop
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 邓丽君（Teresa Teng）／ 王菲（Faye Wong）『但愿人长久』に学ぶ古典語「但愿」と「共」の美学
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              70日目の大トリを飾るのは、北宋の大詩人・蘇軾の詞『水调歌头』にそのままメロディを乗せた、千年の時を超える中華圏永遠の名曲！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">但愿人长久 (Dànyuàn Rén Chángjiǔ / Wishing We Last Forever)</h4>
                <p class="text-xs text-neutral-500">原唱：邓丽君（1983年）・カバー：王菲（1995年） ／ 作词：苏轼（北宋・『水调歌头』） ／ 作曲：梁弘志</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：千年の月を分かち合う「千里共婵娟」】</strong><br>
              1076年の中秋の名月、遠く離れた弟を想って蘇軾（そしょく）が詠んだ名詞『水调歌头』に、1983年・作曲家梁弘志が曲をつけて邓丽君（テレサ・テン）が歌い上げ、1995年には王菲（フェイ・ウォン）のカバーによって新たな世代にも広く愛され続ける不朽の一曲です。古典漢詩の響きがそのまま現代の心に生きているという、中国語の奥深さを体感できます。（※歌詞全文はGoogle検索で「但愿人长久 歌词」と検索してご確認ください）
            </p>
          </div>

          <!-- 歌詞フレーズセクション -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-6">
            <div class="flex justify-between items-center border-b border-neutral-200 pb-3">
              <h4 class="text-md font-bold text-neutral-900 flex items-center space-x-2">
                <i data-lucide="mic" class="w-4 h-4 text-rose-600"></i>
                <span>千年の時を超える一節を聴いてみよう</span>
              </h4>
            </div>

            <div class="space-y-4 text-xs sm:text-sm">
              <div class="p-4 rounded-xl border-2 border-rose-200 bg-rose-50/30 hover-lift transition space-y-1">
                <div class="flex justify-between items-start">
                  <span class="font-bold text-lg text-rose-950">但愿人长久，千里共婵娟</span>
                  <button onclick="speak('但愿人长久，千里共婵娟')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 font-medium">Dànyuàn rén chángjiǔ, qiānlǐ gòng chánjuān</p>
                <p class="text-neutral-700 font-medium">願わくは人々が末永く健やかでありますように、千里離れていても同じ美しい月を共に眺められますように</p>
                <p class="text-[11px] text-neutral-400 pt-1">出典：苏轼『水调歌头』／ 邓丽君・王菲『但愿人长久』</p>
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
                  <span class="font-bold text-neutral-900">現代でもそのまま活きる「但愿（願わくは）」と一文字の力「共（共に〜する）」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  <strong>但愿 (dànyuàn)</strong> は「ただ〜であればと願う」という美しい祈りの表現で、日常でも <code class="bg-neutral-200 px-1 rounded">但愿一切顺利</code>（すべてが順調に進みますように）と自然に使える便利な語彙です（なお <code class="bg-neutral-200 px-1 rounded">长久</code> の「长」は「長い」の意味なので第2声 <code class="bg-neutral-200 px-1 rounded">cháng</code>）。また、<code class="bg-neutral-200 px-1 rounded">婵娟 (chánjuān)</code> は美しい月を表す詩的な雅語で、そこに「共に分かち合う」の <code class="bg-neutral-200 px-1 rounded">共</code> が重なることで、この70日間で学んだ <code class="bg-neutral-200 px-1 rounded">共鸣 / 共识 / 共存</code>、そして結びのあいさつ <code class="bg-neutral-200 px-1 rounded">与君共勉</code>（互いに励まし合おう）へと鮮やかにつながります。
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- 🏆 70-Day Completion Banner -->
        <section class="bg-neutral-950 text-white rounded-2xl p-8 border border-neutral-800 relative overflow-hidden text-center space-y-4 shadow-lg">
          <div class="absolute inset-0 bg-gradient-to-br from-rose-950/40 via-transparent to-amber-950/30 pointer-events-none"></div>
          <div class="relative z-10 space-y-3 max-w-2xl mx-auto">
            <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-rose-600/20 border border-rose-500/40 text-rose-400">
              <i data-lucide="trophy" class="w-7 h-7"></i>
            </div>
            <h3 class="text-2xl font-bold tracking-tight">恭喜完赛！全70日・10週間カリキュラム完走</h3>
            <p class="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              日常会話からビジネス交渉・データプレゼン・ESG・時事分析・メンタルケア・古典美学まで、本当にお疲れさまでした。下の「Day 70 を完了にする」ボタンを押して、70 / 70 の達成バッジを灯してください！
            </p>
            <button onclick="speak('七十天坚持不易，愿你我继续以语言为桥，与君共勉！')" class="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold transition cursor-pointer">
              <i data-lucide="volume-2" class="w-4 h-4"></i>
              <span>修了メッセージを聴く（与君共勉！）</span>
            </button>
            <p class="text-[11px] text-neutral-400">Qīshí tiān jiānchí búyì, yuàn nǐ wǒ jìxù yǐ yǔyán wéi qiáo, yǔ jūn gòngmiǎn!</p>
          </div>
        </section>

      </main>
    `;
  }
};
