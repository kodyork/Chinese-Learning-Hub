
const yue05Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-teal-950/35 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-teal-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-teal-950/50 px-3 py-1 rounded-full border border-teal-900/50">
            <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
            <span>Cantonese Day 05 (Week 1 • Day 5)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 05: 買い物・値段交渉・色／サイズ＆決済（平啲 / 試吓 / 細碼 / 定係 / 碌卡）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="arrow-left-right" class="w-4 h-4 text-teal-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-teal-300 font-semibold">Mandarin → Cantonese Fast-Track:</strong>
              <span class="ml-1 text-neutral-300">
                ショッピングで頻出の「少し〜」は形容詞の後ろに <strong class="text-white">啲（di1）</strong>、「〜してみる」は動詞の後ろに <strong class="text-white">吓（haa5）</strong> を置くだけ。さらに普通話の「刷卡 → <strong class="text-white">碌卡</strong>」「还是 → <strong class="text-white">定係</strong>」「小号 → <strong class="text-white">細碼</strong>」の3語を差し替えれば即実践できます。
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
            <div onclick="speak('呢件幾多錢呀？平啲得唔得呀？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">価格＆値引き交渉（平啲）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">呢件幾多錢呀？平啲得唔得呀？</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Ni1 gin6 gei2 do1 cin2 aa3? Peng4 di1 dak1 m4 dak1 aa3?</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>这件多少钱？便宜一点行不行？
              </p>
              <p class="text-xs text-neutral-600">「錢」はお金の意味で口語変調 <strong>cin2</strong>（第2声）。「安い」の <strong>平 peng4</strong> も口語専用の読み方です（平ら＝ping4）。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('可唔可以試吓呀？有冇大一個碼？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">試着・サイズ変更（試吓）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">可唔可以試吓呀？有冇大一個碼？</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Ho2 m4 ho2 ji5 si3 haa5 aa3? Jau5 mou5 daai6 jat1 go3 maa5?</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>能不能试一下？有没有大一号？
              </p>
              <p class="text-xs text-neutral-600">普通話の「试一下 / 试试」は <strong>試吓（si3 haa5）</strong>。ワンサイズ小さいのは <strong>細一個碼（sai3 jat1 go3 maa5）</strong>。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('呢款有冇黑色同埋白色？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">色・デザイン確認（-k 入声4連発）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">呢款有冇黑色同埋白色？</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Ni1 fun2 jau5 mou5 hak1 sik1 tung4 maai4 baak6 sik1?</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>这款有没有黑色和白色？
              </p>
              <p class="text-xs text-neutral-600"><strong>黑（-k）色（-k）</strong>と<strong>白（-k）色（-k）</strong>で入声4連発！喉の奥で短く区切る感覚が一発で掴めます。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('件衫好啱身，不過貴咗啲。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">サイズ感＆高め（啱身 / 貴咗啲）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">件衫好啱身，不過貴咗啲。</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Gin6 saam1 hou2 ngaam1 san1, bat1 gwo3 gwai3 zo2 di1.</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>这件衣服很合身，不过贵了一点。
              </p>
              <p class="text-xs text-neutral-600">服は口語で <strong>衫（saam1）</strong>、ぴったり合うは <strong>啱身（ngaam1 san1）</strong>。「〜咗啲」で普通話の「〜了一点」。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('我行多陣睇吓先，唔該！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">一旦検討（動詞＋先）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">我行多陣睇吓先，唔該！</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Ngo5 haang4 do1 zan6 tai2 haa5 sin1, m4 goi1!</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>我再逛一会儿看看再说，谢谢！
              </p>
              <p class="text-xs text-neutral-600">Day 4 の <strong>行（歩く・ぶらつく）</strong> ＋ <strong>先 sin1（文末の「先に」）</strong> の黄金コンビ。店員を断る時に角が立ちません。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('可唔可以碌卡？定係畀現金？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">支払い確認（碌卡 / 定係 / 現金）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">可唔可以碌卡？定係畀現金？</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Ho2 m4 ho2 ji5 luk1 kaa1? Ding6 hai6 bei2 jin6 gam1?</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>能不能刷卡？还是付现金？
              </p>
              <p class="text-xs text-neutral-600">「刷卡 → <strong>碌卡 luk1 kaa1</strong>」「还是（疑問文）→ <strong>定係 ding6 hai6</strong>」「现金 → <strong>現金 jin6 gam1</strong>（-m 語尾！）」。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Tap Board & Grammar Bridge -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="palette" class="w-5 h-5 text-teal-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. タップ発音ボード：色・サイズ・決済用語 ＆ 変換ルール</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-5 sm:p-6 shadow-sm space-y-5">
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              <button onclick="speak('黑色')" class="hover-lift p-3 rounded-xl bg-neutral-900 text-white border border-neutral-800 hover:border-teal-400 text-center cursor-pointer">
                <span class="block text-base font-bold">黑色</span>
                <span class="block text-[11px] font-mono text-teal-300">hak1 sik1 (-k×2)</span>
                <span class="block text-[10px] text-neutral-400">黒</span>
              </button>
              <button onclick="speak('白色')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">白色</span>
                <span class="block text-[11px] font-mono text-teal-700">baak6 sik1 (-k×2)</span>
                <span class="block text-[10px] text-neutral-500">白</span>
              </button>
              <button onclick="speak('紅色')" class="hover-lift p-3 rounded-xl bg-rose-50/70 border border-rose-200 hover:border-rose-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-rose-900">紅色</span>
                <span class="block text-[11px] font-mono text-rose-700">hung4 sik1</span>
                <span class="block text-[10px] text-neutral-500">赤</span>
              </button>
              <button onclick="speak('藍色')" class="hover-lift p-3 rounded-xl bg-sky-50/70 border border-sky-200 hover:border-sky-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-sky-900">藍色</span>
                <span class="block text-[11px] font-mono text-sky-700">laam4 sik1 (-m)</span>
                <span class="block text-[10px] text-neutral-500">青</span>
              </button>
              <button onclick="speak('細碼')" class="hover-lift p-3 rounded-xl bg-amber-50/50 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">細碼</span>
                <span class="block text-[11px] font-mono text-amber-800">sai3 maa5</span>
                <span class="block text-[10px] text-neutral-500">Sサイズ（＝小号）</span>
              </button>
              <button onclick="speak('中碼')" class="hover-lift p-3 rounded-xl bg-amber-50/50 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">中碼</span>
                <span class="block text-[11px] font-mono text-amber-800">zung1 maa5</span>
                <span class="block text-[10px] text-neutral-500">Mサイズ（＝中号）</span>
              </button>
              <button onclick="speak('大碼')" class="hover-lift p-3 rounded-xl bg-amber-50/50 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">大碼</span>
                <span class="block text-[11px] font-mono text-amber-800">daai6 maa5</span>
                <span class="block text-[10px] text-neutral-500">Lサイズ（＝大号）</span>
              </button>
              <button onclick="speak('試身室')" class="hover-lift p-3 rounded-xl bg-amber-50/50 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">試身室</span>
                <span class="block text-[11px] font-mono text-amber-800">si3 san1 sat1 (-t)</span>
                <span class="block text-[10px] text-neutral-500">試着室（＝试衣间）</span>
              </button>
              <button onclick="speak('碌卡')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">碌卡</span>
                <span class="block text-[11px] font-mono text-teal-700">luk1 kaa1 (-k)</span>
                <span class="block text-[10px] text-neutral-500">カード払い（＝刷卡）</span>
              </button>
              <button onclick="speak('現金')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">現金</span>
                <span class="block text-[11px] font-mono text-teal-700">jin6 gam1 (-m)</span>
                <span class="block text-[10px] text-neutral-500">現金</span>
              </button>
              <button onclick="speak('膠袋')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">膠袋</span>
                <span class="block text-[11px] font-mono text-teal-700">gaau1 doi2</span>
                <span class="block text-[10px] text-neutral-500">レジ袋（香港は有料）</span>
              </button>
              <button onclick="speak('九折')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">九折</span>
                <span class="block text-[11px] font-mono text-teal-700">gau2 zit3 (-t)</span>
                <span class="block text-[10px] text-neutral-500">10%オフ（打折）</span>
              </button>
            </div>

            <div class="bg-neutral-50 border border-neutral-200 rounded-xl p-3.5 text-xs text-neutral-700 flex flex-wrap gap-x-5 gap-y-1.5">
              <span><strong>綠色</strong> <code class="font-mono text-teal-700">luk6 sik1</code>（緑）</span>
              <span><strong>黃色</strong> <code class="font-mono text-teal-700">wong4 sik1</code>（黄）</span>
              <span><strong>粉紅色</strong> <code class="font-mono text-teal-700">fan2 hung4 sik1</code>（ピンク）</span>
              <span><strong>灰色</strong> <code class="font-mono text-teal-700">fui1 sik1</code>（グレー）</span>
              <span class="text-neutral-400">|</span>
              <span><strong>收據 / 單</strong> <code class="font-mono text-teal-700">sau1 geoi3 / daan1</code>（レシート）</span>
              <span><strong>換貨 / 退貨</strong> <code class="font-mono text-teal-700">wun6 fo3 / teoi3 fo3</code>（交換・返品）</span>
              <span><strong>舖頭</strong> <code class="font-mono text-teal-700">pou3 tau4</code>（お店）</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div class="border-l-2 border-teal-600 pl-4 space-y-1">
                <h4 class="font-bold text-neutral-900">① 「〜啲 (di1)」と「動詞＋吓 (haa5)」</h4>
                <p class="text-neutral-600 text-xs leading-relaxed">
                  普通話の「一点」は、形容詞の後ろに <strong>啲（di1）</strong>：<code class="bg-neutral-100 px-1 rounded">平啲</code>（安く）・<code class="bg-neutral-100 px-1 rounded">細啲</code>（小さく）・<code class="bg-neutral-100 px-1 rounded">貴咗啲</code>（少し高すぎる）。また普通話の動詞重ね型「试试 / 看看」は、広東語では <strong>動詞＋吓（haa5）</strong> が定番（<code class="bg-neutral-100 px-1 rounded">試吓</code>・<code class="bg-neutral-100 px-1 rounded">睇吓</code>）。
                </p>
              </div>
              <div class="border-l-2 border-neutral-900 pl-4 space-y-1">
                <h4 class="font-bold text-neutral-900">② 「小 → 細」＆「穿 → 著」＆色の量詞「隻」</h4>
                <p class="text-neutral-600 text-xs leading-relaxed">
                  サイズの大小は <strong>大細（daai6 sai3）</strong>、服を着る・靴を履くは <strong>著（zoek3）</strong>（普通話の「穿」）。また「2色ある」と言う時の量詞は <strong>隻（zek3）</strong> を使い、<code class="bg-neutral-100 px-1 rounded">兩隻色</code> と言います！疑問文の「还是」は <strong>定係（ding6 hai6）</strong>。
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 3: Mini Dialogue -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-teal-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践ミニ会話：香港のアパレルショップで試着〜交渉〜決済</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            <div onclick="speak('唔該，呢件外套有冇黑色同埋藍色？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた（口語では上着を「褸 lau1」とも呼ぶ）</span>
                <p class="text-xl font-semibold text-teal-800">唔該，呢件外套有冇黑色同埋藍色？</p>
                <p class="text-xs font-mono text-neutral-600">M4 goi1, ni1 gin6 ngoi6 tou3 jau5 mou5 hak1 sik1 tung4 maai4 laam4 sik1?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：请问，这件外套有没有黑色和蓝色？</p>
              </div>
            </div>

            <div onclick="speak('有呀！兩隻色都有，你要咩碼呀？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">店員（色の量詞＝隻 zek3 ／ 什麼＝咩 me1）</span>
                <p class="text-xl font-semibold text-teal-800">有呀！兩隻色都有，你要咩碼呀？</p>
                <p class="text-xs font-mono text-neutral-600">Jau5 aa3! Loeng5 zek3 sik1 dou1 jau5, nei5 jiu3 me1 maa5 aa3?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：有啊！两种颜色都有，你要什么码？</p>
              </div>
            </div>

            <div onclick="speak('我要中碼，可唔可以試吓呀？試身室喺邊度？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた</span>
                <p class="text-xl font-semibold text-teal-800">我要中碼，可唔可以試吓呀？試身室喺邊度？</p>
                <p class="text-xs font-mono text-neutral-600">Ngo5 jiu3 zung1 maa5, ho2 m4 ho2 ji5 si3 haa5 aa3? Si3 san1 sat1 hai2 bin1 dou6?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：我要中码，能不能试一下？试衣间在哪里？</p>
              </div>
            </div>

            <div onclick="speak('試身室喺嗰邊。啱唔啱身呀？唔啱可以換細啲或者大啲！')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">店員（啱身＝合身 ／ 或者＝あるいは［平叙文］）</span>
                <p class="text-xl font-semibold text-teal-800">試身室喺嗰邊。啱唔啱身呀？唔啱可以換細啲或者大啲！</p>
                <p class="text-xs font-mono text-neutral-600">Si3 san1 sat1 hai2 go2 bin1. Ngaam1 m4 ngaam1 san1 aa3? M4 ngaam1 ho2 ji5 wun6 sai3 di1 waak6 ze2 daai6 di1!</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：试衣间在那边。合不合身啊？不合适可以换小一点或者大一点！</p>
              </div>
            </div>

            <div onclick="speak('幾啱身！唔該呢件幾多錢？買兩件有冇得平啲呀？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた（形容詞の前の「幾 gei2」＝けっこう・なかなか［挺］）</span>
                <p class="text-xl font-semibold text-teal-800">幾啱身！唔該呢件幾多錢？買兩件有冇得平啲呀？</p>
                <p class="text-xs font-mono text-neutral-600">Gei2 ngaam1 san1! M4 goi1 ni1 gin6 gei2 do1 cin2? Maai5 loeng5 gin6 jau5 mou5 dak1 peng4 di1 aa3?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：挺合身的！请问这件多少钱？买两件能不能便宜一点？</p>
              </div>
            </div>

            <div onclick="speak('今日做緊九折！你碌卡定係畀現金呀？要唔要膠袋？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">店員（做緊＝進行形「実施中」／ 定係＝還是［疑問文］）</span>
                <p class="text-xl font-semibold text-teal-800">今日做緊九折！你碌卡定係畀現金呀？要唔要膠袋？</p>
                <p class="text-xs font-mono text-neutral-600">Gam1 jat6 zou6 gan2 gau2 zit3! Nei5 luk1 kaa1 ding6 hai6 bei2 jin6 gam1 aa3? Jiu3 m4 jiu3 gaau1 doi2?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：今天正在打九折！你刷卡还是付现金？要不要塑料袋？</p>
              </div>
            </div>

            <div onclick="speak('咁我買一件黑色！我碌卡，唔使膠袋，唔該晒。')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた（咁 gam2＝那么／それじゃ）</span>
                <p class="text-xl font-semibold text-teal-800">咁我買一件黑色！我碌卡，唔使膠袋，唔該晒。</p>
                <p class="text-xs font-mono text-neutral-600">Gam2 ngo5 maai5 jat1 gin6 hak1 sik1! Ngo5 luk1 kaa1, m4 sai2 gaau1 doi2, m4 goi1 saai3.</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：那我买一件黑色！我刷卡，不用塑料袋，非常感谢。</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 4: Mandarin -> Cantonese Conversion Quizzes -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-teal-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. 普通話→広東語 変換クイズ（全4問）</h3>
            </div>
            <span class="text-xs text-teal-700 font-semibold bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">4 Questions</span>
          </div>

          <!-- Q1 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. 決済表現の置き換え</span>
            <p class="font-medium text-neutral-900">「カード払いできますか？（普通話：能刷卡吗？）」の「刷卡」を広東語で言うとどっち？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 広東語でカードを通す・払うは 碌卡 (luk1 kaa1) です（碌＝転がす・スワイプする）。', '不正解！ 刷 (caat3) は歯を磨く時（刷牙）などに使い、カード決済には 碌卡 (luk1 kaa1) を使います。', '可唔可以碌卡？')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">A. 碌卡 (luk1 kaa1)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 広東語でカードを通す・払うは 碌卡 (luk1 kaa1) です（碌＝転がす・スワイプする）。', '不正解！ 刷 (caat3) は歯を磨く時（刷牙）などに使い、カード決済には 碌卡 (luk1 kaa1) を使います。', '可唔可以碌卡？')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">B. 刷卡 (caat3 kaa1)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. サイズ「小さい」の語彙変換</span>
            <p class="font-medium text-neutral-900">「もう少し小さいのはありますか？（普通話：有没有小一点的？）」を広東語で言うとどっち？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(2, 0, 0, '正解！ 広東語の日常会話でサイズや物が「小さい」は 細 (sai3) を使います（小碼でなく 細碼！）。', '不正解！ 小 (siu2) は「小巴・小心」など熟語に残り、口語の「小さい・Sサイズ」は 細 (sai3) に置き換えます。', '有冇細啲嘅？')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">A. 有冇細啲嘅？ (sai3 di1)</button>
              <button onclick="checkQuiz(2, 1, 0, '正解！ 広東語の日常会話でサイズや物が「小さい」は 細 (sai3) を使います（小碼でなく 細碼！）。', '不正解！ 小 (siu2) は「小巴・小心」など熟語に残り、口語の「小さい・Sサイズ」は 細 (sai3) に置き換えます。', '有冇細啲嘅？')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">B. 有冇小啲嘅？ (siu2 di1)</button>
            </div>
            <div id="q2-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. 穴埋め変換（贵了一点 → 貴咗 [ ]）</span>
            <p class="font-medium text-neutral-900">「これは少し高すぎる（呢件貴咗 [ ]）」（di1）の空欄1文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>呢件貴咗</span>
              <span onclick="revealAnswer(3, '啲 (di1)', '呢件貴咗啲')" id="q3-slot" class="cursor-pointer border-b-2 border-dashed border-teal-600 px-3 py-0.5 text-teal-700 font-bold hover:bg-teal-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. タイピング変換（还是 → ？）</span>
            <p class="font-medium text-neutral-900">疑問文の「それとも（普通話：还是）」にあたる広東語2文字（ding6 hai6）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <span class="text-sm text-neutral-700 shrink-0">我碌卡</span>
              <input type="text" id="q4-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-teal-600 w-36 bg-white">
              <span class="text-sm text-neutral-700 shrink-0">畀現金？</span>
              <button onclick="checkInput(4, ['定係', '定系'], '我碌卡定係畀現金？')" class="bg-neutral-900 hover:bg-teal-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer shrink-0">判定</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>
        </section>

        <!-- Section 5: Cantopop Special -->
        <section class="space-y-4 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 05 Cantopop • 時計・買い物・そして「間」の声調マジック！
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 陳奕迅（Eason Chan）『陀飛輪』で掴む「沒 vs 冇」と「間 gaan3 / gaan1」
            </h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="p-4 rounded-xl border-2 border-teal-200 bg-teal-50/40 space-y-1">
              <div class="flex justify-between items-start">
                <span class="font-bold text-lg text-teal-950">過去十八歲，沒戴錶，不過有時間</span>
                <button onclick="speak('過去十八歲，沒戴錶，不過有時間')" class="text-teal-700 hover:text-teal-800 p-1 cursor-pointer">
                  <i data-lucide="volume-2" class="w-4 h-4"></i>
                </button>
              </div>
              <p class="text-teal-700 font-mono text-xs font-medium">Gwo3 heoi3 sap6 baat3 seoi3, mut6 daai3 biu1, bat1 gwo3 jau5 si4 gaan3</p>
              <p class="text-neutral-700 text-xs sm:text-sm font-medium">かつて18歳のころ、時計は着けていなかったけれど、時間はあった</p>
              <p class="text-[11px] text-neutral-400 pt-1">出典：陳奕迅『陀飛輪』（2010／作詞：黃偉文・作曲：Vincent Chow）</p>
            </div>
            <p class="text-xs text-neutral-600 leading-relaxed">
              <strong>【買い物ワード＆多音字の総復習！】</strong>高級腕時計（トゥールビヨン）を題材に人生の価値を歌う名曲です。歌詞（書面語）の <strong>沒戴錶（mut6 daai3 biu1）</strong> は、会話（口語）では <strong>冇戴錶（mou5 daai3 biu1）</strong> に変わります。また、時計やアクセサリは <strong>戴（daai3）</strong>、服や靴は <strong>著（zoek3）</strong> と使い分け。さらに最後の <strong>間</strong> は、「時間」では <strong>3声（gaan3）</strong>、Day 3 の「一間舖頭（1軒の店）」では <strong>1声（gaan1）</strong> になる点にも耳を澄ませてみてください。（※歌詞全文は「陳奕迅 陀飛輪 歌詞」で検索してご確認ください）
            </p>
          </div>
        </section>

      </main>
    `;
  }
};
