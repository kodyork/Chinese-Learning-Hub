const day65Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="presentation" class="w-3.5 h-3.5"></i>
            <span>Day 65 Executive Mastery (Week 10 • Day 2)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 65: プレゼン・ピッチ・データ説明＆説得のロジック構築攻略 ＆ 重要表現（一目了然 / 归因于 / 换言之）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Data Storytelling, Pitch Logic &amp; Executive Presence:</strong>
              <span class="ml-1 text-neutral-300">
                経営層や投資家、多国籍チームを納得させるプレゼンで欠かせない「結論ファーストの切り出し・グラフと増減データ（同比／环比）の明快な説明・課題（痛点）と提供価値の提示・原因の特定・言い換えによる論理補強」まで、説得力のある中国語をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：プレゼン・データ解説＆ピッチ編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            冒頭の結論提示から、折れ線グラフのトレンド解説、業界のペインポイントの言語化、数値変動の要因分析、質疑応答へのスマートな誘導まで、本番でそのまま使える6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('为了节省大家的时间，我开门见山，先分享今天汇报的核心结论。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Conclusion-First Opening (开门见山)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">为了节省大家的时间，我开门见山，先分享今天汇报的核心结论。</p>
              <p class="text-xs text-rose-600 font-medium">Wèile jiéshěng dàjiā de shíjiān, wǒ kāimén-jiànshān, xiān fēnxiǎng jīntiān huìbào de héxīn jiélùn.</p>
              <p class="text-xs text-neutral-600">「皆様のお時間を節約するため、単刀直入に（开门见山）、まず本日のご報告の核心となる結論を共有いたします。」ドアを開けたらすぐ山が見える＝「前置きなしで核心に入る」の定番成語です。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('从这张折线图可以一目了然地看出，第三季度的转化率环比增长了百分之十五。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Chart Walkthrough &amp; QoQ Growth (环比)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">从这张折线图可以一目了然地看出，第三季度的转化率环比增长了百分之十五。</p>
              <p class="text-xs text-rose-600 font-medium">Cóng zhè zhāng zhéxiàntú kěyǐ yímù-liǎorán de kànchū, dì sān jìdù de zhuǎnhuàlǜ huánbǐ zēngzhǎng le bǎifēnzhī shíwǔ.</p>
              <p class="text-xs text-neutral-600">「この折れ線グラフから一目でわかる通り（一目了然）、第3四半期のコンバージョン率（转化率）は前期比（环比）で15%増加しました。」前年同期比は <code class="bg-neutral-100 px-1 rounded">同比 (tóngbǐ)</code> です。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('我们这款方案直击行业痛点，把原本需要三天的审核流程压缩到了半小时以内。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Pitching Pain Points &amp; Impact (痛点)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我们这款方案直击行业痛点，把原本需要三天的审核流程压缩到了半小时以内。</p>
              <p class="text-xs text-rose-600 font-medium">Wǒmen zhè kuǎn fāng'àn zhíjī hángyè tòngdiǎn, bǎ yuánběn xūyào sān tiān de shěnhé liúchéng yāsuō dào le bàn xiǎoshí yǐnèi.</p>
              <p class="text-xs text-neutral-600">「我々のこのソリューションは業界の課題（痛点）を的確に捉えており、従来3日間かかっていた審査フローを30分以内に短縮しました。」数値でBefore/Afterを示すピッチの王道表現です。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('这次营收大幅提升，主要归因于高客单价用户的复购率明显高于预期。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Causal Analysis &amp; Attribution (归因于)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">这次营收大幅提升，主要归因于高客单价用户的复购率明显高于预期。</p>
              <p class="text-xs text-rose-600 font-medium">Zhè cì yíngshōu dàfú tíshēng, zhǔyào guīyīnyú gāo kèdānjià yònghù de fùgòulǜ míngxiǎn gāoyú yùqī.</p>
              <p class="text-xs text-neutral-600">「今回の売上の大幅な向上は、主に客単価の高いユーザーのリピート率（复购率）が予想を明確に上回ったことに起因しています（归因于）。」</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('换言之，这项投入并非短期成本，而是为明年业务翻倍打下的长期壁垒。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Reframing &amp; Strategic Logic (换言之)</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">换言之，这项投入并非短期成本，而是为明年业务翻倍打下的长期壁垒。</p>
              <p class="text-xs text-rose-600 font-medium">Huànyánzhī, zhè xiàng tóurù bìngfēi duǎnqī chéngběn, érshì wèi míngnián yèwù fānbèi dǎxià de chángqī bìlěi.</p>
              <p class="text-xs text-neutral-600">「言い換えれば（换言之）、この投資は短期的なコストではなく、来年の事業倍増に向けて築く長期的な参入障壁（长期壁垒）なのです。」<code class="bg-neutral-100 px-1 rounded">并非……而是……</code> で論理がシャープに際立ちます。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('以上就是我的核心观点，接下来欢迎大家提问，我们可以就具体细节展开探讨。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Closing &amp; Opening Q&amp;A</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">以上就是我的核心观点，接下来欢迎大家提问，我们可以就具体细节展开探讨。</p>
              <p class="text-xs text-rose-600 font-medium">Yǐshàng jiùshì wǒ de héxīn guāndiǎn, jiēxiàlái huānyíng dàjiā tíwèn, wǒmen kěyǐ jiù jùtǐ xìjié zhǎnkāi tàntǎo.</p>
              <p class="text-xs text-neutral-600">「以上が私の核心となる見解です。ここからはご質問を歓迎いたしますので、具体的な細部について議論を深めていきましょう。」<code class="bg-neutral-100 px-1 rounded">就……展开探讨</code> は洗練された結びの構文です。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：データと論理を際立たせる重要表現（「一目了然 / 归因于 / 换言之」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 視覚的な明快さ「一目了然 (yímù-liǎorán)」と、データ比較の鉄板対語「同比 / 环比」</h4>
              <p class="text-neutral-600">
                ・<strong>一目了然（ひと目ではっきりわかる）：</strong>スライド・図表・比較表を提示する際の鉄板表現です（発音注意：「了」は <code class="bg-neutral-100 px-1 rounded">liǎo</code>）。<br>
                ・<strong>同比 (tóngbǐ) vs 环比 (huánbǐ)：</strong><br>
                &nbsp;&nbsp;- <code class="bg-neutral-100 px-1 rounded">同比</code> ＝ <strong>前年同期比</strong>（季節要因を除いて今年Q3と昨年Q3を比較する時）<br>
                &nbsp;&nbsp;- <code class="bg-neutral-100 px-1 rounded">环比</code> ＝ <strong>前期比・前月比</strong>（直前の期間、例えばQ3とQ2を比較する時）<br>
                例：<code class="bg-neutral-100 px-1 rounded">本月销售额同比上升百分之二十，环比持平。</code>（今月の売上は前年同期比20%増、前月比では横ばいです）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② 因果を特定する「归因于 (guīyīnyú)」と、論点を言い換える「换言之 (huànyánzhī)」</h4>
              <p class="text-neutral-600">
                ・<strong>归因于（〜に起因する・原因を〜に求める）：</strong>良い結果にも悪い結果にも中立・客観的に使える分析語です（プラス要因を強調したいときは <code class="bg-neutral-100 px-1 rounded">得益于 déyìyú</code>＝「〜のおかげで」も好適）。<br>
                ・<strong>换言之（言い換えれば・換言すれば）：</strong>口語の <code class="bg-neutral-100 px-1 rounded">也就是说</code> を一段格上げした接続表現。複雑なデータ説明の後に「要するにこういうことだ」と結論を凝縮するときに <code class="bg-neutral-100 px-1 rounded">并非……而是……</code>（〜ではなく、〜である）と組むと、抜群の説得力を生みます。
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：四半期レビュー＆投資家ピッチの質疑応答（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">

            <div onclick="speak('从这张图看，第三季度的用户留存率确实一目了然地提升了，但获客成本似乎也在上涨，这点怎么解释？')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">役員・審査側（「一目了然」で成果を認めつつ、コスト増を鋭く追及！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Cóng zhè zhāng tú kàn, dì sān jìdù de yònghù liúcúnlǜ quèshí yímù-liǎorán de tíshēng le, dàn huòkè chéngběn sìhū yě zài shàngzhǎng, zhè diǎn zěnme jiěshì?</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">从这张图看，第三季度的用户留存率确实一目了然地提升了，但获客成本似乎也在上涨，这点怎么解释？</p>
                <p class="text-xs text-neutral-500">このグラフを見る限り、第3四半期のユーザー継続率（留存率）は確かに一目でわかるほど改善していますが、顧客獲得コスト（获客成本）も上がっているようです。この点はどう説明されますか？</p>
              </div>
            </div>

            <div onclick="speak('好问题！留存率上升主要归因于我们优化了新用户引导流程。至于获客成本上涨，其实是因为我们主动加大了高价值渠道的投放。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「归因于」＋「至于」で2つの論点を冷静に切り分けて回答！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Hǎo wèntí! Liúcúnlǜ shàngshēng zhǔyào guīyīnyú wǒmen yōuhuà le xīn yònghù yǐndǎo liúchéng. Zhìyú huòkè chéngběn shàngzhǎng, qíshí shì yīnwèi wǒmen zhǔdòng jiādà le gāo jiàzhí qúdào de tóufàng.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">好问题！留存率上升主要归因于我们优化了新用户引导流程。至于获客成本上涨，其实是因为我们主动加大了高价值渠道的投放。</p>
                <p class="text-xs text-neutral-500">良いご質問です。継続率の上昇は主に新規ユーザーのオンボーディング（引导流程）を最適化したことに起因します。獲得コストの上昇については、実は高単価層が集まるチャネルへの出稿を意図的に強化したためです。</p>
              </div>
            </div>

            <div onclick="speak('也就是说，短期利润率会暂时承压，那投入产出比什么时候能扭转过来？')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">役員・審査側（ROIの回収時期をストレートに確認！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Yě jiùshì shuō, duǎnqī lìrùnlǜ huì zànshí chéngyā, nà tóurù chǎnchūbǐ shénme shíhou néng niǔzhuǎn guòlái?</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">也就是说，短期利润率会暂时承压，那投入产出比什么时候能扭转过来？</p>
                <p class="text-xs text-neutral-500">つまり、短期的には利益率が一時的に圧迫される（承压）わけですね。では費用対効果（投入产出比 / ROI）はいつ頃反転しますか？</p>
              </div>
            </div>

            <div onclick="speak('换言之，这并非无序烧钱，而是前置布局。按目前的数据模型测算，六个月内就能收回成本，我用下一页的表格为您详细拆解。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「换言之」＋「并非……而是……」＋次スライドへの美しい橋渡し！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Huànyánzhī, zhè bìngfēi wúxù shāoqián, érshì qiánzhì bùjú. Àn mùqián de shùjù móxíng cèsuàn, liù ge yuè nèi jiù néng shōuhuí chéngběn, wǒ yòng xià yí yè de biǎogé wèi nín xiángxì chāijiě.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">换言之，这并非无序烧钱，而是前置布局。按目前的数据模型测算，六个月内就能收回成本，我用下一页的表格为您详细拆解。</p>
                <p class="text-xs text-neutral-500">言い換えれば、これは無計画な資金消費（无序烧钱）ではなく先行投資です。現在のデータモデルの試算では6か月以内にコスト回収が可能で、次のページの表で詳しく内訳をご説明します。</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 65 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. データ分析語彙：前期比 vs 前年同期比</span>
            <p class="font-medium text-neutral-900">「第3四半期と第2四半期を比べた『前期比』」で15%成長したことを表すビジネス用語は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 环比 (huánbǐ) は直前の期間と比較する「前期比・前月比」、同比 (tóngbǐ) は前年の同じ時期と比べる「前年同期比」です。', '不正解！ 同比 (tóngbǐ) は昨年の同じ時期と比較する「前年同期比」を指します。前期比は 环比 です。', '第三季度的转化率环比增长了百分之十五')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 环比 (huánbǐ)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 环比 (huánbǐ) は直前の期間と比較する「前期比・前月比」、同比 (tóngbǐ) は前年の同じ時期と比べる「前年同期比」です。', '不正解！ 同比 (tóngbǐ) は昨年の同じ時期と比較する「前年同期比」を指します。前期比は 环比 です。', '第三季度的转化率环比增长了百分之十五')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 同比 (tóngbǐ)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：ひと目ではっきりわかる</span>
            <p class="font-medium text-neutral-900">「この折れ線グラフから一目でわかる通り（从这张折线图可以一目了[ ]地看出）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>从这张折线图可以一目了</span>
              <span onclick="revealAnswer(2, 'rán (然)', '从这张折线图可以一目了然地看出')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>地看出</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：業界の切実な課題・ペインポイント</span>
            <p class="font-medium text-neutral-900">「我々のこのソリューションは業界の課題を的確に捉えている（我们这款方案直击行业[ ]）」の空欄2文字（tòngdiǎn）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['痛点', '痛點'], '我们这款方案直击行业痛点')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：要因を〜に特定・帰着させる</span>
            <p class="font-medium text-neutral-900">「今回の売上の大幅向上は主にリピート率の高さに起因している（这次营收大幅提升，主要[ ]复购率明显高于预期）」の空欄に入る表現は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 归因于 (guīyīnyú) はデータ分析や報告で「原因は〜にある」と論理的に結びつける必須表現です。', '不正解！ 莫过于 (mòguòyú) は「〜に勝るものはない（最も〜だ）」を表す比較表現です。', '这次营收大幅提升，主要归因于复购率明显高于预期')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 归因于 (guīyīnyú)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 归因于 (guīyīnyú) はデータ分析や報告で「原因は〜にある」と論理的に結びつける必須表現です。', '不正解！ 莫过于 (mòguòyú) は「〜に勝るものはない（最も〜だ）」を表す比較表現です。', '这次营收大幅提升，主要归因于复购率明显高于预期')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 莫过于 (mòguòyú)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「言い換えれば、この投資は短期的なコストではなく、来年の事業倍増に向けて築く長期的な参入障壁なのです。」の中国語フレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '换言之，这项投入并非短期成本，而是为明年业务翻倍打下的长期壁垒。', '换言之，这项投入并非短期成本，而是为明年业务翻倍打下的长期壁垒。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 65 Special • Iconic Anthem of Confidence on Stage
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 张韶涵（Angela Zhang）『隐形的翅膀』に学ぶビジネス頻出語「隐形（目に見えない）」と量詞「双」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              大舞台のプレゼン前にも勇気をくれる国民的名曲から、戦略論でも頻出するキーワード「隐形」と美しい対句表現を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">隐形的翅膀 (Yǐnxíng de Chìbǎng / Invisible Wings)</h4>
                <p class="text-xs text-neutral-500">原唱：张韶涵 (Angela Zhang) ／ 词曲：王雅君</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『隐形的翅膀』と語り継がれる励ましの名曲】</strong><br>
              2006年にリリースされて以来、受験や大切な発表を前にした若者から大人まで、中華圏で広く愛され続けている応援歌。透明感のある力強い歌声で「目に見えない翼が自分を絶望の向こうへ運んでくれる」と歌い上げ、逆境の中でも自分の可能性を信じるメッセージが多くの人の心を支えてきました。（※歌詞全文はGoogle検索で「张韶涵 隐形的翅膀 歌词」と検索してご確認ください）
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
                  <span class="font-bold text-lg text-rose-950">我知道，我一直有双隐形的翅膀，带我飞，飞过绝望</span>
                  <button onclick="speak('我知道，我一直有双隐形的翅膀，带我飞，飞过绝望')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 font-medium">Wǒ zhīdào, wǒ yìzhí yǒu shuāng yǐnxíng de chìbǎng, dài wǒ fēi, fēiguò juéwàng</p>
                <p class="text-neutral-700 font-medium">知っているんだ、僕にはずっと目に見えない翼があって、僕を乗せて飛び、絶望を飛び越えさせてくれることを</p>
                <p class="text-[11px] text-neutral-400 pt-1">出典：张韶涵『隐形的翅膀』</p>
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
                  <span class="font-bold text-neutral-900">戦略・分析でも超頻出の「隐形（目に見えない・潜在的な）」と「一」省略の量詞「双」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  歌詞の <code class="bg-neutral-200 px-1 rounded">隐形 (yǐnxíng)</code> は「姿が見えない」という意味ですが、ビジネスのプレゼンやデータ解説では <code class="bg-neutral-200 px-1 rounded">隐形成本</code>（見えないコスト／隠れたコスト）や <code class="bg-neutral-200 px-1 rounded">隐形冠军</code>（特定分野の隠れたトップ企業）として頻出する知的語彙です。また、<code class="bg-neutral-200 px-1 rounded">有双……</code> は <code class="bg-neutral-200 px-1 rounded">有一双……</code> の「一」を口語・歌詞的に省略した軽やかなリズム表現で、翼・手・目・靴など対（ペア）になるものに量詞 <code class="bg-neutral-200 px-1 rounded">双</code> を使います。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
