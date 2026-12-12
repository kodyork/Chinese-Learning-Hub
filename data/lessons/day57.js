const day57Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="briefcase" class="w-3.5 h-3.5"></i>
            <span>Day 57 Scene Mastery (Week 9 • Day 1)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 57: ビジネス会議・プロジェクト進捗・報告攻略 ＆ 重要表現（针对 / 落实 / 推进）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Week 9 Advanced Real-World & Professional Scenarios:</strong>
              <span class="ml-1 text-neutral-300">
                中国語圏の職場やプロジェクト会議で頻出する「進捗のすり合わせ・課題と代替案の報告・担当と期限の確定・資料確認の依頼」まで、プロフェッショナルな実践表現をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：ビジネス会議・進捗報告編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            会議の冒頭での目的共有から、ボトルネックの報告、ネクストアクションの割り振り、議事録の共有まで、実際のビジネスの現場でそのまま使える6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('今天开会主要是想针对下个季度的推广方案对齐一下进度。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Kickoff & Aligning Progress</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">今天开会主要是想针对下个季度的推广方案对齐一下进度。</p>
              <p class="text-xs text-rose-600 font-medium">Jīntiān kāihuì zhǔyào shì xiǎng zhēnduì xià ge jìdù de tuīguǎng fāng'àn duìqí yíxià jìndù.</p>
              <p class="text-xs text-neutral-600">「今日の会議は主に、来四半期のプロモーション案について進捗のすり合わせ（对齐进度）をしたいと思います。」中国のIT・ビジネス現場で超頻出の <code class="bg-neutral-100 px-1 rounded">对齐 (duìqí)</code> を使った定番表現です。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('目前技术对接上遇到一点小卡点，不过我们已经准备好备选方案了。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Reporting Blockers & Backup Plans</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">目前技术对接上遇到一点小卡点，不过我们已经准备好备选方案了。</p>
              <p class="text-xs text-rose-600 font-medium">Mùqián jìshù duìjiē shàng yùdào yìdiǎn xiǎo kǎdiǎn, búguò wǒmen yǐjīng zhǔnbèi hǎo bèixuǎn fāng'àn le.</p>
              <p class="text-xs text-neutral-600">「現在、技術連携（对接）の面で少しボトルネック（卡点）が生じていますが、すでに代替案（备选方案）を用意しています。」課題と解決策をセットで報告するスマートな一言です。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('讨论出来的事项需要尽快落实到具体负责人和时间节点上。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Assigning Owners & Deadlines</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">讨论出来的事项需要尽快落实到具体负责人和时间节点上。</p>
              <p class="text-xs text-rose-600 font-medium">Tǎolùn chūlái de shìxiàng xūyào jǐnkuài luòshí dào jùtǐ fùzérén hé shíjiān jiédiǎn shàng.</p>
              <p class="text-xs text-neutral-600">「議論で決まった事項は、できるだけ早く具体的な担当者とマイルストーン（时间节点）に落とし込む必要があります。」実務推進に欠かせないフレーズです。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('只要各部门配合到位，这个项目完全可以按原计划顺利推进。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Cross-Team Collaboration & Execution</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">只要各部门配合到位，这个项目完全可以按原计划顺利推进。</p>
              <p class="text-xs text-rose-600 font-medium">Zhǐyào gè bùmén pèihé dàowèi, zhège xiàngmù wánquán kěyǐ àn yuán jìhuà shùnlì tuījìn.</p>
              <p class="text-xs text-neutral-600">「各部門の連携がしっかり取れていれば（配合到位）、このプロジェクトは当初の計画通り順調に推進できます。」前向きな見通しを共有する表現です。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('初稿我已经发到您邮箱了，麻烦抽空过目一下，看看哪里还需要调整。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Requesting Review & Feedback</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">初稿我已经发到您邮箱了，麻烦抽空过目一下，看看哪里还需要调整。</p>
              <p class="text-xs text-rose-600 font-medium">Chūgǎo wǒ yǐjīng fā dào nín yóuxiāng le, máfan chōukòng guòmù yíxià, kànkan nǎlǐ hái xūyào tiáozhěng.</p>
              <p class="text-xs text-neutral-600">「初稿をメールでお送りしましたので、お時間のある時に目を通していただき（抽空过目一下）、どこを調整すべきかご確認いただけますでしょうか。」目上の人にも使える丁寧な依頼表現です。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('那今天就先聊到这儿，会后我把会议纪要发到群里，大家核对一下。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Wrapping Up & Sharing Minutes</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">那今天就先聊到这儿，会后我把会议纪要发到群里，大家核对一下。</p>
              <p class="text-xs text-rose-600 font-medium">Nà jīntiān jiù xiān liáo dào zhèr, huìhòu wǒ bǎ huìyì jìyào fā dào qún lǐ, dàjiā héduì yíxià.</p>
              <p class="text-xs text-neutral-600">「では今日はここまでにして、会議後に議事録（会议纪要）をグループチャットに送りますので、皆さん照合・確認（核对）してください。」会議の締めの定番フレーズです。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：ビジネスの現場で差がつく重要表現（「针对 / 落实 / 推进」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 焦点・対象をピンポイントで示す「针对 (zhēnduì / 〜に対して・〜に照準を合わせて)」</h4>
              <p class="text-neutral-600">
                単なる「对于（〜について）」よりも、「特定の課題・対象に的を絞って対応する」という強い焦点化を表す介詞・動詞です。会議や提案書で非常に重宝します。<br>
                ・<code class="bg-neutral-100 px-1 rounded">针对客户提出的反馈，我们连夜优化了操作界面。</code>（顧客から寄せられたフィードバックに対し、私たちは夜通しで操作画面を改善しました）<br>
                ・<code class="bg-neutral-100 px-1 rounded">这项措施主要针对刚入职的新人。</code>（この施策は主に新入社員を対象としています）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 計画を実行に移す「落实 (luòshí)」と、プロジェクトを前進させる「推进 (tuījìn)」</h4>
              <p class="text-neutral-600">
                ・<strong>落实（確実に実行する・現場に落とし込む）：</strong>机上の空論で終わらせず、具体的な行動や担当者に着地させることを意味します（<code class="bg-neutral-100 px-1 rounded">落实到位</code>＝徹底的に実行する）。<br>
                例：<code class="bg-neutral-100 px-1 rounded">光有好点子还不够，关键在于如何把细节落实到位。</code>（良いアイデアがあるだけでは不十分で、鍵は細部をいかに確実に実行へ落とし込むかにある）<br>
                ・<strong>推进（推進する・前へ進める）：</strong>プロジェクト・業務・改革などを段階的に前進させる動詞です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">目前整体进度符合预期，各项工作都在稳步推进中。</code>（現在の全体進捗は予想通りで、各業務はすべて着実に推進中です）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：新製品リリースに向けた週次進捗ミーティング（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('各位早！今天开会主要是想针对下个月的新品上线，跟大家对齐一下目前的整体进度。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">PM・あなた（「针对」＋「对齐进度」で会議開始！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Gèwèi zǎo! Jīntiān kāihuì zhǔyào shì xiǎng zhēnduì xià ge yuè de xīnpǐn shàngxiàn, gēn dàjiā duìqí yíxià mùqián de zhěngtǐ jìndù.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">各位早！今天开会主要是想针对下个月的新品上线，跟大家对齐一下目前的整体进度。</p>
                <p class="text-xs text-neutral-500">皆さんおはようございます！今日の会議は主に、来月の新製品リリースに向けて、皆さんと現在の全体進捗をすり合わせたいと思います。</p>
              </div>
            </div>

            <div onclick="speak('开发这边核心功能已经测试完成了，只是第三方接口对接上遇到一点小卡点，不过我们已经准备好备选方案了。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">開発リード（「卡点」＋「备选方案」で簡潔に報告！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Kāifā zhèbiān héxīn gōngnéng yǐjīng cèshì wánchéng le, zhǐshì dì-sānfāng jiēkǒu duìjiē shàng yùdào yìdiǎn xiǎo kǎdiǎn, búguò wǒmen yǐjīng zhǔnbèi hǎo bèixuǎn fāng'àn le.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">开发这边核心功能已经测试完成了，只是第三方接口对接上遇到一点小卡点，不过我们已经准备好备选方案了。</p>
                <p class="text-xs text-neutral-500">開発側ではコア機能のテストはすでに完了しています。ただサードパーティAPIとの連携で少しボトルネックが出ていますが、すでに代替案を用意済みです。</p>
              </div>
            </div>

            <div onclick="speak('太好了，处理得很及时！那讨论出来的事项还需要尽快落实到具体负责人和时间节点上，确保按期推进。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">PM・あなた（「落实」＋「推进」でネクストアクション確認！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Tài hǎo le, chǔlǐ de hěn jíshí! Nà tǎolùn chūlái de shìxiàng hái xūyào jǐnkuài luòshí dào jùtǐ fùzérén hé shíjiān jiédiǎn shàng, quèbǎo ànqī tuījìn.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">太好了，处理得很及时！那讨论出来的事项还需要尽快落实到具体负责人和时间节点上，确保按期推进。</p>
                <p class="text-xs text-neutral-500">素晴らしい、対応がとても迅速ですね！では議論で決まった事項はできるだけ早く具体的な担当者とマイルストーンに落とし込んで、期限通りに推進できるよう確実にしましょう。</p>
              </div>
            </div>

            <div onclick="speak('收到！会后我马上把会议纪要发到群里，大家核对一下各自的截止日期。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">同僚（「收到！」＋「会议纪要」でスマートに返答！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Shōudào! Huìhòu wǒ mǎshàng bǎ huìyì jìyào fā dào qún lǐ, dàjiā héduì yíxià gèzì de jiézhǐ rìqī.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">收到！会后我马上把会议纪要发到群里，大家核对一下各自的截止日期。</p>
                <p class="text-xs text-neutral-500">了解しました！会議後にすぐ議事録をグループに送りますので、皆さん各自の締切日（截止日期）をご確認ください。</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 57 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. シーン語彙：代替案・バックアッププラン</span>
            <p class="font-medium text-neutral-900">「すでに代替案を用意しています（我们已经准备好[ ]了）」の空欄に入るビジネス語彙は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 备选方案 (bèixuǎn fāng\'àn) はトラブルや遅延に備えた「代替案・プランB」を表す重要語彙です。', '不正解！ 会议纪要 (huìyì jìyào) は会議の内容をまとめた「議事録」という意味です。', '我们已经准备好备选方案了')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 备选方案 (bèixuǎn fāng'àn)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 备选方案 (bèixuǎn fāng\'àn) はトラブルや遅延に備えた「代替案・プランB」を表す重要語彙です。', '不正解！ 会议纪要 (huìyì jìyào) は会議の内容をまとめた「議事録」という意味です。', '我们已经准备好备选方案了')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 会议纪要 (huìyì jìyào)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：計画を実行に落とし込む</span>
            <p class="font-medium text-neutral-900">「できるだけ早く具体的な担当者に落とし込む必要があります（需要尽快落[ ]到具体负责人上）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>需要尽快落</span>
              <span onclick="revealAnswer(2, 'shí (实)', '落实到具体负责人')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>到具体负责人上</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：推進する・前へ進める</span>
            <p class="font-medium text-neutral-900">「このプロジェクトは当初の計画通り順調に推進できます（这个项目完全可以按原计划顺利[ ]）」の空欄2文字（tuījìn）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['推进', '推進'], '顺利推进')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：特定の課題・対象に焦点を絞る</span>
            <p class="font-medium text-neutral-900">「顧客から寄せられたフィードバックに対し、私たちは操作画面を改善しました（[ ]客户提出的反馈，我们优化了操作界面）」の空欄に入る介詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 针对 (zhēnduì) は「〜に対して・〜に的を絞って」と対象を明確にするビジネス必須語彙です。', '不正解！ 万一 は「万が一〜したら」という仮定の接続詞です。', '针对客户提出的反馈，我们优化了操作界面')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 针对 (zhēnduì)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 针对 (zhēnduì) は「〜に対して・〜に的を絞って」と対象を明確にするビジネス必須語彙です。', '不正解！ 万一 は「万が一〜したら」という仮定の接続詞です。', '针对客户提出的反馈，我们优化了操作界面')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 万一 (wànyī)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「初稿をメールでお送りしましたので、お時間のある時に目を通していただけますでしょうか。」のフルフレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '初稿我已经发到您邮箱了，麻烦抽空过目一下。', '初稿我已经发到您邮箱了，麻烦抽空过目一下。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 57 Special • Iconic Mandopop Anthem of Direction & Purpose
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 逃跑计划（Escape Plan）『夜空中最亮的星』に学ぶ「每当…（〜するたびに）」と動詞「指引」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              迷いの中でも目標を見失わず前へ進む力をくれる中華圏ロックの名曲から、美しい方向・導きの表現を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">夜空中最亮的星 (Yèkōng zhōng Zuì Liàng de Xīng / Brightest Star in the Night Sky)</h4>
                <p class="text-xs text-neutral-500">原唱：逃跑计划 (Escape Plan)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『夜空中最亮的星』と希望の道しるべ】</strong><br>
              北京を拠点に活動するロックバンド逃跑计划（Escape Plan）が2011年に発表した代表曲。暗闇の中で迷ったときに進むべき方向を示してくれる「夜空で一番輝く星」への祈りを歌い上げ、中華圏の若者や挑戦を続ける人々の定番応援ソングとして圧倒的な支持を集めています。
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
                  <span class="font-bold text-lg text-rose-950">每当我找不到存在的意义，每当我迷失在黑夜里，夜空中最亮的星，请指引我靠近你</span>
                  <button onclick="speak('每当我找不到存在的意义，每当我迷失在黑夜里，夜空中最亮的星，请指引我靠近你')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 font-medium">Měidāng wǒ zhǎobudào cúnzài de yìyì, měidāng wǒ míshī zài hēiyè lǐ, yèkōng zhōng zuì liàng de xīng, qǐng zhǐyǐn wǒ kàojìn nǐ</p>
                <p class="text-neutral-700 font-medium">存在の意味が見つからないたび、暗闇の中で道に迷うたび、夜空で一番輝く星よ、どうか僕を君のそばへ導いておくれ</p>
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
                  <span class="font-bold text-neutral-900">反復条件「每当……（〜するたびにいつも）」と兼語文の「指引 + 人 + 动作」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  文頭の <code class="bg-neutral-200 px-1 rounded">每当</code> は「ある特定の状況になるたびに毎回」という習慣・反復の感情を込める接続表現です（例：<code class="bg-neutral-200 px-1 rounded">每当遇到困难，我都会想起前辈的建议</code>＝困難に直面するたび、いつも先輩のアドバイスを思い出す）。また、後半の <code class="bg-neutral-200 px-1 rounded">指引我靠近你</code>（私を導いてあなたに近づかせる）は、<code class="bg-neutral-200 px-1 rounded">指引</code>（方向を指し示して導く）を使った美しい兼語文の構造になっています。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
