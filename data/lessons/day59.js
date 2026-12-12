const day59Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="cpu" class="w-3.5 h-3.5"></i>
            <span>Day 59 Scene Mastery (Week 9 • Day 3)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 59: テクノロジー・AI活用・リモートワーク＆デジタル仕事術攻略 ＆ 重要表現（省得 / 干脆 / 简直）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">AI Tools, Remote Collaboration &amp; Digital Productivity:</strong>
              <span class="ml-1 text-neutral-300">
                現代のデジタル職場で欠かせない「AIツールによる要約・プロンプト指示・オンライン会議の画面共有や通信ラグ対応・クラウド共同編集・リモートワーク申請」まで、スマートな現代ビジネス中国語をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：AI活用・リモートワーク＆デジタル仕事術編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            AIを使った議事録要約から、プロンプトのコツ、オンライン会議での画面共有、クラウド共同編集、PCフリーズ時のバックアップ復旧まで、実践的な6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('我习惯先用AI工具把会议录音转成文字，再提炼出核心要点，效率翻了好几倍。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">AI Transcription &amp; Summarization</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我习惯先用AI工具把会议录音转成文字，再提炼出核心要点，效率翻了好几倍。</p>
              <p class="text-xs text-rose-600 font-medium">Wǒ xíguàn xiān yòng AI gōngjù bǎ huìyì lùyīn zhuǎn chéng wénzì, zài tíliàn chū héxīn yàodiǎn, xiàolǜ fān le hǎojǐ bèi.</p>
              <p class="text-xs text-neutral-600">「私はまずAIツールで会議の録音を文字起こし（转成文字）してから、核心のポイントを抽出する（提炼要点）習慣があり、効率が何倍にも跳ね上がりました。」</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('不好意思，刚才网络有点卡顿，我现在共享一下屏幕，大家能看清楚吗？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Online Meetings &amp; Screen Sharing</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">不好意思，刚才网络有点卡顿，我现在共享一下屏幕，大家能看清楚吗？</p>
              <p class="text-xs text-rose-600 font-medium">Bùhǎoyìsi, gāngcái wǎngluò yǒudiǎn kǎdùn, wǒ xiànzài gòngxiǎng yíxià píngmù, dàjiā néng kàn qīngchu ma?</p>
              <p class="text-xs text-neutral-600">「すみません、先ほどネットが少しカクついて（卡顿）いました。今から画面共有（共享屏幕）しますが、皆さんハッキリ見えますか？」リモート会議の定番フレーズです。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('我把表格传到云端共享文档里了，大家直接在线编辑就行，省得来回发文件版本搞混。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Cloud Collaboration &amp; Version Control</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我把表格传到云端共享文档里了，大家直接在线编辑就行，省得来回发文件版本搞混。</p>
              <p class="text-xs text-rose-600 font-medium">Wǒ bǎ biǎogé chuán dào yúnduān gòngxiǎng wéndàng lǐ le, dàjiā zhíjiē zàixiàn biānjí jiù xíng, shěngde láihuí fā wénjiàn bǎnběn gǎohùn.</p>
              <p class="text-xs text-neutral-600">「表をクラウド共有ドキュメント（云端共享文档）にアップしたので、皆さん直接オンライン編集すればOKです、ファイルを送り合ってバージョンが混乱するのを防げます（省得）。」</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('给AI写提示词的时候背景信息越具体越好，不过生成的内容还得人工核实一遍。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Prompt Engineering &amp; Fact-Checking</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">给AI写提示词的时候背景信息越具体越好，不过生成的内容还得人工核实一遍。</p>
              <p class="text-xs text-rose-600 font-medium">Gěi AI xiě tíshìcí de shíhou bèijǐng xìnxī yuè jùtǐ yuè hǎo, búguò shēngchéng de nèiróng hái děi réngōng héshí yíbiàn.</p>
              <p class="text-xs text-neutral-600">「AIにプロンプト（提示词）を書くときは背景情報が具体的であればあるほど良いですが、生成された内容はやはり人間の手で一度事実確認（人工核实）する必要があります。」</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('今天外头下大雨，我干脆申请了居家办公，省下来的通勤时间正好用来学习。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Work From Home &amp; Saving Commute Time</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">今天外头下大雨，我干脆申请了居家办公，省下来的通勤时间正好用来学习。</p>
              <p class="text-xs text-rose-600 font-medium">Jīntiān wàitou xià dàyǔ, wǒ gāncuì shēnqǐng le jūjiā bàngōng, shěng xiàlái de tōngqín shíjiān zhènghǎo yònglái xuéxí.</p>
              <p class="text-xs text-neutral-600">「今日は外が大雨なので、いっそのこと（干脆）在宅勤務（居家办公）を申請しました。浮いた通勤時間はちょうど勉強に充てられます。」</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('电脑突然死机了，好在云端开启了自动备份，要不然一上午的活儿简直白干了！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">System Crash &amp; Cloud Auto-Backup</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">电脑突然死机了，好在云端开启了自动备份，要不然一上午的活儿简直白干了！</p>
              <p class="text-xs text-rose-600 font-medium">Diànnǎo tūrán sǐjī le, hǎozài yúnduān kāiqǐ le zìdòng bèifèn, yàobùrán yí shàngwǔ de huór jiǎnzhí báigàn le!</p>
              <p class="text-xs text-neutral-600">「パソコンが突然フリーズ（死机）しましたが、幸いクラウドの自動バックアップ（自动备份）がオンになっていて、そうでなければ午前中いっぱいの作業がまったく無駄になるところでした！」</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：スマートな判断と強調を表す重要表現（「省得 / 干脆 / 简直」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 手間やトラブルを未然に防ぐ「省得 (shěngde / 〜しなくて済むように・〜する手間を省くため)」</h4>
              <p class="text-neutral-600">
                前に述べた行動をとることで、「後ろに続く面倒な事態・余計な手間を避けられる」ことを示す超便利接続詞です（書き言葉寄りの同義語は <code class="bg-neutral-100 px-1 rounded">免得</code>）。<br>
                ・<code class="bg-neutral-100 px-1 rounded">咱们提前把会议议程发给大家，省得开会时跑题。</code>（事前に会議のアジェンダをみんなに送っておこう、会議中に話が脱線するのを防げるから）<br>
                ・<code class="bg-neutral-100 px-1 rounded">重要资料最好多存一份备份，省得电脑出故障时手忙脚乱。</code>（重要な資料はもう1つバックアップを保存しておくのがベストだ、PCが故障した時に慌てなくて済むように）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 思い切った決断「干脆 (gāncuì)」と、誇張・感嘆の副詞「简直 (jiǎnzhí)」</h4>
              <p class="text-neutral-600">
                ・<strong>干脆（いっそのこと・思い切って）：</strong>あれこれ迷った末に、一番スッキリした選択肢をスパッと選ぶニュアンスです（同義語：<code class="bg-neutral-100 px-1 rounded">索性</code>）。<br>
                例：<code class="bg-neutral-100 px-1 rounded">既然文字沟通说不清楚，咱们干脆打个语音电话聊吧！</code>（文字のやり取りでは説明しきれないのだから、いっそのこと音声通話をかけて話そう！）<br>
                ・<strong>简直（まるで〜のようだ・まったく〜だ）：</strong>事実を少し誇張して「それほど極端だ・素晴らしい／ひどい」と感情を込めて強調する副詞です。<br>
                例：<code class="bg-neutral-100 px-1 rounded">有了这个自动化脚本，处理数据简直太轻松了！</code>（この自動化スクリプトがあれば、データ処理がまったくもって楽すぎる！）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：リモートワーク中のAI活用＆クラウド資料作成（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('你今天也是居家办公吗？我手头有一份五十页的英文行业报告，光看一遍就得花大半天。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">同僚A（「居家办公」＋長文レポートの悩みを相談！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Nǐ jīntiān yě shì jūjiā bàngōng ma? Wǒ shǒutóu yǒu yí fèn wǔshí yè de Yīngwén hángyè bàogào, guāng kàn yíbiàn jiù děi huā dàbàntiān.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">你今天也是居家办公吗？我手头有一份五十页的英文行业报告，光看一遍就得花大半天。</p>
                <p class="text-xs text-neutral-500">今日も在宅勤務？今手元に50ページの英語の業界レポートがあるんだけど、ざっと一通り読むだけで半日以上かかっちゃいそうで。</p>
              </div>
            </div>

            <div onclick="speak('对呀！你可以先让AI帮你总结出核心框架，再重点精读关键数据，这样简直省了一大半时间。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（AI要約＋「简直」でスマートな時短術を提案！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Duì ya! Nǐ kěyǐ xiān ràng AI bāng nǐ zǒngjié chū héxīn kuàngjià, zài zhòngdiǎn jīngdú guānjiàn shùjù, zhèyàng jiǎnzhí shěng le yídàbàn shíjiān.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">对呀！你可以先让AI帮你总结出核心框架，再重点精读关键数据，这样简直省了一大半时间。</p>
                <p class="text-xs text-neutral-500">そうだよ！まずAIに全体の骨組み（核心框架）を要約させてから、重要データを重点的に精読すればいいよ、そうすればまさに時間の半分以上が節約できるから。</p>
              </div>
            </div>

            <div onclick="speak('太实用了！我整理好之后直接传到团队的云端共享文档里，省得大家在群里传来传去把版本搞混。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">同僚A（「云端共享文档」＋「省得」で共有方法を確定！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Tài shíyòng le! Wǒ zhěnglǐ hǎo zhīhòu zhíjiē chuán dào tuánduì de yúnduān gòngxiǎng wéndàng lǐ, shěngde dàjiā zài qún lǐ chuán lái chuán qù bǎ bǎnběn gǎohùn.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">太实用了！我整理好之后直接传到团队的云端共享文档里，省得大家在群里传来传去把版本搞混。</p>
                <p class="text-xs text-neutral-500">すごく実用的だね！整理し終わったら直接チームのクラウド共有ドキュメントにアップするよ、みんながグループチャットで送り合ってバージョンがごちゃごちゃになるのを防げるし。</p>
              </div>
            </div>

            <div onclick="speak('没问题！下午三点咱们开个线上短会，到时候你直接共享屏幕过一遍就行，我干脆把项目负责人也拉进来一起听。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「共享屏幕」＋「干脆」で効率的なオンライン会議を設定！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Méi wèntí! Xiàwǔ sāndiǎn zánmen kāi ge xiànshàng duǎnhuì, dào shíhou nǐ zhíjiē gòngxiǎng píngmù guò yíbiàn jiù xíng, wǒ gāncuì bǎ xiàngmù fùzérén yě lā jìnlái yìqǐ tīng.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">没问题！下午三点咱们开个线上短会，到时候你直接共享屏幕过一遍就行，我干脆把项目负责人也拉进来一起听。</p>
                <p class="text-xs text-neutral-500">オッケー！午後3時にオンラインで短いミーティングをしよう、その時君が直接画面共有して一通り説明すれば大丈夫、いっそのことプロジェクト責任者も招待して一緒に聞いてもらおう。</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 59 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. デジタル語彙：オンライン会議の画面共有</span>
            <p class="font-medium text-neutral-900">「今から画面共有しますが、皆さんハッキリ見えますか？（我现在[ ]一下屏幕，大家能看清楚吗？）」の空欄に入る動詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 共享屏幕 (gòngxiǎng píngmù) はオンライン会議で「画面共有する」を表す定番フレーズです。', '不正解！ 自动备份 (zìdòng bèifèn) は「自動バックアップ」という意味です。', '我现在共享一下屏幕，大家能看清楚吗')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 共享 (gòngxiǎng)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 共享屏幕 (gòngxiǎng píngmù) はオンライン会議で「画面共有する」を表す定番フレーズです。', '不正解！ 自动备份 (zìdòng bèifèn) は「自動バックアップ」という意味です。', '我现在共享一下屏幕，大家能看清楚吗')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 备份 (bèifèn)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：余計な手間や混乱を防ぐ</span>
            <p class="font-medium text-neutral-900">「皆さん直接オンライン編集すればOKです、ファイルを送り合ってバージョンが混乱するのを防げます（大家直接在线编辑就行，[ ]得来回发文件版本搞混）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>大家直接在线编辑就行，</span>
              <span onclick="revealAnswer(2, 'shěng (省)', '省得来回发文件版本搞混')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>得来回发文件版本搞混</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：通信や映像がカクつく・遅延する</span>
            <p class="font-medium text-neutral-900">「すみません、先ほどネットが少しカクついていました（不好意思，刚才网络有点[ ]）」の空欄2文字（kǎdùn）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['卡顿', '卡頓'], '刚才网络有点卡顿')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：いっそのこと・思い切って</span>
            <p class="font-medium text-neutral-900">「今日は外が大雨なので、いっそのこと在宅勤務を申請しました（今天外头下大雨，我[ ]申请了居家办公）」の空欄に入る副詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 干脆 (gāncuì) は「いっそのこと・思い切って」と潔く決断するときに使う超頻出副詞です。', '不正解！ 难免 は「〜は避けられない・どうしても〜しがちだ」という意味の表現です。', '我干脆申请了居家办公')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 干脆 (gāncuì)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 干脆 (gāncuì) は「いっそのこと・思い切って」と潔く決断するときに使う超頻出副詞です。', '不正解！ 难免 は「〜は避けられない・どうしても〜しがちだ」という意味の表現です。', '我干脆申请了居家办公')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 难免 (nánmiǎn)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「AIにプロンプトを書くときは背景情報が具体的であればあるほど良いですが、生成された内容はやはり人間の手で一度確認する必要があります。」の後半フレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '不过生成的内容还得人工核实一遍。', '不过生成的内容还得人工核实一遍。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 59 Special • Cosmic Sci-Fi Mandopop Masterpiece
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 邓紫棋（G.E.M.）『光年之外』に学ぶ「也许（おそらく〜だろう）」と方位構造「在……之外」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              YouTube再生数億回超えを誇るSF映画テーマソングの金字塔から、時間や空間のスケールを大きく広げる表現を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">光年之外 (Guāngnián Zhīwài / Light Years Away)</h4>
                <p class="text-xs text-neutral-500">原唱：邓紫棋 (G.E.M.)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『光年之外』と宇宙を越えるスケール感】</strong><br>
              シンガーソングライター邓紫棋（G.E.M.）がSF映画『パッセンジャー』の中国版主題歌として自ら作詞・作曲を手がけた代表曲。広大な宇宙とテクノロジーの世界を舞台に、未知の未来と距離を越えて相手を想い続ける壮大なメロディと歌詞は、中国語圏のカラオケや音楽番組でも不動の定番となっています。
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
                  <span class="font-bold text-lg text-rose-950">也许未来遥远在光年之外，我愿守候未知里为你等待</span>
                  <button onclick="speak('也许未来遥远在光年之外，我愿守候未知里为你等待')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 font-medium">Yěxǔ wèilái yáoyuǎn zài guāngnián zhīwài, wǒ yuàn shǒuhòu wèizhī lǐ wèi nǐ děngdài</p>
                <p class="text-neutral-700 font-medium">たとえ未来が何光年も彼方の遠くにあったとしても、私は未知の世界の中であなたのために待ち続けることを願う</p>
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
                  <span class="font-bold text-neutral-900">推量・譲歩の副詞「也许（おそらく〜だろう・たとえ〜でも）」と「在……之外」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  文頭の <code class="bg-neutral-200 px-1 rounded">也许 (yěxǔ)</code> は「もしかすると〜かもしれない」という柔らかい推量を表すほか、後ろに逆接や決意を続けることで「たとえ未来が遠く離れていても」という譲歩の響きも生み出します。また、<code class="bg-neutral-200 px-1 rounded">在＋範囲・基準＋之外</code> は「〜の外に・〜を越えて」を表す洗練された表現で、日常でも <code class="bg-neutral-200 px-1 rounded">在预算之外</code>（予算外だ）や <code class="bg-neutral-200 px-1 rounded">在意料之外</code>（予想外だ）のように幅広く応用できます。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
