const day69Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="heart-handshake" class="w-3.5 h-3.5"></i>
            <span>Day 69 Executive Mastery (Week 10 • Day 6)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 69: メンタルケア・ウェルビーイング・人間関係＆境界線の伝え方攻略 ＆ 重要表現（边界感 / 内耗 / 劳逸结合）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Mental Well-Being, Healthy Boundaries &amp; Compassionate Dialogue:</strong>
              <span class="ml-1 text-neutral-300">
                長く健やかに働き、良い人間関係を育むうえで欠かせない「適切な距離感（边界感）の伝え方・考えすぎて消耗する状態（精神内耗）からの脱却・角を立てずに依頼を断る表現・アドバイスを急がず寄り添う傾聴・オンとオフの切り替え（劳逸结合）」まで、穏やかで芯のある中国語をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：メンタルケア・断り方＆健全な距離感編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            パーソナルバウンダリーの尊重から、思考の自己消耗（内耗）を止める切り替え、バーンアウト予防、角の立たない丁寧な断り方、相手を急かさない傾聴、週末のリフレッシュ習慣まで、そのまま使える6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('再好的关系也需要保持适当的边界感，互相尊重彼此的私人空间。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Personal Boundaries (边界感)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">再好的关系也需要保持适当的边界感，互相尊重彼此的私人空间。</p>
              <p class="text-xs text-rose-600 font-medium">Zài hǎo de guānxì yě xūyào bǎochí shìdàng de biānjiègǎn, hùxiāng zūnzhòng bǐcǐ de sīrén kōngjiān.</p>
              <p class="text-xs text-neutral-600">「どんなに良い関係であっても適切な境界線（边界感）を保つ必要があり、お互いのプライベートな空間（私人空间）を尊重し合うことが大切です。」</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('与其反复纠结别人的看法、陷入精神内耗，不如把精力放在自己能掌控的事情上。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Letting Go of Overthinking (精神内耗)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">与其反复纠结别人的看法、陷入精神内耗，不如把精力放在自己能掌控的事情上。</p>
              <p class="text-xs text-rose-600 font-medium">Yǔqí fǎnfù jiūjié biérén de kànfǎ, xiànrù jīngshén nèihào, bùrú bǎ jīnglì fàng zài zìjǐ néng zhǎngkòng de shìqing shàng.</p>
              <p class="text-xs text-neutral-600">「他人の見方を繰り返し気に病んで精神的な消耗（精神内耗）に陥るよりも、自分がコントロールできること（能掌控的事情）にエネルギーを注ぐほうがよいです。」</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('长期处于高压状态很容易身心俱疲，学会劳逸结合才能走得更远。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Work-Rest Balance (劳逸结合)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">长期处于高压状态很容易身心俱疲，学会劳逸结合才能走得更远。</p>
              <p class="text-xs text-rose-600 font-medium">Chángqī chǔyú gāoyā zhuàngtài hěn róngyì shēnxīn-jùpí, xuéhuì láoyì-jiéhé cái néng zǒu de gèng yuǎn.</p>
              <p class="text-xs text-neutral-600">「長期にわたり高ストレス状態（高压状态）に置かれると心身ともに疲れ果てやすいため（身心俱疲）、仕事と休養のバランス（劳逸结合）を身につけてこそ長く走り続けられます。」</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('谢谢你的信任，但我最近手头的工作已经排满了，这次恐怕没办法接手。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Polite &amp; Firm Refusal</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">谢谢你的信任，但我最近手头的工作已经排满了，这次恐怕没办法接手。</p>
              <p class="text-xs text-rose-600 font-medium">Xièxie nǐ de xìnrèn, dàn wǒ zuìjìn shǒutóu de gōngzuò yǐjīng páimǎn le, zhè cì kǒngpà méi bànfǎ jiēshǒu.</p>
              <p class="text-xs text-neutral-600">「信頼して声をかけてくれてありがとう。ただ最近手元の仕事（手头的工作）がすでにぎっしり埋まっていて、今回は引き受ける（接手）のが難しそうです。」感謝→事実→辞退の角を立てない王道構成です。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('如果你现在只是想找人倾诉，我随时都在；不用急着坚强，偶尔脆弱一下也没关系。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Empathetic Listening (倾诉)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">如果你现在只是想找人倾诉，我随时都在；不用急着坚强，偶尔脆弱一下也没关系。</p>
              <p class="text-xs text-rose-600 font-medium">Rúguǒ nǐ xiànzài zhǐshì xiǎng zhǎo rén qīngsù, wǒ suíshí dōu zài; búyòng jízhe jiānqiáng, ǒu'ěr cuìruò yíxià yě méi guānxì.</p>
              <p class="text-xs text-neutral-600">「もし今ただ誰かに打ち明けたい（倾诉）だけなら、私はいつでもここにいるよ。無理に強がろうとしなくていいし、たまに弱さを見せても（脆弱一下）大丈夫だからね。」</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('周末我习惯彻底断开工作消息，去散步或放空一会儿，帮自己重新充满电。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Digital Detox &amp; Recharging (放空)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">周末我习惯彻底断开工作消息，去散步或放空一会儿，帮自己重新充满电。</p>
              <p class="text-xs text-rose-600 font-medium">Zhōumò wǒ xíguàn chèdǐ duànkāi gōngzuò xiāoxi, qù sànbù huò fàngkōng yíhuìr, bāng zìjǐ chóngxīn chōngmǎn diàn.</p>
              <p class="text-xs text-neutral-600">「週末は仕事の通知を完全に切って（彻底断开）、散歩に出かけたりしばらく頭を空っぽにしたりして（放空）、自分の充電を満タンにし直す習慣があります。」</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：現代の対話で不可欠な重要表現（「边界感 / 内耗 / 劳逸结合」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 健全な距離感「边界感 (biānjiègǎn)」と、思考の自己消耗「内耗 (nèihào)」</h4>
              <p class="text-neutral-600">
                ・<strong>边界感（境界線・パーソナルバウンダリーの感覚）：</strong>職場でも友人・家族間でも「どこまで立ち入るか／どこから自分の責任か」を線引きする成熟した感覚を指します（類義語：<code class="bg-neutral-100 px-1 rounded">界限感 jièxiàngǎn</code>）。<br>
                例：<code class="bg-neutral-100 px-1 rounded">学会建立健康的边界感，既保护了自己的精力，也尊重了对方的节奏。</code>（健全な境界線を築くことを身につければ、自分のエネルギーを守りつつ相手のペースも尊重できる）<br>
                ・<strong>内耗（精神内耗＝内部消耗・ぐるぐる考えて心をすり減らすこと）：</strong>もともとは物理学・組織論の「内部エネルギー損失」から転じ、現代中国語で最もよく使われるメンタルケア用語の一つです。<br>
                例：<code class="bg-neutral-100 px-1 rounded">停止无效内耗最好的方法，就是先行动起来。</code>（無意味な自己消耗を止める最良の方法は、まず行動に移すことだ）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 持続可能なリズム「劳逸结合 (láoyì-jiéhé)」と、角の立たない断りフレーム</h4>
              <p class="text-neutral-600">
                ・<strong>劳逸结合（労働と休息をバランスよく組み合わせる）：</strong>「劳＝働く・努力する」「逸＝休む・くつろぐ」の対比。無理を重ねて燃え尽きるのを防ぐポジティブな四字熟語です（例：<code class="bg-neutral-100 px-1 rounded">哪怕再忙，也要注意劳逸结合，避免过度透支身体。</code>＝どんなに忙しくても休養のバランスに気を配り、体を無理にすり減らさないようにしよう）。<br>
                ・<strong>ソフトかつ明確に断るコツ：</strong>直接 <code class="bg-neutral-100 px-1 rounded">不行 / 我不做</code> と返す代わりに、① <code class="bg-neutral-100 px-1 rounded">谢谢你的信任 / 真不巧</code>（クッション）＋ ② <code class="bg-neutral-100 px-1 rounded">手头工作已排满</code>（客観的事実）＋ ③ <code class="bg-neutral-100 px-1 rounded">这次恐怕没办法…… / 方便换到下周再确认吗？</code>（柔らかな結論・代替案）の3段構えにすると、信頼を損ねずに境界線を守れます。
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：抱え込みすぎる同僚への共感と境界線アドバイス（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">

            <div onclick="speak('最近团队人手紧，好多额外任务都推给我，我不好意思拒绝，每天加班到深夜，感觉快撑不住了。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">同僚（断れずに業務を抱え込み、限界に近い本音を吐露！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Zuìjìn tuánduì rénshǒu jǐn, hǎoduō éwài rènwu dōu tuī gěi wǒ, wǒ bù hǎoyìsi jùjué, měitiān jiābān dào shēnyè, gǎnjué kuài chēng bú zhù le.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">最近团队人手紧，好多额外任务都推给我，我不好意思拒绝，每天加班到深夜，感觉快撑不住了。</p>
                <p class="text-xs text-neutral-500">最近チームの人手が足りなくて、追加タスクがどんどん僕に回ってくるんだ。断りにくくて毎日深夜まで残業してるから、もう持ちこたえられなさそう（快撑不住了）だよ。</p>
              </div>
            </div>

            <div onclick="speak('听起来你真的太累了。你不是不想帮忙，只是需要给工作设一个清晰的边界感；一直硬扛着反而容易身心俱疲。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（まず労い、「边界感」＋「硬扛着」で状況をやさしく整理！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Tīng qǐlái nǐ zhēn de tài lèi le. Nǐ bú shì bù xiǎng bāngmáng, zhǐshì xūyào gěi gōngzuò shè yí ge qīngxī de biānjiègǎn; yìzhí yìng kángzhe fǎn'ér róngyì shēnxīn-jùpí.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">听起来你真的太累了。你不是不想帮忙，只是需要给工作设一个清晰的边界感；一直硬扛着反而容易身心俱疲。</p>
                <p class="text-xs text-neutral-500">話を聞くだけで本当に疲れ切ってるね。手伝いたくないわけじゃなくて、仕事に明確な境界線を設ける必要があるだけだよ。ずっと無理して一人で抱え込むと（硬扛着）かえって心身ともに疲れ果ててしまうよ。</p>
              </div>
            </div>

            <div onclick="speak('我也知道，但总担心一拒绝别人就会对我有意见，越想越睡不着。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">同僚（嫌われる不安から夜も眠れない悪循環を打ち明ける！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Wǒ yě zhīdào, dàn zǒng dānxīn yí jùjué biérén jiù huì duì wǒ yǒu yìjiàn, yuè xiǎng yuè shuì bù zháo.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">我也知道，但总担心一拒绝别人就会对我有意见，越想越睡不着。</p>
                <p class="text-xs text-neutral-500">自分でもわかってるんだけど、断った途端に周りから不満を持たれるんじゃないかっていつも心配で、考えれば考えるほど眠れなくなってしまうんだ。</p>
              </div>
            </div>

            <div onclick="speak('这就是典型的精神内耗啦！下次可以用温和但坚定的语气说“手头项目已满，需要重新排期”。今晚先彻底放空好好休息，学会劳逸结合吧。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「精神内耗」と名付け、具体的な言い回しと「劳逸结合」を贈る！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Zhè jiùshì diǎnxíng de jīngshén nèihào la! Xià cì kěyǐ yòng wēnhé dàn jiāndìng de yǔqì shuō “shǒutóu xiàngmù yǐ mǎn, xūyào chóngxīn páiqī”. Jīnwǎn xiān chèdǐ fàngkōng hǎohao xiūxi, xuéhuì láoyì-jiéhé ba.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">这就是典型的精神内耗啦！下次可以用温和但坚定的语气说“手头项目已满，需要重新排期”。今晚先彻底放空好好休息，学会劳逸结合吧。</p>
                <p class="text-xs text-neutral-500">それこそ典型的な精神的消耗（精神内耗）だよ！次は穏やかだけど毅然とした口調で「手元の案件がいっぱいなのでスケジュール調整が必要です」って言ってみて。今夜はまず頭を空っぽにしてゆっくり休んで、オンオフのメリハリを大切にしよう。</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 69 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. 人間関係語彙：適切な距離感・パーソナルバウンダリー</span>
            <p class="font-medium text-neutral-900">「どんなに良い関係であっても適切な境界線を保つ必要があります（再好的关系也需要保持适当的[ ]）」の空欄に入る表現は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 边界感 (biānjiègǎn) はお互いの領域やペースを尊重し合う「健全な距離感・バウンダリー」を表す現代中国語の超頻出語です。', '不正解！ 虚荣心 (xūróngxīn) は「見栄・虚栄心」という意味です。', '再好的关系也需要保持适当的边界感')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 边界感 (biānjiègǎn)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 边界感 (biānjiègǎn) はお互いの領域やペースを尊重し合う「健全な距離感・バウンダリー」を表す現代中国語の超頻出語です。', '不正解！ 虚荣心 (xūróngxīn) は「見栄・虚栄心」という意味です。', '再好的关系也需要保持适当的边界感')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 虚荣心 (xūróngxīn)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：仕事と休養のバランスを取る</span>
            <p class="font-medium text-neutral-900">「仕事と休養のバランスを身につけてこそ長く走り続けられます（学会劳[ ]结合才能走得更远）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>学会劳</span>
              <span onclick="revealAnswer(2, 'yì (逸)', '学会劳逸结合才能走得更远')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>结合才能走得更远</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：考えすぎて心をすり減らす自己消耗</span>
            <p class="font-medium text-neutral-900">「他人の見方を気に病んで精神的な消耗に陥る（陷入精神[ ]）」の空欄2文字（nèihào）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['内耗', '內耗'], '陷入精神内耗')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：心身ともに疲れ果てる</span>
            <p class="font-medium text-neutral-900">「長期にわたり高ストレス状態に置かれると心身ともに疲れ果てやすい（长期处于高压状态很容易[ ]）」の空欄に入る成語は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 身心俱疲 (shēnxīn-jùpí) は「心も体もすっかり消耗し切っている（バーンアウト気味）」を表す定番の四字熟語です。', '不正解！ 神采奕奕 (shéncǎi-yìyì) は「生き生きとして精気にあふれている」という正反対の意味です。', '长期处于高压状态很容易身心俱疲')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 身心俱疲 (shēnxīn-jùpí)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 身心俱疲 (shēnxīn-jùpí) は「心も体もすっかり消耗し切っている（バーンアウト気味）」を表す定番の四字熟語です。', '不正解！ 神采奕奕 (shéncǎi-yìyì) は「生き生きとして精気にあふれている」という正反対の意味です。', '长期处于高压状态很容易身心俱疲')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 神采奕奕 (shéncǎi-yìyì)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「もし今ただ誰かに打ち明けたいだけなら、私はいつでもここにいるよ。無理に強がらなくていいし、たまに弱さを見せても大丈夫だからね。」の中国語フレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '如果你现在只是想找人倾诉，我随时都在；不用急着坚强，偶尔脆弱一下也没关系。', '如果你现在只是想找人倾诉，我随时都在；不用急着坚强，偶尔脆弱一下也没关系。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 69 Special • Self-Acceptance &amp; Emotional Resilience
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 蔡依林（Jolin Tsai）『玫瑰少年』に学ぶ反語表現「哪……没有……」と自分を肯定する力
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              完璧でなくても、自分を守るトゲ（境界線）があってもいい——中華圏で多くの人の心を救ってきた金曲奨受賞作から、凛とした自己肯定の表現を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">玫瑰少年 (Méigui Shàonián / Womxnly)</h4>
                <p class="text-xs text-neutral-500">原唱：蔡依林 (Jolin Tsai) ／ 作词：阿信（五月天）・蔡依林</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『玫瑰少年』と傷・境界線を受け入れる美学】</strong><br>
              2018年に発表され、2019年の第30回金曲奨で「年度歌曲奨」を受賞した名曲。他人の決めつけた基準に傷つきながらも「ありのままの自分を生きていい」と力強く肯定するメッセージは、世代や国境を超えて自己受容と人間関係の尊厳を象徴するアンセムとして愛され続けています。（※歌詞全文はGoogle検索で「蔡依林 玫瑰少年 歌词」と検索してご確認ください）
            </p>
          </div>

          <!-- 歌詞フレーズセクション -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-6">
            <div class="flex justify-between items-center border-b border-neutral-200 pb-3">
              <h4 class="text-md font-bold text-neutral-900 flex items-center space-x-2">
                <i data-lucide="mic" class="w-4 h-4 text-rose-600"></i>
                <span>印象的な一節を聴いてみよう</span>
              </h4>
            </div>

            <div class="space-y-4 text-xs sm:text-sm">
              <div class="p-4 rounded-xl border-2 border-rose-200 bg-rose-50/30 hover-lift transition space-y-1">
                <div class="flex justify-between items-start">
                  <span class="font-bold text-lg text-rose-950">哪朵玫瑰，没有荆棘</span>
                  <button onclick="speak('哪朵玫瑰，没有荆棘')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 font-medium">Nǎ duǒ méigui, méiyǒu jīngjí</p>
                <p class="text-neutral-700 font-medium">どのバラに、トゲがないだろう（トゲのないバラなんてない）</p>
                <p class="text-[11px] text-neutral-400 pt-1">出典：蔡依林『玫瑰少年』</p>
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
                  <span class="font-bold text-neutral-900">詩的で説得力のある反語「哪＋量詞＋名詞，没有……？」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  このフレーズは「疑問」ではなく、「〜がないものなどあるだろうか（いや、誰しも必ず持っている）」という強い肯定を導く<strong>反語構文</strong>です。花や雲に使う量詞 <code class="bg-neutral-200 px-1 rounded">朵 (duǒ)</code> と「いばら・トゲ」を意味する <code class="bg-neutral-200 px-1 rounded">荆棘 (jīngjí)</code> をわずか7文字で対比させています。日常会話で落ち込む人を励ますときにも、<code class="bg-neutral-200 px-1 rounded">哪个人没有犯过错呢？</code>（誰だって間違いを犯したことくらいあるさ）と応用できる、温かく説得力のある構文です。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
