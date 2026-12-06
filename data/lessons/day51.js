const day51Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="heart-handshake" class="w-3.5 h-3.5"></i>
            <span>Day 51 Scene Mastery (Week 8 • Day 2)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 51: 悩み相談・アドバイス・寄り添い攻略 ＆ 重要表現（倒不如 / 话虽这么说 / 想开点）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Week 8 Expressive Conversations & Native Nuances:</strong>
              <span class="ml-1 text-neutral-300">
                落ち込んでいる友人への共感、押し付けがましくない提案、気持ちを軽くする励まし方まで、心に寄り添うリアル会話と重要表現をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：悩み相談・アドバイス・寄り添い編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            まず相手の感情を受け止める共感フレーズから、角の立たない助言、プレッシャーを和らげる励ましまで、大切な人の相談に乗るときにそのまま使える6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('我特别理解你的心情，换作是谁都会觉得纠结的。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Empathetic Validation</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我特别理解你的心情，换作是谁都会觉得纠结的。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Wǒ tèbié lǐjiě nǐ de xīnqíng, huànzuò shì shéi dōu huì juéde jiūjié de.</p>
              <p class="text-xs text-neutral-600">「君の気持ちはすごくよく分かるよ、誰だって迷ってモヤモヤする（纠结）と思うよ。」アドバイスをする前に、まず相手の感情を肯定して寄り添う鉄板フレーズです。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('别一个人闷在心里，有什么烦心事尽管跟我说。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Encouraging to Open Up</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">别一个人闷在心里，有什么烦心事尽管跟我说。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Bié yí ge rén mēn zài xīnlǐ, yǒu shénme fánxīnshì jǐnguǎn gēn wǒ shuō.</p>
              <p class="text-xs text-neutral-600">「一人で心の中に溜め込まないで（闷在心里）、何か悩み事（烦心事）があったら遠慮なく私に話してね。」相手に安心感を与える温かい一言です。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('如果是我，可能会先冷静两天，再做决定也不迟。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Gentle & Non-Pushy Advice</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">如果是我，可能会先冷静两天，再做决定也不迟。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Rúguǒ shì wǒ, kěnéng huì xiān lěngjìng liǎng tiān, zài zuò juédìng yě bù chí.</p>
              <p class="text-xs text-neutral-600">「もし私だったら、まず2日ほど冷静になってから決断しても遅くないと思うかな。」上から目線にならず「私なら〜するかも」と柔らかく提案する大人の言い回しです。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('往好处想，至少通过这件事你看清了真正重要的是什么。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Reframing & Looking on the Bright Side</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">往好处想，至少通过这件事你看清了真正重要的是什么。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Wǎng hǎochù xiǎng, zhìshǎo tōngguò zhè jiàn shì nǐ kànqīng le zhēnzhèng zhòngyào de shì shénme.</p>
              <p class="text-xs text-neutral-600">「前向きに考えようよ（往好处想）、少なくとも今回のことで本当に大切なものが何かはっきり見えたんだから。」失敗やトラブルの後に視点を切り替える励まし表現です。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('你也别给自己太大压力了，尽人事听天命就好。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Relieving Pressure</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">你也别给自己太大压力了，尽人事听天命就好。</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Nǐ yě bié gěi zìjǐ tài dà yālì le, jìn rénshì tīng tiānmìng jiù hǎo.</p>
              <p class="text-xs text-neutral-600">「自分自身にあまり大きなプレッシャーをかけすぎないで、人事を尽くして天命を待つ（尽人事听天命）で大丈夫だよ。」試験や仕事の結果を待つ相手を労わる名言フレーズです。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('不管你最后怎么选，我都无条件支持你！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Unconditional Support</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">不管你最后怎么选，我都无条件支持你！</p>
              <p class="text-xs text-rose-600 pinyin-text font-medium">Bùguǎn nǐ zuìhòu zěnme xuǎn, wǒ dōu wútiáojiàn zhīchí nǐ!</p>
              <p class="text-xs text-neutral-600">「君が最終的にどんな選択をしようと、私は無条件で応援するよ！」背中をそっと押してあげる最高の決めゼリフです。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：相談・励ましで差がつく重要表現（「倒不如 / 话虽这么说 / 想开点」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 比較してより良い選択肢を勧める「倒不如 (dàobùrú / むしろ〜したほうがいい)」</h4>
              <p class="text-neutral-600">
                前半に <code class="bg-neutral-100 px-1 rounded">与其……</code>（〜するくらいなら）を伴うことも多く、「Aするよりも、むしろBしたほうがかえって良い」と具体的な打開策を提案するときの非常に自然な表現です。<br>
                ・<code class="bg-neutral-100 px-1 rounded">与其在这里胡思乱想，倒不如直接找他坦诚地聊一聊。</code>（ここで思い悩んでいるくらいなら、むしろ直接彼に会って率直に話し合ったほうがいいよ）<br>
                ・<code class="bg-neutral-100 px-1 rounded">既然周末天气这么好，倒不如出去走走散散心。</code>（せっかく週末こんなに天気がいいんだから、むしろ外へ散歩に行って気分転換したほうがいいよ）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 相手の正論を受け止める「话虽这么说 (huà suī zhème shuō)」と、心を軽くする「想开点 (xiǎngkāi diǎn)」</h4>
              <p class="text-neutral-600">
                ・<strong>话虽这么说（そうは言っても・理屈はそうだけど）：</strong>相手のアドバイスや正論を一度認めた上で、「でも感情面ではなかなかそう簡単に割り切れなくて…」と本音を返すときの万能クッション句です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">话虽这么说，可真遇到这种事，心里难免还是有点难受。</code>（そうは言っても、実際にこういうことに直面すると、心の中ではどうしても少し辛いものだよ）<br>
                ・<strong>想开点（気楽に考える・割り切る・くよくよしない）：</strong>悩んでいる相手にかける最も温かく自然な励まし表現です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">过去的事就让它过去吧，凡事都要想开点。</code>（過ぎたことは過去のものとして流そうよ、何事も気楽に考えなくちゃ）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：転職や新しい挑戦で迷う友人の相談に乗るやり取り（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('最近我一直特别纠结，不知道该不该辞掉现在这份稳定但枯燥的工作，去尝试新领域。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">友人A（悩みを打ち明ける）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Zuìjìn wǒ yìzhí tèbié jiūjié, bù zhīdào gāi bù gāi cídiào xiànzài zhè fèn wěndìng dàn kūzào de gōngzuò, qù chángshì xīn lǐngyù.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">最近我一直特别纠结，不知道该不该辞掉现在这份稳定但枯燥的工作，去尝试新领域。</p>
                <p class="text-xs text-neutral-500">最近ずっとすごく迷っていて、今のこの安定しているけれど退屈な仕事を辞めて、新しい分野に挑戦すべきかどうか分からないんだ。</p>
              </div>
            </div>

            <div onclick="speak('我特别理解你的心情，换作是谁都会觉得纠结的。不过，与其每天闷在心里胡思乱想，倒不如先列出利弊，再找前辈聊聊看。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（共感 ＋「倒不如」で提案！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Wǒ tèbié lǐjiě nǐ de xīnqíng, huànzuò shì shéi dōu huì juéde jiūjié de. Búguò, yǔqí měitiān mēn zài xīnlǐ húsī-luànxiǎng, dàobùrú xiān lièchū lìbì, zài zhǎo qiánbèi liáoliao kàn.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">我特别理解你的心情，换作是谁都会觉得纠结的。不过，与其每天闷在心里胡思乱想，倒不如先列出利弊，再找前辈聊聊看。</p>
                <p class="text-xs text-neutral-500">君の気持ちはすごくよく分かるよ、誰だって迷うと思う。でも、毎日心の中で悶々と悩み続けるくらいなら、まずはメリットとデメリットを書き出して、先輩に相談してみたほうがいいんじゃないかな。</p>
              </div>
            </div>

            <div onclick="speak('话虽这么说，可我总担心万一失败了怎么办……')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">友人A（「话虽这么说」で本音を吐露）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Huà suī zhème shuō, kě wǒ zǒng dānxīn wànyī shībài le zěnme bàn……</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">话虽这么说，可我总担心万一失败了怎么办……</p>
                <p class="text-xs text-neutral-500">そうは言っても、万が一失敗したらどうしようってつい心配になっちゃって……。</p>
              </div>
            </div>

            <div onclick="speak('想开点！你还年轻，趁现在有试错的成本去闯一闯挺好的。不管你最后怎么选，我都无条件支持你！')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「想开点」＋「无条件支持你」！）</span>
                <span class="font-bold text-lg text-neutral-900 pinyin-text block">Xiǎngkāi diǎn! Nǐ hái niánqīng, chèn xiànzài yǒu shìcuò de chéngběn qù chuǎng yì chuǎng tǐng hǎo de. Bùguǎn nǐ zuìhòu zěnme xuǎn, wǒ dōu wútiáojiàn zhīchí nǐ!</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">想开点！你还年轻，趁现在有试错的成本去闯一闯挺好的。不管你最后怎么选，我都无条件支持你！</p>
                <p class="text-xs text-neutral-500">気楽に考えなよ！まだ若いんだし、試行錯誤できる今のうちに挑戦してみるのはすごくいいことだよ。君が最終的にどんな選択をしようと、私は無条件で応援するから！</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 51 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. シーン語彙：気持ちがモヤモヤ迷う</span>
            <p class="font-medium text-neutral-900">「誰だって迷ってモヤモヤすると思うよ（换作是谁都会觉得[ ]的）」の空欄に入る単語は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 纠结 (jiūjié) は「心の中で葛藤する・あれこれ迷って決断できない」を表す日常会話の超頻出語彙です。', '不正解！ 散心 (sànxīn) は「気分転換する・気晴らしに出かける」という意味の動詞です。', '换作是谁都会觉得纠结的')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 纠结 (jiūjié)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 纠结 (jiūjié) は「心の中で葛藤する・あれこれ迷って決断できない」を表す日常会話の超頻出語彙です。', '不正解！ 散心 (sànxīn) は「気分転換する・気晴らしに出かける」という意味の動詞です。', '换作是谁都会觉得纠结的')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 散心 (sànxīn)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：気楽に考える・くよくよしない</span>
            <p class="font-medium text-neutral-900">「何事も気楽に考えなくちゃ（凡事都要想[ ]点）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>凡事都要想</span>
              <span onclick="revealAnswer(2, 'kāi (开)', '凡事都要想开点')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>点</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：思い悩む・あれこれ考えすぎる</span>
            <p class="font-medium text-neutral-900">「ここで思い悩んでいるくらいなら、むしろ直接話し合ったほうがいい（与其在这里[ ]，倒不如直接聊一聊）」の空欄4文字（húsī-luànxiǎng）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字4文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['胡思乱想', '胡思亂想'], '胡思乱想')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：正論を受け止めつつ本音を返す</span>
            <p class="font-medium text-neutral-900">「そうは言っても、実際にこういうことに直面すると、心の中ではどうしても少し辛いものだよ（[ ]，可真遇到这种事，心里难免还是有点难受）」の空欄に入るフレーズは？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 话虽这么说 (huà suī zhème shuō) は「そうは言っても・理屈はそうだけど」と相手の正論を一度認めてから本音を述べるクッション句です。', '不正解！ 倒不如 は「むしろ〜したほうがいい」とより良い選択肢を提案する副詞です。', '话虽这么说，可真遇到这种事，心里难免还是有点难受')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 话虽这么说 (huà suī zhème shuō)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 话虽这么说 (huà suī zhème shuō) は「そうは言っても・理屈はそうだけど」と相手の正論を一度認めてから本音を述べるクッション句です。', '不正解！ 倒不如 は「むしろ〜したほうがいい」とより良い選択肢を提案する副詞です。', '话虽这么说，可真遇到这种事，心里难免还是有点难受')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 倒不如 (dàobùrú)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「君が最終的にどんな選択をしようと、私は無条件で応援するよ！」のフルフレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '不管你最后怎么选，我都无条件支持你！', '不管你最后怎么选，我都无条件支持你！')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 51 Special • Iconic Mandopop Anthem of Encouragement
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 五月天（Mayday）『倔强』に学ぶ結果補語「握紧」と強い決意の「绝对不」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              悩みや逆境に立ち向かう人を鼓舞し続ける中華圏ロックの金字塔から、力強く前を向く中国語表現を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">倔强 (Juéjiàng / Stubborn)</h4>
                <p class="text-xs text-neutral-500">原唱：五月天 (Mayday)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『倔强』と迷いを断ち切る誇り】</strong><br>
              台湾を代表するロックバンド五月天が2004年に発表した代表的応援歌。周りと違う道を選んで迷いや逆風にさらされたときでも、自分の信念と誇り（<code class="bg-neutral-200 px-1 rounded">倔强</code>）を信じて一歩踏み出す勇気を描いており、ライブ会場の大合唱の定番として親しまれています（歌詞の全文はGoogle検索などで確認できます）。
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
                  <span class="font-bold text-lg text-rose-950">我和我最后的倔强，握紧双手绝对不放</span>
                  <button onclick="speak('我和我最后的倔强，握紧双手绝对不放')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 pinyin-text font-medium">Wǒ hé wǒ zuìhòu de juéjiàng, wòjǐn shuāngshǒu juéduì bú fàng</p>
                <p class="text-neutral-700 font-medium">僕と僕の最後の誇り、両手を固く握りしめて絶対に離さない</p>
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
                  <span class="font-bold text-neutral-900">結果補語「握紧（固く握りしめる）」と決意の強調「绝对不（絶対に〜しない）」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  動詞 <code class="bg-neutral-200 px-1 rounded">握</code>（握る）の後ろに結果補語 <code class="bg-neutral-200 px-1 rounded">紧</code>（きつく・しっかりと）を添えた <code class="bg-neutral-200 px-1 rounded">握紧</code> は、「ゆるみなく固く握りしめる」という力強い動作を表します（例：<code class="bg-neutral-200 px-1 rounded">抓紧时间</code>＝時間をしっかり掴む・急ぐ）。また、後半の <code class="bg-neutral-200 px-1 rounded">绝对不放</code> のように副詞 <code class="bg-neutral-200 px-1 rounded">绝对</code> を否定の前に置くことで、「何が何でも手放さない」という揺るぎない意志を表現しています。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
