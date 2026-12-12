const day61Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-rose-950/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-rose-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-rose-950/50 px-3 py-1 rounded-full border border-rose-900/50">
            <i data-lucide="home" class="w-3.5 h-3.5"></i>
            <span>Day 61 Scene Mastery (Week 9 • Day 5)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 61: 不動産・引越し・契約更新＆住まいトラブル解決攻略 ＆ 重要表現（折腾 / 凑合 / 免得）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="globe" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-rose-300 font-semibold">Renting, Moving House &amp; Resolving Tenant Issues:</strong>
              <span class="ml-1 text-neutral-300">
                海外生活や駐在・留学で避けて通れない「内見・日当たりや間取りの確認・敷金トラブル防止の入居前チェック・引越し業者の手配・水漏れやエアコン故障の修理依頼・契約更新時の家賃交渉」まで、実践的な住まい中国語をマスターします。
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
              <h3 class="text-xl font-bold text-neutral-900">1. シーン別・実践フレーズ集：内見・引越し・修理＆契約更新編</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">Tap to Listen</span>
          </div>

          <p class="text-xs sm:text-sm text-neutral-600">
            物件の内見ポイントから、敷金トラブルを防ぐ動画撮影、引越しトラックの予約、大家さんへの修理連絡、更新時の家賃交渉まで、そのまま使える6フレーズです！
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('这套房子南北通透，采光特别好，而且离地铁站步行只要五分钟。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Apartment Viewing &amp; Natural Light</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">这套房子南北通透，采光特别好，而且离地铁站步行只要五分钟。</p>
              <p class="text-xs text-rose-600 font-medium">Zhè tào fángzi nánběi tōngtou, cǎiguāng tèbié hǎo, érqiě lí dìtiězhàn bùxíng zhǐyào wǔ fēnzhōng.</p>
              <p class="text-xs text-neutral-600">「この部屋は南北に風が通り抜け（南北通透）、日当たり（采光）がとても良く、しかも地下鉄の駅まで徒歩たった5分です。」物件探しで最重視される定番表現です。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('签合同前咱们先拍个视频留证，确认一下家电都完好无损，免得退租扣押金时扯皮。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Move-In Inspection &amp; Deposit Protection</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">签合同前咱们先拍个视频留证，确认一下家电都完好无损，免得退租扣押金时扯皮。</p>
              <p class="text-xs text-rose-600 font-medium">Qiān hétong qián zánmen xiān pāi ge shìpín liúzhèng, quèrèn yíxià jiādiàn dōu wánhǎo wúsǔn, miǎnde tuìzū kòu yājīn shí chěpí.</p>
              <p class="text-xs text-neutral-600">「契約書にサインする前にまず動画を撮って証拠を残し（拍视频留证）、家電がすべて無傷であることを確認しておきましょう、退去時の敷金（押金）差し引きで揉める（扯皮）のを防ぐためです。」</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('东西实在太多了，我干脆在平台上预约了厢式货车和搬家师傅，省得自己来回折腾。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Booking Movers &amp; Cargo Van</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">东西实在太多了，我干脆在平台上预约了厢式货车和搬家师傅，省得自己来回折腾。</p>
              <p class="text-xs text-rose-600 font-medium">Dōngxi shízài tài duō le, wǒ gāncuì zài píngtái shàng yùyuē le xiāngshì huòchē hé bānjiā shīfu, shěngde zìjǐ láihuí zhēteng.</p>
              <p class="text-xs text-neutral-600">「荷物が本当に多すぎるので、思い切ってアプリで箱型トラック（厢式货车）と引越しスタッフ（搬家师傅）を予約しました、自分で行ったり来たりして苦労する（折腾）手間を省けます。」</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('房东您好，卫生间的水管好像有点漏水，空调也不太制冷了，麻烦您抽空找师傅上门修一下。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Reporting Leaks &amp; Appliance Repairs</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">房东您好，卫生间的水管好像有点漏水，空调也不太制冷了，麻烦您抽空找师傅上门修一下。</p>
              <p class="text-xs text-rose-600 font-medium">Fángdōng nínhǎo, wèishēngjiān de shuǐguǎn hǎoxiàng yǒudiǎn lòushuǐ, kōngtiáo yě bú tài zhìlěng le, máfan nín chōukòng zhǎo shīfu shàngmén xiū yíxià.</p>
              <p class="text-xs text-neutral-600">「大家さんこんにちは、トイレの水道管が少し水漏れ（漏水）しているようで、エアコンもあまり冷えなくなりました（不制冷）、お手数ですがお時間のある時に修理業者（师傅）を自宅まで手配していただけますか。」</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('楼上最近天天早上七点就开始装修，吵得人根本没法休息，这日子实在没法凑合了。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Renovation Noise &amp; Living Quality</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">楼上最近天天早上七点就开始装修，吵得人根本没法休息，这日子实在没法凑合了。</p>
              <p class="text-xs text-rose-600 font-medium">Lóushàng zuìjìn tiāntiān zǎoshang qīdiǎn jiù kāishǐ zhuāngxiū, chǎo de rén gēnběn méifǎ xiūxi, zhè rìzi shízài méifǎ còuhe le.</p>
              <p class="text-xs text-neutral-600">「上の階が最近毎日朝7時から内装工事（装修）を始めて、うるさくて全然休めず、この生活はさすがに我慢してやり過ごす（凑合）わけにはいきません。」</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('我在这儿住了整整两年，平时非常爱惜房子，如果这次续租能保持原价不涨房租的话我就继续签。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-rose-300 hover:bg-rose-50/20 transition cursor-pointer space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Lease Renewal &amp; Rent Negotiation</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900 pt-1">我在这儿住了整整两年，平时非常爱惜房子，如果这次续租能保持原价不涨房租的话我就继续签。</p>
              <p class="text-xs text-rose-600 font-medium">Wǒ zài zhèr zhù le zhěngzhěng liǎng nián, píngshí fēicháng àixī fángzi, rúguǒ zhè cì xùzū néng bǎochí yuánjià bù zhǎng fángzū de huà wǒ jiù jìxù qiān.</p>
              <p class="text-xs text-neutral-600">「ここに丸2年住んでいて、普段から部屋をとても大切に使っています（爱惜房子）。もし今回の契約更新（续租）で家賃を値上げせず（不涨房租）元の価格を維持していただけるなら引き続き契約します。」</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Detailed Grammar Explanations -->
        <section class="space-y-6">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 深掘り解説：生活のリアルな感情を伝える重要表現（「折腾 / 凑合 / 免得」）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 text-sm leading-relaxed text-neutral-800">
            <div class="space-y-2 border-l-2 border-rose-500 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">① 何度も手間をかけて疲れさせる「折腾 (zhēteng)」</h4>
              <p class="text-neutral-600">
                ①寝返りを打つ、②（何度もやり直したり動き回ったりして）苦労する・手間をかける、③人を振り回して疲れさせる、という非常に使用頻度の高い動詞です。<br>
                ・<code class="bg-neutral-100 px-1 rounded">搬一次家真的太折腾人了，光打包收拾就花了一个周末。</code>（一度引越しをするのは本当に人を疲れさせる、荷造りと片付けだけで週末丸々かかった）<br>
                ・<code class="bg-neutral-100 px-1 rounded">这台老式热水器隔三差五出毛病，快把我们折腾坏了。</code>（この旧式の給湯器は数日おきに故障して、私たちをヘトヘトにさせている）
              </p>
            </div>

            <div class="space-y-2 border-l-2 border-neutral-900 pl-4">
              <h4 class="font-bold text-neutral-900 text-base">② なんとか間に合わせる「凑合 (còuhe)」と、トラブル回避の「免得 (miǎnde)」</h4>
              <p class="text-neutral-600">
                ・<strong>凑合（十分ではないが我慢して使う・まあまあだ）：</strong>「完璧ではないけれど、とりあえずそれで間に合わせる」という場面で使います（動詞の後ろに <code class="bg-neutral-100 px-1 rounded">着</code> を伴う形が定番）。<br>
                例：<code class="bg-neutral-100 px-1 rounded">新买的书桌下周才送到，这几天先拿小茶几凑合着用吧。</code>（新しく買ったデスクは来週届くので、ここ数日はまず小さなローテーブルで間に合わせて使おう）<br>
                ・<strong>免得（〜しないように・〜するのを防ぐため）：</strong>望ましくない事態を未然に防ぐ目的を導く接続詞です（契約や注意喚起の場面で頻出）。<br>
                例：<code class="bg-neutral-100 px-1 rounded">退房时记得把水电煤气表拍张照，免得日后账单算不清楚。</code>（退去時には水道・電気・ガスのメーターを写真に撮っておくのを忘れずに、後日請求の計算が曖昧になるのを防ぐためだ）
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Dialogues -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-rose-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践会話：新居の内見チェック＆スマート引越し計画（クリックで発音再生）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            
            <div onclick="speak('这套两居室南北通透，采光特别好，而且离地铁站步行只要五分钟，你觉得怎么样？')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">友人（「南北通透」＋「采光」で内見物件の良さをアピール！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Zhè tào liǎngjūshì nánběi tōngtou, cǎiguāng tèbié hǎo, érqiě lí dìtiězhàn bùxíng zhǐyào wǔ fēnzhōng, nǐ juéde zěnmeyàng?</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">这套两居室南北通透，采光特别好，而且离地铁站步行只要五分钟，你觉得怎么样？</p>
                <p class="text-xs text-neutral-500">この2LDKは南北に風が通り抜けて日当たりがとても良く、しかも地下鉄の駅まで徒歩たった5分だよ、どう思う？</p>
              </div>
            </div>

            <div onclick="speak('地段和户型确实没得说！不过签合同前咱们得仔细检查一下家电和管道，拍个视频留证，免得以后退租扣押金时扯皮。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「拍视频留证」＋「免得」で契約前のリスク管理！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Dìduàn hé hùxíng quèshí méi de shuō! Búguò qiān hétong qián zánmen děi zǐxì jiǎnchá yíxià jiādiàn hé guǎndào, pāi ge shìpín liúzhèng, miǎnde yǐhòu tuìzū kòu yājīn shí chěpí.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">地段和户型确实没得说！不过签合同前咱们得仔细检查一下家电和管道，拍个视频留证，免得以后退租扣押金时扯皮。</p>
                <p class="text-xs text-neutral-500">立地と間取り（户型）は確かに文句なしだね！ただ契約前に家電と配管を念入りにチェックして動画を撮って証拠を残しておかないと、あとで退去時に敷金を引かれるとき揉めるのを防がないと。</p>
              </div>
            </div>

            <div onclick="speak('说得太对了！上次我搬家就是没提前确认热水器，结果入住后修了两次，简直把我折腾坏了。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-neutral-400">友人（「折腾坏了」で前回の引越し失敗談を共有！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Shuō de tài duì le! Shàng cì wǒ bānjiā jiùshì méi tíqián quèrèn rèshuǐqì, jiéguǒ rùzhù hòu xiū le liǎng cì, jiǎnzhí bǎ wǒ zhēteng huài le.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">说得太对了！上次我搬家就是没提前确认热水器，结果入住后修了两次，简直把我折腾坏了。</p>
                <p class="text-xs text-neutral-500">本当にその通り！前回僕が引っ越したときは事前に給湯器を確認しなかったせいで、入居後に2回も修理することになって、まったくヘトヘトにさせられたよ。</p>
              </div>
            </div>

            <div onclick="speak('这次咱们吸取教训，绝不凑合！等确认没问题签约后，我干脆直接预约搬家师傅，周末一天就能全部搞定。')" class="p-5 hover:bg-rose-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-rose-100 text-rose-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div>
                <span class="text-xs font-bold text-rose-600">あなた（「绝不凑合」＋「搬家师傅」でスマートに段取り確定！）</span>
                <span class="font-bold text-lg text-neutral-900 block">Zhè cì zánmen xīqǔ jiàoxun, jué bù còuhe! Děng quèrèn méi wèntí qiānyuē hòu, wǒ gāncuì zhíjiē yùyuē bānjiā shīfu, zhōumò yì tiān jiù néng quánbù gǎodìng.</span>
                <p class="text-xl font-semibold text-rose-700 my-0.5">这次咱们吸取教训，绝不凑合！等确认没问题签约后，我干脆直接预约搬家师傅，周末一天就能全部搞定。</p>
                <p class="text-xs text-neutral-500">今回は教訓を活かして、絶対に妥協（凑合）しないよ！問題がないと確認して契約したら、思い切ってそのまま引越しスタッフを予約して、週末1日で全部片付けちゃおう。</p>
              </div>
            </div>

          </div>
        </section>

        <!-- Section 4: Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-rose-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Day 61 実践クイズ（全5問）</h3>
            </div>
            <span class="text-xs text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">5 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. 不動産語彙：南北に風が通り抜ける良い間取り</span>
            <p class="font-medium text-neutral-900">「この部屋は南北に風が通り抜け、日当たりがとても良いです（这套房子[ ]，采光特别好）」の空欄に入る不動産用語は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 南北通透 (nánběi tōngtou) は南北両側に窓やバルコニーがあり風通し・日当たりが抜群な理想の間取りを指す定番表現です。', '不正解！ 年久失修 (niánjiǔ shīxiū) は「長年放置されて老朽化している」という意味です。', '这套房子南北通透，采光特别好')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 南北通透 (nánběi tōngtou)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 南北通透 (nánběi tōngtou) は南北両側に窓やバルコニーがあり風通し・日当たりが抜群な理想の間取りを指す定番表現です。', '不正解！ 年久失修 (niánjiǔ shīxiū) は「長年放置されて老朽化している」という意味です。', '这套房子南北通透，采光特别好')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 年久失修 (niánjiǔ shīxiū)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め問題：〜しないように・トラブルを防ぐため</span>
            <p class="font-medium text-neutral-900">「契約前に動画を撮って証拠を残しましょう、退去時の敷金差し引きで揉めるのを防ぐためです（签合同前先拍个视频留证，免[ ]退租扣押金时扯皮）」の空欄に入る一文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>签合同前先拍个视频留证，免</span>
              <span onclick="revealAnswer(2, 'de (得)', '免得退租扣押金时扯皮')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
              <span>退租扣押金时扯皮</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピングテスト：我慢してやり過ごす・間に合わせる</span>
            <p class="font-medium text-neutral-900">「上の階が毎日うるさくて、この生活はさすがに我慢してやり過ごすわけにはいきません（这日子实在没法[ ]了）」の空欄2文字（còuhe）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-600 w-44 bg-white">
              <button onclick="checkInput(3, ['凑合', '湊合'], '这日子实在没法凑合了')" class="bg-neutral-900 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. 選択問題：何度も手間をかけて疲れさせる</span>
            <p class="font-medium text-neutral-900">「一度引越しをするのは本当に人を疲れさせる、荷造りだけで週末丸々かかった（搬一次家真的太[ ]人了，光打包就花了一个周末）」の空欄に入る動詞は？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 0, '正解！ 折腾 (zhēteng) は「何度も手間をかけて苦労させる・ヘトヘトにさせる」という引越しや修理の場面にぴったりの動詞です。', '不正解！ 珍惜 (zhēnxī) は「大切にする・慈しむ」という意味の動詞です。', '搬一次家真的太折腾人了')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">A. 折腾 (zhēteng)</button>
              <button onclick="checkQuiz(4, 1, 0, '正解！ 折腾 (zhēteng) は「何度も手間をかけて苦労させる・ヘトヘトにさせる」という引越しや修理の場面にぴったりの動詞です。', '不正解！ 珍惜 (zhēnxī) は「大切にする・慈しむ」という意味の動詞です。', '搬一次家真的太折腾人了')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm">B. 珍惜 (zhēnxī)</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. 総合フレーズ</span>
            <p class="font-medium text-neutral-900">「もし今回の契約更新で家賃を値上げせず元の価格を維持していただけるなら引き続き契約します。」の中国語フレーズは？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span onclick="revealAnswer(5, '如果这次续租能保持原价不涨房租的话我就继续签。', '如果这次续租能保持原价不涨房租的话我就继续签。')" id="q5-slot" class="cursor-pointer border-b-2 border-dashed border-rose-500 px-3 py-0.5 text-rose-600 font-bold hover:bg-rose-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>
        </section>

        <!-- 🎵 Section 5: C-POP Special -->
        <section class="space-y-6 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 61 Special • Beloved Acoustic Folk Ballad
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 房东的猫（The Landlord's Cat）『云烟成雨』に学ぶ願望表現「多想（どれほど〜したいか）」と可能補語「来不及」
            </h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1">
              「大家さんの猫」というユニット名でも親しまれる人気フォークデュオの名曲から、過ぎゆく日々への愛おしさを伝える表現を味わおう！
            </p>
          </div>

          <!-- 曲紹介カード -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
                <i data-lucide="music" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">云烟成雨 (Yúnyān Chéng Yǔ / Clouds and Mist Turn to Rain)</h4>
                <p class="text-xs text-neutral-500">原唱：房东的猫 (The Landlord's Cat)</p>
              </div>
            </div>
            <p class="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-100">
              <strong>【楽曲コラム：『云烟成雨』と「大家さんの猫」の由来】</strong><br>
              武漢の大学に通う女性2人組が結成し、よく大家さんの家の屋上で日向ぼっこをしていた野良猫にちなんで名付けられたフォークデュオ「房东的猫」の代表曲。立ち込める雲や霞がやがて雨になって降り注ぐように、別れや時間の流れの中で相手との再会や平穏を静かに願う物語を描いており、卒業シーズンや引越し・旅立ちの季節の定番曲として愛されています。（※歌詞全文はGoogle検索で「房东的猫 云烟成雨 歌词」と検索してご確認ください）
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
                  <span class="font-bold text-lg text-rose-950">我多想再见你，哪怕匆匆一眼就别离</span>
                  <button onclick="speak('我多想再见你，哪怕匆匆一眼就别离')" class="text-rose-600 hover:text-rose-700 p-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-rose-600 font-medium">Wǒ duō xiǎng zài jiàn nǐ, nǎpà cōngcōng yì yǎn jiù biélí</p>
                <p class="text-neutral-700 font-medium">どれほどもう一度あなたに会いたいことか、たとえ慌ただしくひと目会ってすぐに別れるのだとしても</p>
                <p class="text-[11px] text-neutral-400 pt-1">出典：房东的猫『云烟成雨』</p>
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
                  <span class="font-bold text-neutral-900">強い願望「多想（どれほど〜したいか）」と譲歩「哪怕……就……（たとえ〜だとしても）」</span>
                </div>
                <p class="text-neutral-700 leading-relaxed">
                  文頭の <code class="bg-neutral-200 px-1 rounded">多想 (duō xiǎng)</code> は「どれほど〜したいことか（＝多么想）」と切実な願望を強調する表現で、日常会話でも <code class="bg-neutral-200 px-1 rounded">我多想早点搬进新家呀！</code>（どれほど早く新居に引っ越したいことか！）のように使えます。また、後半の <code class="bg-neutral-200 px-1 rounded">哪怕 (nǎpà)</code> は極端な仮定を受け入れる譲歩の接続詞で、「たとえ〜であっても構わない」という強い気持ちを表します。
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    `;
  }
};
