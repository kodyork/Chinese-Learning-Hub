const day55Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="laugh" class="w-3.5 h-3.5"></i>
            <span>Day 55 Scene Mastery (Week 8 • Day 6)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 55: ユーモア・ツッコミ・たとえ話の会話術攻略 ＆ 重要表現（简直 / 恨不得 / 别提了）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Week 8 Expressive Conversations & Native Nuances:</strong>
              <span class="ml-1 text-neutral-300">
                失敗談を笑いに変える自虐ジョーク、中華圏ならではの軽妙なたとえ話、相手のボケへの鮮やかなツッコミまで、会話が一気に盛り上がるユーモア表現をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：ユーモア・ツッコミ・たとえ話編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            大げさな話へのツッコミから、恥ずかしい失敗の表現、給料日前の定番ジョークまで、ネイティブの友人と笑い合える6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('你这也太夸张了吧，简直比电视剧还戏剧性！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Playful Banter & Exaggeration</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">你这也太夸张了吧，简直比电视剧还戏剧性！</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Nǐ zhè yě tài kuāzhāng le ba, jiǎnzhí bǐ diànshìjù hái xìjùxìng!</p>
              <p class="text-xs text-neutral-600">「それ大げさすぎでしょ（太夸张了）、まるでドラマよりドラマチックじゃん！」相手の話に明るくツッコミを入れるときの鉄板フレーズです。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('我当时尴尬得恨不得找个地缝钻进去！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Self-Deprecating Embarrassment</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我当时尴尬得恨不得找个地缝钻进去！</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Wǒ dāngshí gāngà de hènbude zhǎo ge dìfèng zuān jìnqù!</p>
              <p class="text-xs text-neutral-600">「あの時は気まずすぎて（尴尬）、地面の割れ目を見つけて潜り込みたいくらいだったよ！」日本の「穴があったら入りたい」にあたる定番の慣用表現です。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('别提了，今天简直是我有史以来最倒霉的一天！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Dramatic Storytelling Opener</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">别提了，今天简直是我有史以来最倒霉的一天！</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Bié tí le, jīntiān jiǎnzhí shì wǒ yǒushǐ-yǐlái zuì dǎoméi de yì tiān!</p>
              <p class="text-xs text-neutral-600">「もう聞かないでよ（别提了）、今日はまるで史上最高にツイてない（倒霉）一日だったんだから！」愚痴を笑い話に変えて切り出すときの王道フレーズです。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('月底我的钱包比脸还干净，连喝杯奶茶都得犹豫半天。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Witty Metaphor: Being Broke</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">月底我的钱包比脸还干净，连喝杯奶茶都得犹豫半天。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Yuèdǐ wǒ de qiánbāo bǐ liǎn hái gānjìng, lián hē bēi nǎichá dōu děi yóuyù bàntiān.</p>
              <p class="text-xs text-neutral-600">「月末の私の財布は顔よりもキレイ（中身が空っぽ）で、タピオカミルクティー1杯飲むのさえ散々迷うよ。」<code class="bg-neutral-100 px-1 rounded">钱包比脸还干净</code> は中華圏で大人気のユーモア表現です。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('听你这么一说，我差点就信以为真了！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Witty Comeback to a Joke</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">听你这么一说，我差点就信以为真了！</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Tīng nǐ zhème yì shuō, wǒ chàdiǎn jiù xìnyǐwéizhēn le!</p>
              <p class="text-xs text-neutral-600">「君にそう言われると、危うく本当だと思い込む（信以为真）ところだったよ！」冗談まじりの言い訳やホラ話に対するスマートな切り返しです。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('哈哈，你这张嘴也太能说了，笑得我肚子都疼了！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Laughing Out Loud</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">哈哈，你这张嘴也太能说了，笑得我肚子都疼了！</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Hāhā, nǐ zhè zhāng zuǐ yě tài néng shuō le, xiào de wǒ dùzi dōu téng le!</p>
              <p class="text-xs text-neutral-600">「ハハハ、君のその口は本当に話がうますぎるよ（太能说了）、笑いすぎてお腹が痛くなった！」楽しい会話の場を一層盛り上げるリアクションです。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：ユーモア・強調表現で差がつく重要表現（「简直 / 恨不得 / 别提了」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 誇張・比喩の強調を表す「简直 (jiǎnzhí / まるで〜のようだ・まったく〜だ)」</h4>
              <p class="text-neutral-600">
                話し手の強い驚きや感情を込めて、「文字通り〜に等しい・まるで〜そのものだ」と誇張して表現するときの超頻出副詞です。後ろに比喩（<code class="bg-neutral-100 px-1 rounded">像……一样</code>）や強い評価形容詞を伴うのが定番です。<br>
                ・<code class="bg-neutral-100 px-1 rounded">今天地铁里挤得简直连脚都站不下！</code>（今日の地下鉄の中は混みすぎて、まるで足の踏み場もないほどだったよ！）<br>
                ・<code class="bg-neutral-100 px-1 rounded">你做的这道菜简直跟五星级酒店大厨做的一模一样！</code>（君が作ったこの料理、まるで五つ星ホテルのシェフが作ったのとまったく同じだね！）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 極限の願望「恨不得 (hènbude)」と、話題の切り出し「别提了 (bié tí le)」</h4>
              <p class="text-neutral-600">
                ・<strong>恨不得（〜したくてたまらない・今にも〜したいほどだ）：</strong>実際にはできない・あるいは極端な行動を取りたいほど感情が高ぶっている様子を表すユーモアたっぷりの副詞です（Day 43でも登場した超重要語彙の総仕上げです！）。<br>
                例：<code class="bg-neutral-100 px-1 rounded">外面冷得我恨不得把所有羽绒服都套在身上。</code>（外は寒すぎて、持っているダウンジャケットを全部重ね着したいくらいだよ）<br>
                ・<strong>别提了（もう言わないで・話すのも嫌になるよ）：</strong>相手から「最近どう？」「あの件うまくいった？」と聞かれたとき、「実は散々でね…」と面白い失敗談やハプニングを語り始める最高の合図になります。<br>
                例：<code class="bg-neutral-100 px-1 rounded">“听说你昨天去相亲了？” “别提了，刚坐下我就把咖啡洒人家身上了！”</code>（「昨日お見合いに行ったんだって？」「もう聞かないでよ、席に着いた途端に相手の服にコーヒーをこぼしちゃったんだ！」）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：ツイてない朝をユーモアたっぷりに笑い飛ばす友人トーク（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('听说你今天早上差点迟到了？路上发生什么事了？')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">友人A（朝の出来事を尋ねる）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Tīngshuō nǐ jīntiān zǎoshang chàdiǎn chídào le? Lùshàng fāshēng shénme shì le?</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">听说你今天早上差点迟到了？路上发生什么事了？</p>
                <p class="text-xs text-neutral-500">今朝危うく遅刻しそうになったんだって？途中で何かあったの？</p>
              </div>
            </div>

            <div onclick="speak('别提了！今天简直是我有史以来最倒霉的一天！出门太急穿错了两只不同颜色的袜子，到了公司低头一看，我尴尬得恨不得找个地缝钻进去！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「别提了」＋「简直」＋「恨不得找个地缝钻进去」！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Bié tí le! Jīntiān jiǎnzhí shì wǒ yǒushǐ-yǐlái zuì dǎoméi de yì tiān! Chūmén tài jí chuāncuò le liǎng zhī bùtóng yánsè de wàzi, dào le gōngsī dītóu yí kàn, wǒ gāngà de hènbude zhǎo ge dìfèng zuān jìnqù!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">别提了！今天简直是我有史以来最倒霉的一天！出门太急穿错了两只不同颜色的袜子，到了公司低头一看，我尴尬得恨不得找个地缝钻进去！</p>
                <p class="text-xs text-neutral-500">もう聞かないでよ！今日はまるで史上最高にツイてない一日だったんだから！家を出るとき急ぎすぎて左右違う色の靴下を履いちゃって、会社に着いて下を見たら気まずすぎて穴があったら入りたいくらいだったよ！</p>
              </div>
            </div>

            <div onclick="speak('哈哈哈哈，你这也太夸张了吧！不过往好处想，你这叫引领时尚潮流，一般人还不敢这么搭呢！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">友人A（「你这也太夸张了吧」＋洒落たフォロー！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Hāhāhāhā, nǐ zhè yě tài kuāzhāng le ba! Búguò wǎng hǎochù xiǎng, nǐ zhè jiào yǐnlǐng shíshàng cháoliú, yìbān rén hái bù gǎn zhème dā ne!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">哈哈哈哈，你这也太夸张了吧！不过往好处想，你这叫引领时尚潮流，一般人还不敢这么搭呢！</p>
                <p class="text-xs text-neutral-500">ハハハハ、それ大げさすぎでしょ！でも前向きに考えれば、それは「最新ファッションのトレンドを牽引してる」って言うんだよ、普通の人にはそんなコーディネート真似できないからね！</p>
              </div>
            </div>

            <div onclick="speak('听你这么一说，我差点就信以为真了！行，今晚下班我请你喝奶茶，谢谢你帮我把尴尬变成了快乐！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「差点就信以为真了」で軽妙に締めくくり！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Tīng nǐ zhème yì shuō, wǒ chàdiǎn jiù xìnyǐwéizhēn le! Xíng, jīnwǎn xiàbān wǒ qǐng nǐ hē nǎichá, xièxie nǐ bāng wǒ bǎ gāngà biànchéng le kuàilè!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">听你这么一说，我差点就信以为真了！行，今晚下班我请你喝奶茶，谢谢你帮我把尴尬变成了快乐！</p>
                <p class="text-xs text-neutral-500">君にそう言われると、危うく本当だと思い込むところだったよ！よし、今夜仕事終わりにミルクティーをご馳走するよ、気まずさを笑いに変えてくれてありがとう！</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 55 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. シーン語彙：気まずい・恥ずかしい</span>
            <p class="font-medium text-neutral-900">「あの時は気まずすぎて、穴があったら入りたいくらいだったよ（我当时[ ]得恨不得找个地缝钻进去）」の空欄に入る形容詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 尴尬 (gāngà) は「気まずい・恥ずかしい・ばつが悪い」を表す日常会話の超頻出形容詞です。', '不正解！ 夸张 (kuāzhāng) は「大げさだ・誇張している」という意味です。', '我当时尴尬得恨不得找个地缝钻进去')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 尴尬 (gāngà)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 尴尬 (gāngà) は「気まずい・恥ずかしい・ばつが悪い」を表す日常会話の超頻出形容詞です。', '不正解！ 夸张 (kuāzhāng) は「大げさだ・誇張している」という意味です。', '我当时尴尬得恨不得找个地缝钻进去')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 夸张 (kuāzhāng)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：ユーモアたっぷりのたとえ話</span>
            <p class="font-medium text-neutral-900">「月末の私の財布は顔よりもキレイ（スッカラカン）だ（月底我的钱包比[ ]还干净）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>月底我的钱包比</span>
              <span onclick="revealAnswer(2, 'liǎn (脸)', '我的钱包比脸还干净')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>还干净</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：本当だと思い込む</span>
            <p class="font-medium text-neutral-900">「危うく本当だと思い込むところだったよ！（我差点就[ ]了！）」の空欄4文字（xìnyǐwéizhēn）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字4文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['信以为真', '信以為真'], '信以为真')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：散々な出来事を切り出す定番</span>
            <p class="font-medium text-neutral-900">「もう聞かないでよ、今日はまるで史上最高にツイてない一日だったんだから！（[ ]，今天简直是我有史以来最倒霉的一天！）」の空欄に入るフレーズは？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 别提了 (bié tí le) は「もう言わないで・話すのも嫌になるよ」と失敗談やハプニングを切り出すときの鉄板フレーズです。', '不正解！ 没关系 は「大丈夫・気にしないで」という謝罪への返答です。', '别提了，今天简直是我有史以来最倒霉的一天')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 别提了 (bié tí le)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 别提了 (bié tí le) は「もう言わないで・話すのも嫌になるよ」と失敗談やハプニングを切り出すときの鉄板フレーズです。', '不正解！ 没关系 は「大丈夫・気にしないで」という謝罪への返答です。', '别提了，今天简直是我有史以来最倒霉的一天')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 没关系 (méi guānxi)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「君が作ったこの料理、まるで五つ星ホテルのシェフが作ったのとまったく同じだね！」のフルフレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '你做的这道菜简直跟五星级酒店大厨做的一模一样！', '你做的这道菜简直跟五星级酒店大厨做的一模一样！')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 55 Special • Playful & Witty Mandopop Hit
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 周杰伦（Jay Chou）『牛仔很忙』に学ぶユーモア表現と強調の「的」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              軽快なカントリー・リズムに乗せて忙しい日常を西部劇のカウボーイにたとえた遊び心満載の名曲から、軽妙な中国語表現を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">牛仔很忙 (Niúzǎi Hěn Máng / Cowboy on the Run)</h4>
                <p class="text-xs text-neutral-500">原唱：周杰伦 (Jay Chou)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『牛仔很忙』とユーモアたっぷりの比喩センス】</strong><br>
              2007年に周杰伦が発表した軽快なカントリーポップ。「酒場でもお酒ではなくミルクを飲む正義のカウボーイ」というコミカルな設定を通じて、周囲の雑音に振り回されず自分のペースで忙しく駆け回る姿をユーモラスに描いています。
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
                  <span class="font-bold text-lg text-rose-950">正义呼唤我，美女需要我，牛仔很忙的</span>
                  <button onclick="speak('正义呼唤我，美女需要我，牛仔很忙的')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 pinyin-text font-medium">Zhèngyì hūhuàn wǒ, měinǚ xūyào wǒ, niúzǎi hěn máng de</p>
                <p class="text-neutral-700 font-medium">正義が僕を呼び、美女が僕を必要としている、カウボーイは大忙しなのさ</p>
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
                  <span class="font-bold text-neutral-900">文末の語気助詞「的 (de)」による軽やかな断定・強調</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  通常の <code class="bg-neutral-200 px-1 rounded">牛仔很忙</code>（カウボーイは忙しい）の文末に <code class="bg-neutral-200 px-1 rounded">的</code> を添えた <code class="bg-neutral-200 px-1 rounded">牛仔很忙的</code> は、「〜なんだよ・〜なのさ」と少し得意げで軽やかな強調のニュアンスを加えています。日常会話でも「<code class="bg-neutral-200 px-1 rounded">没问题的！</code>（問題ないってば！）」「<code class="bg-neutral-200 px-1 rounded">我会加油的！</code>（頑張るからね！）」のように、相手に安心感や親しみを伝えるときに大活躍します。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
