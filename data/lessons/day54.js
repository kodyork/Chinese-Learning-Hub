const day54Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="dumbbell" class="w-3.5 h-3.5"></i>
            <span>Day 54 Scene Mastery (Week 8 • Day 5)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 54: ジム・美容・ライフスタイル＆習慣攻略 ＆ 重要表現（逐渐 / 坚持下来 / 见效）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Week 8 Expressive Conversations & Native Nuances:</strong>
              <span class="ml-1 text-neutral-300">
                ジムでのトレーニングやボディメイク、スキンケアや食事管理、朝のルーティンまで、自分磨きと健康習慣を語るリアル会話と変化を表す重要表現をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：ジム・美容・ライフスタイル＆習慣編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            筋トレや有酸素運動のルーティンから、スキンケア・美容の悩み相談、糖質制限や睡眠リズムの改善まで、ライフスタイル会話でそのまま使える6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('我最近办了张健身卡，每周固定去撸铁三次，顺便做半小时有氧。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Gym Routine: Weights & Cardio</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我最近办了张健身卡，每周固定去撸铁三次，顺便做半小时有氧。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Wǒ zuìjìn bàn le zhāng jiànshēnkǎ, měi zhōu gùdìng qù lūtiě sān cì, shùnbiàn zuò bàn xiǎoshí yǒuyǎng.</p>
              <p class="text-xs text-neutral-600">「最近ジムの会員カードを作って、毎週決まって3回筋トレ（撸铁）に行き、ついでに30分有酸素運動（有氧）をしてるんだ。」筋トレを <code class="bg-neutral-100 px-1 rounded">撸铁 (lūtiě)</code> と言うのがネイティブ流です。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('昨天练完腿今天浑身酸痛，连上下楼梯都有点费劲。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Post-Workout Muscle Soreness</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">昨天练完腿今天浑身酸痛，连上下楼梯都有点费劲。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Zuótiān liànwán tuǐ jīntiān húnshēn suāntòng, lián shàngxià lóutī dōu yǒudiǎn fèijìn.</p>
              <p class="text-xs text-neutral-600">「昨日脚のトレーニングをしたせいで今日は全身が筋肉痛（浑身酸痛）で、階段の上り下りさえ少し大変（费劲）だよ。」ジム仲間との雑談で必ず盛り上がる定番フレーズです。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('换季皮肤特别容易干燥起皮，我最近一直在加强保湿和防晒。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Skincare & Hydration</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">换季皮肤特别容易干燥起皮，我最近一直在加强保湿和防晒。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Huànjì pífū tèbié róngyì gānzào qǐpí, wǒ zuìjìn yìzhí zài jiāqiáng bǎoshī hé fángshài.</p>
              <p class="text-xs text-neutral-600">「季節の変わり目は肌がすごく乾燥して皮がむけやすい（起皮）から、最近ずっと保湿（保湿）と日焼け止め（防晒）を強化してるんだ。」美容・スキンケア会話の必須単語が詰まっています。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('为了控制体脂，我现在晚餐尽量吃得清淡些，也在尝试控糖。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Clean Eating & Sugar Control</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">为了控制体脂，我现在晚餐尽量吃得清淡些，也在尝试控糖。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Wèile kòngzhì tǐzhī, wǒ xiànzài wǎncān jǐnliàng chī de qīngdàn xiē, yě zài chángshì kòngtáng.</p>
              <p class="text-xs text-neutral-600">「体脂肪（体脂）をコントロールするために、今は夕食をできるだけあっさりしたもの（清淡）にして、糖質制限（控糖）にも挑戦中だよ。」食事管理や健康志向トークの定番表現です。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('自从戒掉睡前刷手机，我的作息规律多了，早上精神也更饱满。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Healthy Sleep & Digital Detox</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">自从戒掉睡前刷手机，我的作息规律多了，早上精神也更饱满。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Zìcóng jièdiào shuìqián shuā shǒujī, wǒ de zuòxī guīlǜ duō le, zǎoshang jīngshén yě gèng bǎomǎn.</p>
              <p class="text-xs text-neutral-600">「寝る前のスマホいじりをやめて（戒掉）から、生活リズム（作息）がずっと規則正しくなって、朝の元気（精神饱满）も全然違うよ。」習慣改善のビフォー・アフターを語る好例です。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('美容院的肩颈放松按摩真管用，做完感觉整个人都神清气爽！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Spa, Massage & Refreshing Feeling</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">美容院的肩颈放松按摩真管用，做完感觉整个人都神清气爽！</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Měiróngyuàn de jiānjǐng fàngsōng ànmó zhēn guǎnyòng, zuòwán gǎnjué zhěnggè rén dōu shénqīng-qìshuǎng!</p>
              <p class="text-xs text-neutral-600">「エステサロン（美容院）の肩・首リラックスマッサージは本当に効くね（管用）、終わったあとは全身スッキリ爽快（神清气爽）な気分になるよ！」リフレッシュ体験を共有する一言です。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：習慣の継続・変化の実感で差がつく重要表現（「逐渐 / 坚持下来 / 见效」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 段階的な変化を表す「逐渐 (zhújiàn / 次第に・だんだんと)」と継続の「坚持下来 (jiānchí xiàlái)」</h4>
              <p class="text-neutral-600">
                ・<strong>逐渐（次第に・少しずつ段階を経て）：</strong>口語の「慢慢」よりも少し客観的・洗練された響きで、習慣やトレーニングによって少しずつ変化が現れる様子を表します。<br>
                例：<code class="bg-neutral-100 px-1 rounded">只要每天抽出二十分钟运动，体能就会逐渐提升。</code>（毎日20分でも運動する時間を作れば、体力は次第に向上していくよ）<br>
                ・<strong>坚持下来（やり抜く・途中で投げ出さずに継続しきる）：</strong>動詞 <code class="bg-neutral-100 px-1 rounded">坚持</code> の後ろに結果・方向補語 <code class="bg-neutral-100 px-1 rounded">下来</code> を添えることで、「困難を乗り越えて最後までやり通す」という達成感を表現します。<br>
                例：<code class="bg-neutral-100 px-1 rounded">早起跑步刚开始确实很难，但只要坚持下来就会成为习惯。</code>（早起きランニングは最初は確かに大変だけど、続けきることができれば習慣になるよ）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 取り組みの成果が現れる「见效 (jiànxiào / 効果が出る・効き目が現れる)」</h4>
              <p class="text-neutral-600">
                薬・スキンケア・ダイエット・勉強法など、何かを実践した結果として目に見える効果が出ることを表す離合詞です（<code class="bg-neutral-100 px-1 rounded">见效快</code>＝効果が出るのが早い、<code class="bg-neutral-100 px-1 rounded">见了效</code>＝効果が出た）。<br>
                ・<code class="bg-neutral-100 px-1 rounded">护肤和健身都不是一蹴而就的事，通常需要一两个月才能慢慢见效。</code>（スキンケアも筋トレも一朝一夕にできることではなく、通常は1〜2ヶ月かかってようやく少しずつ効果が出てくるものだ）<br>
                ・<code class="bg-neutral-100 px-1 rounded">这套拉伸动作特别见效，练完肩膀立刻轻松了不少。</code>（このストレッチメニューはとても効果てきめんで、やった直後に肩がずいぶん軽くなったよ）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：ジム通いと生活リズム改善の秘訣を語り合う（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('你最近气色也太好了吧！不仅瘦了一圈，整个人看起来也特别精神，是不是偷偷在健身？')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">友人A（見た目の変化に気づいて褒める！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Nǐ zuìjìn qìsè yě tài hǎo le ba! Bùjǐn shòu le yì quān, zhěnggè rén kàn qǐlái yě tèbié jīngshén, shì bú shì tōutōu zài jiànshēn?</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">你最近气色也太好了吧！不仅瘦了一圈，整个人看起来也特别精神，是不是偷偷在健身？</p>
                <p class="text-xs text-neutral-500">最近すごく顔色がいいね！ひと回りスリムになっただけじゃなく、すごく生き生きして見えるけど、こっそりジムに通ってるの？</p>
              </div>
            </div>

            <div onclick="speak('被你看出来了！我从三个月前开始每周去撸铁三次，顺便控制饮食、减少熬夜，作息逐渐规律多了。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「撸铁」＋「逐渐」でルーティン紹介！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Bèi nǐ kànchūlái le! Wǒ cóng sān ge yuè qián kāishǐ měi zhōu qù lūtiě sān cì, shùnbiàn kòngzhì yǐnshí, jiǎnshǎo áoyè, zuòxī zhújiàn guīlǜ duō le.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">被你看出来了！我从三个月前开始每周去撸铁三次，顺便控制饮食、减少熬夜，作息逐渐规律多了。</p>
                <p class="text-xs text-neutral-500">バレちゃったか！3ヶ月前から毎週3回筋トレに通い始めて、あわせて食事管理をして夜ふかしも減らしたら、生活リズムが次第に規則正しくなったんだ。</p>
              </div>
            </div>

            <div onclick="speak('真佩服你能坚持下来！我也办过健身卡，可每次练完浑身酸痛，没几天就半途而废了。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">友人A（「坚持下来」＋「半途而废」！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Zhēn pèifú nǐ néng jiānchí xiàlái! Wǒ yě bànguò jiànshēnkǎ, kě měi cì liànwán húnshēn suāntòng, méi jǐ tiān jiù bàntú-érfèi le.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">真佩服你能坚持下来！我也办过健身卡，可每次练完浑身酸痛，没几天就半途而废了。</p>
                <p class="text-xs text-neutral-500">本当に続けきれるなんて感心するよ！私もジムの会員になったことがあるけど、毎回トレーニング後に全身筋肉痛になって、数日で三日坊主（半途而废）になっちゃったんだ。</p>
              </div>
            </div>

            <div onclick="speak('刚开始别给自己定太高的强度，先从快走和拉伸做起，只要熬过前两周，后面就会越来越见效，整个人都神清气爽！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「见效」＋「神清气爽」で楽しくアドバイス！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Gāng kāishǐ bié gěi zìjǐ dìng tài gāo de qiángdù, xiān cóng kuàizǒu hé lāshēn zuòqǐ, zhǐyào áoguò qián liǎng zhōu, hòumiàn jiù huì yuèláiyuè jiànxiào, zhěnggè rén dōu shénqīng-qìshuǎng!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">刚开始别给自己定太高的强度，先从快走和拉伸做起，只要熬过前两周，后面就会越来越见效，整个人都神清气爽！</p>
                <p class="text-xs text-neutral-500">最初はあまり高い強度を設定せず、まずは早歩きとストレッチから始めてみて。最初の2週間を乗り切れば、あとはどんどん効果が出てきて全身スッキリ爽快になるよ！</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 54 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. シーン語彙：ジムでのウエイトトレーニング</span>
            <p class="font-medium text-neutral-900">現代中国語で、ジムに行ってダンベルやバーベルで「筋トレをする」を表すカジュアルな定番表現は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 撸铁 (lūtiě) は鉄（バーベルやダンベル）を扱うことから生まれた、筋トレを表す超頻出表現です。', '不正解！ 控糖 (kòngtáng) は食事で糖分の摂取を抑える「糖質コントロール」の意味です。', '每周固定去撸铁三次')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 撸铁 (lūtiě)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 撸铁 (lūtiě) は鉄（バーベルやダンベル）を扱うことから生まれた、筋トレを表す超頻出表現です。', '不正解！ 控糖 (kòngtáng) は食事で糖分の摂取を抑える「糖質コントロール」の意味です。', '每周固定去撸铁三次')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 控糖 (kòngtáng)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：生活リズムが規則正しい</span>
            <p class="font-medium text-neutral-900">「生活リズムがずっと規則正しくなった（我的作息[ ]律多了）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>我的作息</span>
              <span onclick="revealAnswer(2, 'guī (规)', '作息规律')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>律多了</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：効果が出る・効き目が現れる</span>
            <p class="font-medium text-neutral-900">「このストレッチメニューはとても効果てきめんだ（这套拉伸动作特别[ ]）」の空欄2文字（jiànxiào）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['见效', '見效'], '特别见效')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：段階的な変化を表す副詞</span>
            <p class="font-medium text-neutral-900">「毎日20分でも運動する時間を作れば、体力は次第に向上していくよ（只要每天抽出二十分钟运动，体能就会[ ]提升）」の空欄に入る副詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 逐渐 (zhújiàn) は「次第に・段階を追って少しずつ」という変化を表す重要副詞です。', '不正解！ 未免 は「いささか〜すぎる」と控えめに指摘するときに使う副詞です。', '体能就会逐渐提升')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 逐渐 (zhújiàn)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 逐渐 (zhújiàn) は「次第に・段階を追って少しずつ」という変化を表す重要副詞です。', '不正解！ 未免 は「いささか〜すぎる」と控えめに指摘するときに使う副詞です。', '体能就会逐渐提升')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 未免 (wèimiǎn)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「早起きランニングは最初は確かに大変だけど、続けきることができれば習慣になるよ。」のフルフレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '早起跑步刚开始确实很难，但只要坚持下来就会成为习惯。', '早起跑步刚开始确实很难，但只要坚持下来就会成为习惯。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 54 Special • Chill Lifestyle & Self-Care Anthem
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 林宥嘉（Yoga Lin）『自然醒』に学ぶ結果補語「睡到…」と方向補語「醒过来」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              「目覚まし時計なしで自然に目が覚める」心地よい休日を描いた人気曲から、睡眠・リラックスを表す自然な補語表現を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">自然醒 (Zìrán Xǐng / Wake Up Naturally)</h4>
                <p class="text-xs text-neutral-500">原唱：林宥嘉 (Yoga Lin)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『自然醒』と現代人の理想の休日】</strong><br>
              実力派シンガー林宥嘉が2011年に発表した軽快なポップロック。「<code class="bg-neutral-200 px-1 rounded">睡到自然醒</code>（目覚まし時計に起こされず、自然と目が覚めるまでぐっすり眠る）」は、忙しい現代人にとって最高に贅沢なライフスタイルを表す定番フレーズとして日常会話でも頻繁に使われます。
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
                  <span class="font-bold text-lg text-rose-950">一觉睡到自然醒过来，不管这个世界有多坏</span>
                  <button onclick="speak('一觉睡到自然醒过来，不管这个世界有多坏')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 pinyin-text font-medium">Yí jiào shuì dào zìrán xǐng guòlái, bùguǎn zhège shìjiè yǒu duō huài</p>
                <p class="text-neutral-700 font-medium">ひと眠りして自然に目が覚めるまでぐっすり眠る、この世界がどんなに大変だとしても</p>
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
                  <span class="font-bold text-neutral-900">到達点を示す「睡到 + 状態」と方向補語「醒过来（意識・正常な状態に戻る）」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  動詞 <code class="bg-neutral-200 px-1 rounded">睡</code> の後ろに結果補語 <code class="bg-neutral-200 px-1 rounded">到</code> をつけると「〜という時間・状態に達するまで眠る」という意味になります（例：<code class="bg-neutral-200 px-1 rounded">周末我想睡到中午</code>＝週末はお昼まで寝たい）。また、複合方向補語 <code class="bg-neutral-200 px-1 rounded">过来</code> には「正常な意識や元の状態を取り戻す」という働きがあり、<code class="bg-neutral-200 px-1 rounded">醒过来</code>（目が覚める）や <code class="bg-neutral-200 px-1 rounded">缓过来</code>（疲れやショックから立ち直る）のように日常で頻繁に活躍します。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
