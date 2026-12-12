const day63Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="globe-2" class="w-3.5 h-3.5"></i>
            <span>Day 63 Scene Mastery (Week 9 • Day 7 • Week 9 Finale)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 63: 異文化コミュニケーション・価値観の議論＆説得力のある意見表明攻略 ＆ 重要表現（归根结底 / 求同存异 / 换位思考）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Cross-Cultural Dialogue, Persuasive Rhetoric &amp; Nuanced Debate:</strong>
              <span class="ml-1 text-neutral-300">
                Week 9 の総仕上げとして、国際的なビジネスや友人との深い対話で欠かせない「文化や価値観の違いの尊重・相手の視点に立つ共感・一面的な意見への丁寧な反論・本質を突く結論提示と合意形成」まで、説得力のある表現をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：異文化対話・価値観の議論＆合意形成編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            価値観の相違を乗り越えるスタンス表明から、相手の立場に立つ共感、丁寧な反論、誤解を防ぐ率直な確認、最終的な合意形成まで、知的な対話でそのまま使える6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('每个国家的文化背景不同，遇到分歧时最重要的是保持开放的心态，学会求同存异。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Embracing Differences (求同存异)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">每个国家的文化背景不同，遇到分歧时最重要的是保持开放的心态，学会求同存异。</p>
              <p class="text-xs text-rose-600 font-medium">Měi ge guójiā de wénhuà bèijǐng bùtóng, yùdào fēnqí shí zuì zhòngyào de shì bǎochí kāifàng de xīntài, xuéhuì qiútóng-cúnyì.</p>
              <p class="text-xs text-neutral-600">「国ごとに文化背景が異なるため、意見の相違（分歧）に直面したときに最も大切なのはオープンなマインドを保ち、違いを認めつつ共通点を見出す（求同存异）ことを学ぶことです。」</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('只要我们多一点换位思考，站在对方的角度看问题，很多误会其实都能迎刃而解。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Perspective-Taking &amp; Empathy (换位思考)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">只要我们多一点换位思考，站在对方的角度看问题，很多误会其实都能迎刃而解。</p>
              <p class="text-xs text-rose-600 font-medium">Zhǐyào wǒmen duō yìdiǎn huànwèi sīkǎo, zhàn zài duìfāng de jiǎodù kàn wèntí, hěn duō wùhuì qíshí dōu néng yíngrèn'érjiě.</p>
              <p class="text-xs text-neutral-600">「私たちがもう少し相手の立場に立って考え（换位思考）、相手の視点から物事を見るようにすれば、多くの誤解は実はすべてすんなりと解決できます（迎刃而解）。」</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('跨文化沟通说到底，归根结底还是人与人之间的真诚交流，信任和尊重才是关键。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Getting to the Core Essence (归根结底)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">跨文化沟通说到底，归根结底还是人与人之间的真诚交流，信任和尊重才是关键。</p>
              <p class="text-xs text-rose-600 font-medium">Kuàwénhuà gōutōng shuōdàodǐ, guīgēn-jiédǐ háishi rén yǔ rén zhījiān de zhēnchéng jiāoliú, xìnrèn hé zūnzhòng cái shì guānjiàn.</p>
              <p class="text-xs text-neutral-600">「異文化コミュニケーションは突き詰めれば（说到底）、結局のところ（归根结底）人と人との誠実な交流であり、信頼と尊重こそが鍵なのです。」</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('不可否认这种做法效率很高，但从长远来看，我们也需要兼顾团队成员的个人感受。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Constructive Counterargument (不可否认)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">不可否认这种做法效率很高，但从长远来看，我们也需要兼顾团队成员的个人感受。</p>
              <p class="text-xs text-rose-600 font-medium">Bùkě fǒurèn zhè zhǒng zuòfǎ xiàolǜ hěn gāo, dàn cóng chángyuǎn lái kàn, wǒmen yě xūyào jiāngù tuánduì chéngyuán de gèrén gǎnshòu.</p>
              <p class="text-xs text-neutral-600">「このやり方の効率が非常に高いことは否定できません（不可否认）が、長期的な視点で見れば、チームメンバー個人の感情にも配慮する（兼顾）必要があります。」角を立てずに反論する知的なフレーズです。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('为了避免因为表达方式不同产生歧义，关键事项我们还是直接坦诚沟通确认一下比较好。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Clarifying Nuances &amp; Avoiding Ambiguity</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">为了避免因为表达方式不同产生歧义，关键事项我们还是直接坦诚沟通确认一下比较好。</p>
              <p class="text-xs text-rose-600 font-medium">Wèile bìmiǎn yīnwèi biǎodá fāngshì bùtóng chǎnshēng qíyì, guānjiàn shìxiàng wǒmen háishi zhíjiē tǎnchéng gōutōng quèrèn yíxià bǐjiào hǎo.</p>
              <p class="text-xs text-neutral-600">「表現方法の違いによって解釈のズレ（歧义）が生じるのを避けるため、重要事項はやはり直接率直にコミュニケーションをとって（坦诚沟通）確認しておく方が良いでしょう。」</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('虽然大家的成长环境不一样，但正因如此才能优势互补，最终在核心目标上达成共识。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Synergy &amp; Reaching Consensus (达成共识)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">虽然大家的成长环境不一样，但正因如此才能优势互补，最终在核心目标上达成共识。</p>
              <p class="text-xs text-rose-600 font-medium">Suīrán dàjiā de chéngzhǎng huánjìng bù yíyàng, dàn zhèng yīn rúcǐ cái néng yōushì hùbǔ, zuìzhōng zài héxīn mùbiāo shàng dáchéng gòngshí.</p>
              <p class="text-xs text-neutral-600">「みんなの育った環境は異なりますが、まさにそれゆえに（正因如此）強みを補い合う（优势互补）ことができ、最終的に核心となる目標において合意に達する（达成共识）ことができるのです。」</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：議論の説得力を高める重要表現（「归根结底 / 求同存异 / 换位思考」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 本質を突く結論接続詞「归根结底 (guīgēn-jiédǐ)」と、譲歩フレーム「不可否认……，但……」</h4>
              <p class="text-neutral-600">
                ・<strong>归根结底（突き詰めれば・結局のところ）：</strong>複雑な現象や議論の枝葉を取り払い、「根源（根）と結論（底）に帰着させると〜だ」と核心をまとめる非常に説得力の高い四字熟語です（同義表現：<code class="bg-neutral-100 px-1 rounded">说到底 / 究其根本</code>）。<br>
                例：<code class="bg-neutral-100 px-1 rounded">所有商业模式的成功，归根结底都离不开对用户需求的深刻理解。</code>（すべてのビジネスモデルの成功は、突き詰めればユーザーニーズへの深い理解と切り離せない）<br>
                ・<strong>不可否认……，但……（〜であることは否定できないが、しかし……）：</strong>相手の意見や事実の妥当性をまず一度認めた上で自分の主張を展開する、ディベート・ビジネス交渉の鉄板フレームです。<br>
                例：<code class="bg-neutral-100 px-1 rounded">不可否认直接表达意见很高效，但在某些场合委婉一点更容易让人接受。</code>（直接意見を述べるのが効率的であることは否定できないが、ある場面では少し遠回しに伝えた方が相手に受け入れられやすい）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 異文化・対話の核心を表す「求同存异 (qiútóng-cúnyì)」と「换位思考 (huànwèi sīkǎo)」</h4>
              <p class="text-neutral-600">
                ・<strong>求同存异（共通点を探り、相違点はそのまま認め合う）：</strong>外交から日常のチームワークまで幅広く使われる洗練された四字熟語です。「無理に相手を変えようとせず、異なる部分を尊重しながら協力する」という成熟した姿勢を示します。<br>
                ・<strong>换位思考（位置を入れ替えて考える＝相手の立場に立って考える）：</strong>世代間・部署間・国際間のギャップを埋めるときにネイティブが最も頻繁に口にするキーワードです（例：<code class="bg-neutral-100 px-1 rounded">学会换位思考</code>＝相手の立場に立って考えることを身につける）。
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：多国籍チームでのコミュニケーションスタイルをめぐる対話（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('我发现咱们跨国团队开会时，有的同事习惯有话直说，有的同事则表达得比较委婉，有时候容易产生小摩擦。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">同僚（「有话直说」と「委婉」のコミュニケーション文化差を提起！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Wǒ fāxiàn zánmen kuàguó tuánduì kāihuì shí, yǒude tóngshì xíguàn yǒuhuà-zhíshuō, yǒude tóngshì zé biǎodá de bǐjiào wěiwǎn, yǒushíhou róngyì chǎnshēng xiǎo mócā.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">我发现咱们跨国团队开会时，有的同事习惯有话直说，有的同事则表达得比较委婉，有时候容易产生小摩擦。</p>
                <p class="text-xs text-neutral-500">僕たちの多国籍チームで会議をするとき、思ったことを率直に言う（有话直说）習慣の同僚もいれば、比較的遠回し（委婉）に表現する同僚もいて、時々小さな摩擦が生じやすいと気づいたんだ。</p>
              </div>
            </div>

            <div onclick="speak('确实如此。不可否认有话直说能提高决策效率，但委婉表达也是为了照顾对方的面子，只要多一点换位思考就能理解。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「不可否认……，但……」＋「换位思考」で双方の意図を分析！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Quèshí rúcǐ. Bùkě fǒurèn yǒuhuà-zhíshuō néng tígāo juécè xiàolǜ, dàn wěiwǎn biǎodá yě shì wèile zhàogù duìfāng de miànzi, zhǐyào duō yìdiǎn huànwèi sīkǎo jiù néng lǐjiě.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">确实如此。不可否认有话直说能提高决策效率，但委婉表达也是为了照顾对方的面子，只要多一点换位思考就能理解。</p>
                <p class="text-xs text-neutral-500">確かにその通りだね。率直に話すことが意思決定の効率を高めるのは否定できないけれど、遠回しな表現も相手の顔を立てる（照顾面子）ためだから、もう少し相手の立場に立って考えれば理解できるよ。</p>
              </div>
            </div>

            <div onclick="speak('有道理！那为了避免在截止日期或分工这些关键问题上产生歧义，咱们最好在会后把结论写进书面纪要里。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">同僚（「歧义」を防ぐ実践的なルールを提案！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Yǒu dàolǐ! Nà wèile bìmiǎn zài jiézhǐ rìqī huò fēngōng zhèxiē guānjiàn wèntí shàng chǎnshēng qíyì, zánmen zuìhǎo zài huìhòu bǎ jiélùn xiě jìn shūmiàn jìyào lǐ.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">有道理！那为了避免在截止日期或分工这些关键问题上产生歧义，咱们最好在会后把结论写进书面纪要里。</p>
                <p class="text-xs text-neutral-500">一理あるね！それなら締切日や役割分担といった重要事項で解釈のズレ（歧义）が生じるのを避けるために、会議後に結論を書面の議事録に書き込んでおくのがベストだね。</p>
              </div>
            </div>

            <div onclick="speak('完全赞同！求同存异、坦诚沟通，归根结底只要大家的目标一致，文化差异反而会成为团队最大的优势。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「求同存异」＋「归根结底」で建設的に締めくくる！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Wánquán zàntóng! Qiútóng-cúnyì, tǎnchéng gōutōng, guīgēn-jiédǐ zhǐyào dàjiā de mùbiāo yízhì, wénhuà chāyì fǎn'ér huì chéngwéi tuánduì zuì dà de yōushì.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">完全赞同！求同存异、坦诚沟通，归根结底只要大家的目标一致，文化差异反而会成为团队最大的优势。</p>
                <p class="text-xs text-neutral-500">全面的に賛成だよ！違いを認めつつ共通点を見出し、率直にコミュニケーションをとれば、突き詰めるところみんなの目標さえ一致していれば、文化の違いはかえってチーム最大の強みになるはずさ。</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 63 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. 異文化・交渉語彙：違いを認めつつ共通点を見出す</span>
            <p class="font-medium text-neutral-900">「意見の相違に直面したときに最も大切なのはオープンなマインドを保ち、違いを認めつつ共通点を見出すことだ（遇到分歧时最重要的是保持开放的心态，学会[ ]）」の空欄に入る四字熟語は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 求同存异 (qiútóng-cúnyì) は「共通点を求め（求同）、相違点は尊重して残す（存异）」という成熟した対話姿勢を表す四字熟語です。', '不正解！ 自相矛盾 (zìxiāng-máodùn) は「自分の言動が矛盾している（自己矛盾）」という意味です。', '学会求同存异')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 求同存异 (qiútóng-cúnyì)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 求同存异 (qiútóng-cúnyì) は「共通点を求め（求同）、相違点は尊重して残す（存异）」という成熟した対話姿勢を表す四字熟語です。', '不正解！ 自相矛盾 (zìxiāng-máodùn) は「自分の言動が矛盾している（自己矛盾）」という意味です。', '学会求同存异')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 自相矛盾 (zìxiāng-máodùn)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：突き詰めれば・結局のところ</span>
            <p class="font-medium text-neutral-900">「異文化コミュニケーションは結局のところ人と人との誠実な交流だ（跨文化沟通归[ ]结底还是人与人之间的真诚交流）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>跨文化沟通归</span>
              <span onclick="revealAnswer(2, 'gēn (根)', '归根结底还是人与人之间的真诚交流')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>结底还是人与人之间的真诚交流</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：相手の立場に立って考える</span>
            <p class="font-medium text-neutral-900">「私たちがもう少し相手の立場に立って考えれば、多くの誤解はすべて解決できます（只要我们多一点换位[ ]，很多误会都能迎刃而解）」の空欄2文字（sīkǎo）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['思考'], '多一点换位思考')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：〜であることは否定できないが（丁寧な譲歩）</span>
            <p class="font-medium text-neutral-900">「このやり方の効率が非常に高いことは否定できませんが、長期的な視点で見れば個人の感情にも配慮する必要があります（[ ]这种做法效率很高，但从长远来看也需要兼顾个人感受）」の空欄に入る表現は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 不可否认 (bùkě fǒurèn) は相手の論点の正しさをまず認めてから自分の主張へつなげる、説得力抜群の表現です。', '不正解！ 巴不得 (bābude) は「今すぐにでも〜したくてたまらない」という意味の口語表現です。', '不可否认这种做法效率很高')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 不可否认 (bùkě fǒurèn)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 不可否认 (bùkě fǒurèn) は相手の論点の正しさをまず認めてから自分の主張へつなげる、説得力抜群の表現です。', '不正解！ 巴不得 (bābude) は「今すぐにでも〜したくてたまらない」という意味の口語表現です。', '不可否认这种做法效率很高')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 巴不得 (bābude)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「みんなの育った環境は異なりますが、まさにそれゆえに強みを補い合い、最終的に核心となる目標において合意に達することができます。」の後半フレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '但正因如此才能优势互补，最终在核心目标上达成共识。', '但正因如此才能优势互补，最终在核心目标上达成共识。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 63 Special • Philosophical Road Anthem &amp; Life Values
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 朴树（Pu Shu）『平凡之路』に学ぶ経験の副詞「曾经（かつて）」と四字熟語「人山人海」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              Week 9 のフィナーレを飾るのは、広い世界を旅し多くの人々と出会った末に「平凡であることの尊さ」という人生観にたどり着く伝説的名曲！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">平凡之路 (Píngfán Zhī Lù / The Ordinary Road)</h4>
                <p class="text-xs text-neutral-500">原唱：朴树 (Pu Shu) ／ 作词：韩寒・朴树</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『平凡之路』と人生の旅路の哲学】</strong><br>
              中国のシンガーソングライター朴树（プー・シュー）が作家・映画監督の韩寒（ハン・ハン）と共同で作詞し、映画『后会无期（いつか、また）』の主題歌として2014年に発表した不朽の名作。壮大な山や大海を越え、無数の人波を通り抜けた果てに「平凡こそが唯一の答えだ」と静かに悟る歌詞は、世代や国境を越えて聴く人の人生観に深く語りかけます。（※歌詞全文はGoogle検索で「朴树 平凡之路 歌词」と検索してご確認ください）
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
                  <span class="font-bold text-lg text-rose-950">我曾经跨过山和大海，也穿过人山人海</span>
                  <button onclick="speak('我曾经跨过山和大海，也穿过人山人海')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 font-medium">Wǒ céngjīng kuàguo shān hé dàhǎi, yě chuānguò rénshān-rénhǎi</p>
                <p class="text-neutral-700 font-medium">僕はかつて山や大海を越え、無数の人波の中も通り抜けてきた</p>
                <p class="text-[11px] text-neutral-400 pt-1">出典：朴树『平凡之路』</p>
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
                  <span class="font-bold text-neutral-900">過去の経験を振り返る「曾经（かつて）」と動作の通過「跨过 / 穿过」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  副詞 <code class="bg-neutral-200 px-1 rounded">曾经 (céngjīng)</code> は動詞の前に置いて「かつて〜したことがある（今は状況が変わっているニュアンスを含む）」と人生やキャリアの軌跡を語るときに欠かせない表現です。また、<code class="bg-neutral-200 px-1 rounded">跨过</code>（山や海・困難を乗り越える）と <code class="bg-neutral-200 px-1 rounded">穿过</code>（空間や人混みを通り抜ける）の対比、さらに「人であふれかえる様子」を表す定番の四字熟語 <code class="bg-neutral-200 px-1 rounded">人山人海 (rénshān-rénhǎi)</code> が重なることで、旅と人生の広がりを見事に表現しています。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
