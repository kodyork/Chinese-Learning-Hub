const yue01Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-teal-950/35 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-teal-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-teal-950/50 px-3 py-1 rounded-full border border-teal-900/50">
            <i data-lucide="compass" class="w-3.5 h-3.5"></i>
            <span>Cantonese Day 01 (Week 1 • Day 1)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 01: あいさつ・お礼・自己紹介（唔該 vs 多謝 / 係 / 喺 / 咗）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="arrow-left-right" class="w-4 h-4 text-teal-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-teal-300 font-semibold">Mandarin → Cantonese Fast-Track:</strong>
              <span class="ml-1 text-neutral-300">
                普通話を知っている人にとって最大の近道は「差分だけ狙って覚えること」です。初日は <strong class="text-white">唔該 / 多謝</strong> の使い分けと、最頻出4文字 <strong class="text-white">係・唔・喺・咗</strong> を普通話との対応で一気に攻略します。
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Main Content -->
      <main class="max-w-4xl mx-auto px-4 py-10 space-y-12">

        <!-- Speed & Mandarin Hint Controller -->
        <div class="bg-white border border-neutral-200/80 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
          <div class="flex items-center space-x-2 text-neutral-800">
            <i data-lucide="volume-2" class="w-5 h-5 shrink-0 text-teal-600"></i>
            <span class="text-sm font-semibold">速度 ＆ 普通話ヒント:</span>
          </div>
          <div class="flex flex-wrap items-center justify-center gap-2">
            <button onclick="setSpeed(0.75)" id="speed-075" class="px-3.5 py-1.5 text-xs rounded-lg border border-neutral-900 bg-neutral-900 text-white font-medium transition cursor-pointer">0.75x (Slow)</button>
            <button onclick="setSpeed(1.0)" id="speed-100" class="px-3.5 py-1.5 text-xs rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-900 font-medium transition cursor-pointer">1.0x (Normal)</button>
            <button onclick="toggleMandarinHint()" id="btn-cmn-toggle" class="px-3 py-1.5 text-xs rounded-lg border border-teal-600 bg-teal-600 text-white font-semibold transition cursor-pointer inline-flex items-center space-x-1.5">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i>
              <span>普通話ヒント：ON</span>
            </button>
          </div>
        </div>

        <!-- Section 1: Core Phrases with Mandarin Diff -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="zap" class="w-5 h-5 text-teal-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">1. コアフレーズ6選（普通話と並べて覚える）</h3>
            </div>
            <span class="text-xs text-teal-700 font-semibold bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">Tap to Listen</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1 -->
            <div onclick="speak('早晨！你食咗飯未呀？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">おはよう＋定番あいさつ</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">早晨！你食咗飯未呀？</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Zou2 san4! Nei5 sik6 zo2 faan6 mei6 aa3?</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>早上好！你吃饭了吗？
              </p>
              <p class="text-xs text-neutral-600">「吃→<strong>食</strong>」「了→<strong>咗</strong>」「了吗→<strong>未呀？</strong>（まだ？）」の超基本セット！</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('唔該晒！麻煩你啦。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">ありがとう（サービス・依頼）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">唔該晒！麻煩你啦。</p>
              <p class="text-xs text-teal-700 font-mono font-medium">M4 goi1 saai3! Maa4 faan4 nei5 laa1.</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>非常感谢（服务/帮忙）！麻烦你了。
              </p>
              <p class="text-xs text-neutral-600">店員を呼ぶ・道を開けてもらう・ちょっとした手伝いは全部<strong>唔該</strong>。「晒 saai3」で強調。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('多謝晒你嘅禮物！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">ありがとう（贈り物・大きな親切）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">多謝晒你嘅禮物！</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Do1 ze6 saai3 nei5 ge3 lai5 mat6!</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>非常谢谢你的礼物！
              </p>
              <p class="text-xs text-neutral-600">プレゼント・ごちそう・褒め言葉には<strong>多謝</strong>。「的→<strong>嘅 ge3</strong>」と置換。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('我係日本人，而家喺東京返工。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">自己紹介（係 / 喺 / 返工）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">我係日本人，而家喺東京返工。</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Ngo5 hai6 jat6 bun2 jan4, ji4 gaa1 hai2 dung1 ging1 faan1 gung1.</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>我是日本人，现在在东京上班。
              </p>
              <p class="text-xs text-neutral-600">「是→<strong>係 hai6</strong>（6声）」「在→<strong>喺 hai2</strong>（2声）」。声調が違う超重要ペア！</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('對唔住，我唔識講廣東話。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">謝罪＋言語スキル（識講）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">對唔住，我唔識講廣東話。</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Deoi3 m4 zyu6, ngo5 m4 sik1 gong2 gwong2 dung1 waa2.</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>对不起，我不会说广东话。
              </p>
              <p class="text-xs text-neutral-600">普通話の「会（スキル）」は広東語で<strong>識 sik1</strong>。語尾 -k を短く止めます。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('呢個幾多錢呀？平啲得唔得？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">買い物＆「〜啲 / 得唔得」</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">呢個幾多錢呀？平啲得唔得？</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Ni1 go3 gei2 do1 cin2 aa3? Peng4 di1 dak1 m4 dak1?</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>这个多少钱？便宜一点行不行？
              </p>
              <p class="text-xs text-neutral-600">「便宜→<strong>平 peng4</strong>」「一点→<strong>啲 di1</strong>」「行不行→<strong>得唔得</strong>」。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Grammar Bridge -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="book-open" class="w-5 h-5 text-teal-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 普通話話者が一発で腑に落ちる文法・発音ポイント</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4 text-sm leading-relaxed text-neutral-800">
            <div class="border-l-2 border-teal-600 pl-4 space-y-1">
              <h4 class="font-bold text-neutral-900">① 「唔該」と「多謝」の2分法（普通話では両方「谢谢」！）</h4>
              <p class="text-neutral-600 text-xs sm:text-sm">
                基準はとてもシンプル。<strong>労力・手続き・声かけ＝唔該（m4 goi1）</strong>、<strong>物・お金・ごちそう・好意＝多謝（do1 ze6）</strong>。なお謝罪の「对不起」は<strong>對唔住（deoi3 m4 zyu6）</strong>、軽い「すみません」は<strong>唔好意思（m4 hou2 ji3 si1）</strong>です。
              </p>
            </div>
            <div class="border-l-2 border-neutral-900 pl-4 space-y-1">
              <h4 class="font-bold text-neutral-900">② 「係（hai6）」と「喺（hai2）」は声調が命</h4>
              <p class="text-neutral-600 text-xs sm:text-sm">
                子音も母音も同じ <code class="bg-neutral-100 px-1 rounded">hai</code> ですが、<strong>低平（6声）＝係（是）</strong>、<strong>高上昇（2声）＝喺（在）</strong>と完全に別語です。まず自分の声で「低く平らに hai6」「キュッと上げて hai2」を言い分けると一気に通じます。
              </p>
            </div>
          </div>
        </section>

        <!-- Section 3: Mini Dialogue -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-teal-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践ミニ会話：香港の茶餐廳（チャーチャンテン）で初対面</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            <div onclick="speak('你好！你係唔係香港人呀？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">地元の友人</span>
                <p class="text-xl font-semibold text-teal-800">你好！你係唔係香港人呀？</p>
                <p class="text-xs font-mono text-neutral-600">Nei5 hou2! Nei5 hai6 m4 hai6 hoeng1 gong2 jan4 aa3?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：你好！你是不是香港人啊？</p>
              </div>
            </div>

            <div onclick="speak('唔係呀，我係日本人，而家喺東京住。')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた</span>
                <p class="text-xl font-semibold text-teal-800">唔係呀，我係日本人，而家喺東京住。</p>
                <p class="text-xs font-mono text-neutral-600">M4 hai6 aa3, ngo5 hai6 jat6 bun2 jan4, ji4 gaa1 hai2 dung1 ging1 zyu6.</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：不是啊，我是日本人，现在住在东京。</p>
              </div>
            </div>

            <div onclick="speak('你廣東話講得幾好喎！你識唔識講普通話？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">地元の友人</span>
                <p class="text-xl font-semibold text-teal-800">你廣東話講得幾好喎！你識唔識講普通話？</p>
                <p class="text-xs font-mono text-neutral-600">Nei5 gwong2 dung1 waa2 gong2 dak1 gei2 hou2 wo3! Nei5 sik1 m4 sik1 gong2 pou2 tung1 waa2?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：你广东话说得挺好呢！你会不会说普通话？</p>
              </div>
            </div>

            <div onclick="speak('多謝晒！我識講普通話，大家慢慢傾啦。')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた</span>
                <p class="text-xl font-semibold text-teal-800">多謝晒！我識講普通話，大家慢慢傾啦。</p>
                <p class="text-xs font-mono text-neutral-600">Do1 ze6 saai3! Ngo5 sik1 gong2 pou2 tung1 waa2, daai6 gaa1 maan6 maan2 king1 laa1.</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：谢谢！（褒められたので多謝！）我会说普通话，大家慢慢聊吧。</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 4: Mandarin -> Cantonese Conversion Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-teal-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. 普通話→広東語 変換クイズ（全3問）</h3>
            </div>
            <span class="text-xs text-teal-700 font-semibold bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">3 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. お礼の使い分け</span>
            <p class="font-medium text-neutral-900">店員さんがお茶をついでくれた時のお礼（普通話：谢谢）はどっち？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！サービスや労力へのお礼は 唔該 (m4 goi1) です。', '不正解！多謝 (do1 ze6) はプレゼントや褒め言葉などを受け取った時に使います。', '唔該晒')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">A. 唔該 (m4 goi1)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！サービスや労力へのお礼は 唔該 (m4 goi1) です。', '不正解！多謝 (do1 ze6) はプレゼントや褒め言葉などを受け取った時に使います。', '唔該晒')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">B. 多謝 (do1 ze6)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 穴埋め変換（在 → ？）</span>
            <p class="font-medium text-neutral-900">普通話「我在东京」を広東語にすると「我 [ ] 東京」（第2声 hai2）？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>我</span>
              <span onclick="revealAnswer(2, '喺 (hai2)', '我喺東京')" id="q2-slot" class="cursor-pointer border-b-2 border-dashed border-teal-600 px-3 py-0.5 text-teal-700 font-bold hover:bg-teal-50 transition">[ クリックして答えを表示 ]</span>
              <span>東京</span>
            </div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. タイピング変換（我不会说 → 我 [ ] 講）</span>
            <p class="font-medium text-neutral-900">「私は話せない（スキル）」の空欄2文字（m4 sik1）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q3-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-teal-600 w-44 bg-white">
              <button onclick="checkInput(3, ['唔識', '唔识'], '我唔識講廣東話')" class="bg-neutral-900 hover:bg-teal-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>
        </section>

        <!-- Section 5: Cantopop Special -->
        <section class="space-y-4 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 01 Cantopop • 書面語は普通話の知識がそのまま効く！
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. Beyond『海闊天空』で体感する「書面語＝読める！」のボーナス
            </h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="p-4 rounded-xl border-2 border-teal-200 bg-teal-50/40 space-y-1">
              <div class="flex justify-between items-start">
                <span class="font-bold text-lg text-teal-950">原諒我這一生不羈放縱愛自由</span>
                <button onclick="speak('原諒我這一生不羈放縱愛自由')" class="text-teal-700 hover:text-teal-800 p-1 cursor-pointer">
                  <i data-lucide="volume-2" class="w-4 h-4"></i>
                </button>
              </div>
              <p class="text-teal-700 font-mono text-xs font-medium">Jyun4 loeng6 ngo5 ze2 jat1 sang1 bat1 gei1 fong3 zung3 oi3 zi6 jau4</p>
              <p class="text-neutral-700 text-xs sm:text-sm font-medium">許しておくれ、この生涯を縛られず奔放に自由を愛する私を</p>
              <p class="text-[11px] text-neutral-400 pt-1">出典：Beyond『海闊天空』（1993）</p>
            </div>
            <p class="text-xs text-neutral-600 leading-relaxed">
              <strong>【普通話話者への特大ボーナス】</strong>広東語の歌詞や香港の新聞記事は、口語（呢 / 唔）ではなく<strong>書面語（這 / 不）</strong>で書かれます。そのため、<strong>文字の意味は普通話の知識でほぼ100%読めます</strong>。違いは「音（広東語読み）」だけなので、知っている曲やニュースを口ずさむのが一番効率的な耳トレになります。
            </p>
          </div>
        </section>

      </main>
    `;
  }
};
