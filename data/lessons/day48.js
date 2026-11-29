const day48Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
            <span>Day 48 Scene Mastery (Week 7 • Day 6)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 48: 友人との近況報告・推し活・感情トーク攻略 ＆ 重要表現（难得 / 偏偏 / 怪不得）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Week 7 Real-Life Scenes & Native Nuances:</strong>
              <span class="ml-1 text-neutral-300">
                久しぶりの再会の近況トーク、ドラマや推しへの熱い「沼落ち」語彙、予想外のハプニングへのツッコミまで、友人同士の会話が最高に盛り上がるリアル表現をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：友人との近況報告・推し活・感情トーク編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            友人とのカフェトークやSNSでの近況報告、さらに「推しに沼落ちした！」「マジでありえないハプニングが起きた！」と感情をシェアする現代中国語の定番6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('好久不见！你最近忙啥呢？气色看起来真不错！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Catching Up with an Old Friend</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">好久不见！你最近忙啥呢？气色看起来真不错！</p>
              <p class="text-xs text-rose-600 font-medium">Hǎojiǔ bújiàn! Nǐ zuìjìn máng shá ne? Qìsè kàn qǐlái zhēn búcuò!</p>
              <p class="text-xs text-neutral-600">「久しぶり！最近何して忙しくしてた？顔色（血色・雰囲気）がすごく良さそうだね！」<code class="bg-neutral-100 px-1 rounded">忙啥呢</code> は「忙什么呢」のくだけた口語表現です。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('我最近彻底入坑这部剧了，演得太绝了，熬夜刷了好几集！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Binge-Watching & Getting Hooked</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我最近彻底入坑这部剧了，演得太绝了，熬夜刷了好几集！</p>
              <p class="text-xs text-rose-600 font-medium">Wǒ zuìjìn chèdǐ rùkēng zhè bù jù le, yǎn de tài jué le, áoyè shuā le hǎo jǐ jí!</p>
              <p class="text-xs text-neutral-600">「最近このドラマに完全に沼落ち（入坑）しちゃって、演技が最高すぎて夜ふかしして何話も一気見（刷剧）しちゃった！」推し活・エンタメトークの超必須語彙です。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('他现场唱功真的太稳了，我直接被圈粉了！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Becoming a Huge Fan</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">他现场唱功真的太稳了，我直接被圈粉了！</p>
              <p class="text-xs text-rose-600 font-medium">Tā xiànchǎng chànggōng zhēnde tài wěn le, wǒ zhíjiē bèi quānfěn le!</p>
              <p class="text-xs text-neutral-600">「彼のライブでの歌唱力（唱功）が本当に安定しすぎていて、一発でファンになっちゃった（被圈粉了）！」魅了されてファンになることを <code class="bg-neutral-100 px-1 rounded">圈粉 (quānfěn)</code> と言います。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('你猜怎么着？我刚出门就下起暴雨了，简直太离谱了！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Sharing Ridiculous Happenings</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">你猜怎么着？我刚出门就下起暴雨了，简直太离谱了！</p>
              <p class="text-xs text-rose-600 font-medium">Nǐ cāi zěnmezhe? Wǒ gāng chūmén jiù xiàqǐ bàoyǔ le, jiǎnzhí tài lípǔ le!</p>
              <p class="text-xs text-neutral-600">「ねえ聞いてよ（何があったと思う）？家を出た途端に豪雨が降り出して、マジでありえない（太离谱了）よ！」<code class="bg-neutral-100 px-1 rounded">离谱</code> は現代の若者〜大人まで毎日使う「ありえない・ひどすぎる」です。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('听你这么说我就放心了，真替你高兴！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Warm Empathy & Happiness</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">听你这么说我就放心了，真替你高兴！</p>
              <p class="text-xs text-rose-600 font-medium">Tīng nǐ zhème shuō wǒ jiù fàngxīn le, zhēn tì nǐ gāoxìng!</p>
              <p class="text-xs text-neutral-600">「君がそう言うのを聞いて安心したよ、自分のことのように本当に嬉しい（替你高兴）！」友人の良い報告を心から喜ぶときの温かい定番フレーズです。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('难得聚一次，聊得太开心了，下次有空一定再约！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Wrapping Up a Great Hangout</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">难得聚一次，聊得太开心了，下次有空一定再约！</p>
              <p class="text-xs text-rose-600 font-medium">Nándé jù yí cì, liáo de tài kāixīn le, xià cì yǒukòng yídìng zài yuē!</p>
              <p class="text-xs text-neutral-600">「めったにない集まりで、おしゃべりできてすごく楽しかったよ、今度時間があるとき絶対また会おうね！」再会の別れ際を爽やかに締めくくる一言です。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：感情・偶然のニュアンスで差がつく重要表現（「难得 / 偏偏 / 怪不得」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 貴重な機会を喜ぶ「难得 (nándé)」と、納得の「怪不得 (guàibude)」</h4>
              <p class="text-neutral-600">
                ・<strong>难得（めったにない・せっかく）：</strong>普段はなかなか実現しない貴重な機会であることを喜んで強調する表現です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">你难得来一趟，今天一定要多玩几天再走！</code>（せっかく君が来てくれたんだから、今日は絶対何日かゆっくり遊んでから帰ってね！）<br>
                ・<strong>怪不得（道理で〜なわけだ・どうりで）：</strong>原因や背景を知って「なるほど、それで辻褄が合う！」と腑に落ちたときに使う定番副詞です（後ろに <code class="bg-neutral-100 px-1 rounded">原来……</code> が続くことも多いです）。<br>
                例：<code class="bg-neutral-100 px-1 rounded">怪不得你黑眼圈这么重，原来昨晚又熬夜刷剧了！</code>（道理で目の下のクマがこんなにひどいわけだ、なるほど昨晩もまた夜ふかししてドラマを一気見してたんだね！）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 意地悪な偶然・逆張りを表す「偏偏 (piānpiān / あいにく・よりによって)」</h4>
              <p class="text-neutral-600">
                期待や希望とは真逆のことが「よりによって・あいにく」起きたときや、人が周囲に逆らって「あえて・わざわざ」行動するときに使う感情豊かな副詞です。<br>
                ・<code class="bg-neutral-100 px-1 rounded">平时都不怎么下雨，偏偏今天出门忘带伞的时候下起了大雨。</code>（普段はあまり雨が降らないのに、よりによって今日傘を忘れて出かけた時に限って大雨が降り出した）<br>
                ・<code class="bg-neutral-100 px-1 rounded">大家都不看好的方案，他偏偏要试一试，结果还真成功了。</code>（誰も期待していなかった企画を、彼はあえて試してみて、結果として本当に成功させた）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：久しぶりのカフェ再会＆推し活・ハプニング報告（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('好久不见！难得今天咱们俩都有空，赶紧坐下聊聊！对了，怪不得你刚才一直打哈欠，昨晚是不是又熬夜了？')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">友人A（「难得」＋「怪不得」！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Hǎojiǔ bújiàn! Nándé jīntiān zánmen liǎ dōu yǒukòng, gǎnjǐn zuòxià liáoliao! Duìle, guàibude nǐ gāngcái yìzhí dǎ hāqian, zuówǎn shì bú shì yòu áoyè le?</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">好久不见！难得今天咱们俩都有空，赶紧坐下聊聊！对了，怪不得你刚才一直打哈欠，昨晚是不是又熬夜了？</p>
                <p class="text-xs text-neutral-500">久しぶり！めったにない、今日二人とも時間が空いたんだから、早く座っておしゃべりしよう！そういえば、道理でさっきからずっとあくびしてるわけだ、昨晩もまた夜ふかししたんでしょ？</p>
              </div>
            </div>

            <div onclick="speak('被你看出来了！我最近彻底入坑了一部悬疑剧，剧情太抓人了，昨天刷到凌晨两点！而且男主角演技特别稳，我直接被圈粉了！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「入坑」＋「刷剧」＋「圈粉」！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Bèi nǐ kànchūlái le! Wǒ zuìjìn chèdǐ rùkēng le yí bù xuányíjù, jùqíng tài zhuārén le, zuótiān shuā dào língchén liǎngdiǎn! Érqiě nánzhǔjué yǎnjì tèbié wěn, wǒ zhíjiē bèi quānfěn le!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">被你看出来了！我最近彻底入坑了一部悬疑剧，剧情太抓人了，昨天刷到凌晨两点！而且男主角演技特别稳，我直接被圈粉了！</p>
                <p class="text-xs text-neutral-500">バレちゃったか！最近あるサスペンスドラマに完全に沼落ちしちゃって、ストーリーが引き込まれすぎて、昨日午前2時まで一気見しちゃったんだ！それに主演俳優の演技がすごく安定していて、一発でファンになっちゃったよ！</p>
              </div>
            </div>

            <div onclick="speak('笑死我了！快把剧名推给我！不过你猜怎么着，我今天出门前还特意看了天气预报说晴天，结果刚上地铁口偏偏下起大暴雨，简直太离谱了！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">友人A（「你猜怎么着」＋「偏偏」＋「离谱」！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Xiào sǐ wǒ le! Kuài bǎ jùmíng tuī gěi wǒ! Búguò nǐ cāi zěnmezhe, wǒ jīntiān chūmén qián hái tèyì kàn le tiānqì yùbào shuō qíngtiān, jiéguǒ gāng shàng dìtiěkǒu piānpiān xiàqǐ dà bàoyǔ, jiǎnzhí tài lípǔ le!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">笑死我了！快把剧名推给我！不过你猜怎么着，我今天出门前还特意看了天气预报说晴天，结果刚上地铁口偏偏下起大暴雨，简直太离谱了！</p>
                <p class="text-xs text-neutral-500">ウケる！早くドラマのタイトル教えてよ！ところで何があったと思う？今日家を出る前にわざわざ天気予報を見て晴れって書いてあったのに、地下鉄の出口を出た途端によりによって土砂降りの雨が降り出して、マジでありえないよ！</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 48 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. シーン語彙：推し活・ハマる</span>
            <p class="font-medium text-neutral-900">ドラマやアイドル・趣味などに「すっかりハマる・沼落ちする」を表す現代中国語の定番表現は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 入坑 (rùkēng) は直訳すると「穴に入る」で、趣味や作品・推しに深くハマる（沼落ちする）ことを表す超頻出表現です。', '不正解！ 离谱 (lípǔ) は「常軌を逸している・ありえない」という意味の形容詞です。', '入坑')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 入坑 (rùkēng)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 入坑 (rùkēng) は直訳すると「穴に入る」で、趣味や作品・推しに深くハマる（沼落ちする）ことを表す超頻出表現です。', '不正解！ 离谱 (lípǔ) は「常軌を逸している・ありえない」という意味の形容詞です。', '入坑')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 离谱 (lípǔ)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：ファンになる・魅了される</span>
            <p class="font-medium text-neutral-900">「一発でファンになっちゃった（直接被[ ]粉了）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>直接被</span>
              <span onclick="revealAnswer(2, 'quān (圈)', '被圈粉了')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>粉了</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：ありえない・ひどすぎる</span>
            <p class="font-medium text-neutral-900">「マジでありえないよ！（简直太[ ]了！）」の空欄2文字（lípǔ）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['离谱', '離譜'], '离谱')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：意地悪な偶然を表す「偏偏」</span>
            <p class="font-medium text-neutral-900">「普段はあまり雨が降らないのに、よりによって今日傘を忘れて出かけた時に限って大雨が降り出した（平时都不怎么下雨，[ ]今天忘带伞的时候下起了大雨）」の空欄に入る副詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 偏偏 (piānpiān) は「あいにく・よりによって」と希望に反する偶然を強調する副詞です。', '不正解！ 难得 は「めったにない・せっかく」と貴重な機会を喜ぶときに使います。', '平时都不怎么下雨，偏偏今天忘带伞的时候下起了大雨')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 偏偏 (piānpiān)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 偏偏 (piānpiān) は「あいにく・よりによって」と希望に反する偶然を強調する副詞です。', '不正解！ 难得 は「めったにない・せっかく」と貴重な機会を喜ぶときに使います。', '平时都不怎么下雨，偏偏今天忘带伞的时候下起了大雨')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 难得 (nándé)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「道理で目の下のクマがこんなにひどいわけだ、なるほど昨晩もまた夜ふかししてドラマを一気見してたんだね！」のフルフレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '怪不得你黑眼圈这么重，原来昨晚又熬夜刷剧了！', '怪不得你黑眼圈这么重，原来昨晚又熬夜刷剧了！')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 48 Special • Timeless Mandopop Masterpiece
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 孙燕姿（Stefanie Sun）『遇见』に学ぶ知覚の「听见」と未来への確信「总有一天」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              人と人との不思議な巡り合わせを描いた中華圏を代表する名曲から、感情を静かに揺さぶる美しい中国語表現を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">遇见 (Yùjiàn / Encounter)</h4>
                <p class="text-xs text-neutral-500">原唱：孙燕姿 (Stefanie Sun)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『遇见』と運命の巡り合わせ】</strong><br>
              シンガポール出身の歌姫・孙燕姿が2003年に発表した大ヒット曲。幾重もの偶然が重なって誰かと出会う奇跡を透明感あふれる歌声で描き、発表から20年以上経った現在でも世代を問わず愛され続けるC-POP史上の金字塔です。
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
                  <span class="font-bold text-lg text-rose-950">我听见风来自地铁和人海，我排着队，拿着爱的号码牌</span>
                  <button onclick="speak('我听见风来自地铁和人海，我排着队，拿着爱的号码牌')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 pinyin-text font-medium">Wǒ tīngjiàn fēng láizì dìtiě hé rénhǎi, wǒ páizhe duì, názhe ài de hàomǎpái</p>
                <p class="text-neutral-700 font-medium">地下鉄と人混みから吹いてくる風の音が聞こえる、僕は列に並び、愛の整理券を手に持っている</p>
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
                  <span class="font-bold text-neutral-900">出所を示す「来自 (láizì)」と動作の持続を表す「动词 + 着」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  <code class="bg-neutral-200 px-1 rounded">来自 + 場所・組織</code> は「〜からやって来る・〜出身である」を表すスマートな表現です（例：<code class="bg-neutral-200 px-1 rounded">我来自日本</code>＝私は日本から来ました）。また、後半の <code class="bg-neutral-200 px-1 rounded">排着队，拿着……</code> のように動詞の直後に <code class="bg-neutral-200 px-1 rounded">着 (zhe)</code> を付けることで、「列に並んだまま・整理券を手にしたまま」という状態の持続を生き生きと描写しています。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
