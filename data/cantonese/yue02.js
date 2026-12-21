const yue02Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-teal-950/35 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-teal-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-teal-950/50 px-3 py-1 rounded-full border border-teal-900/50">
            <i data-lucide="clock" class="w-3.5 h-3.5"></i>
            <span>Cantonese Day 02 (Week 1 • Day 2)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 02: 数字・お金・時間・曜日（廿 / 蚊 / 個半 / 字 / 琴日・聽日）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="arrow-left-right" class="w-4 h-4 text-teal-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-teal-300 font-semibold">Mandarin → Cantonese Fast-Track:</strong>
              <span class="ml-1 text-neutral-300">
                数字と時刻は広東語の「音の特徴」を体に入れる最短教材です。普通話にない <strong class="text-white">入声（-p/-t/-k）</strong> と <strong class="text-white">-m 語尾</strong>、さらに香港独特の <strong class="text-white">5分単位の「字」</strong> と通貨の <strong class="text-white">「蚊・個半・廿」</strong> を一気に押さえます。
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
            <div onclick="speak('唔該，而家幾點呀？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">今の時刻を尋ねる</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">唔該，而家幾點呀？</p>
              <p class="text-xs text-teal-700 font-mono font-medium">M4 goi1, ji4 gaa1 gei2 dim2 aa3?</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>请问，现在几点了？
              </p>
              <p class="text-xs text-neutral-600">「现在→<strong>而家</strong>」「几点→<strong>幾點</strong>（<code class="bg-neutral-100 px-1 rounded">-m</code> で唇を閉じる！）」。呼びかけにも<strong>唔該</strong>を使います。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('而家八點三個字，九點開車。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">香港式の時刻「字」</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">而家八點三個字，九點開車。</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Ji4 gaa1 baat3 dim2 saam1 go3 zi6, gau2 dim2 hoi1 ce1.</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>现在八点十五分，九点发车。
              </p>
              <p class="text-xs text-neutral-600"><strong>1個字＝5分</strong>。長針が時計の「3」を指す＝15分（<strong>三個字</strong>）。「開車」はバスや電車の出発にも頻出。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('一共廿五蚊，唔使找啦！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">価格（廿 / 蚊 / 唔使找）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">一共廿五蚊，唔使找啦！</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Jat1 gung6 jaa6 ng5 man1, m4 sai2 zaau2 laa1!</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>一共二十五块，不用找了！
              </p>
              <p class="text-xs text-neutral-600">「二十→<strong>廿 jaa6</strong>」「块→<strong>蚊 man1</strong>」「不用→<strong>唔使 m4 sai2</strong>」「找钱→<strong>找 zaau2</strong>」。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('呢杯凍檸茶要十八個半。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">半端な金額（個半）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">呢杯凍檸茶要十八個半。</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Ni1 bui1 dung3 ning4 caa4 jiu3 sap6 baat3 go3 bun3.</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>这杯冰柠檬茶要十八块五。
              </p>
              <p class="text-xs text-neutral-600">「冰→<strong>凍 dung3</strong>」「块五→<strong>個半 go3 bun3</strong>」。<strong>十（-p）＋ 八（-t）</strong>の入声コンボ！</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('我星期日唔返工，星期一開會。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">曜日（日 jat6 vs 一 jat1）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">我星期日唔返工，星期一開會。</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Ngo5 sing1 kei4 jat6 m4 faan1 gung1, sing1 kei4 jat1 hoi1 wui2.</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>我星期日不上班，星期一开会。
              </p>
              <p class="text-xs text-neutral-600"><strong>日（低平6声 jat6）</strong>と<strong>一（高平1声 jat1）</strong>の聞き分けが超重要！口語では<strong>禮拜 lai5 baai3</strong>も多用。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('琴日好忙，聽日得閒唔得閒呀？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">昨日・明日・空き確認</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">琴日好忙，聽日得閒唔得閒呀？</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Kam4 jat6 hou2 mong4, ting1 jat6 dak1 haan4 m4 dak1 haan4 aa3?</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>昨天很忙，明天有空吗？
              </p>
              <p class="text-xs text-neutral-600">「昨天→<strong>琴日</strong>（尋日とも表記）」「明天→<strong>聽日</strong>」「有空→<strong>得閒 dak1 haan4</strong>」。<strong>A唔A</strong>は普通話のA不Aと同じ！</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Interactive Number Pad & Clock Rules -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="hash" class="w-5 h-5 text-teal-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. タップ発音ボード：0〜10・廿（入声 &amp; -m 語尾を体で覚える）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-5 sm:p-6 shadow-sm space-y-5">
            <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
              <button onclick="speak('零')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-xl font-bold text-neutral-900">0 零</span>
                <span class="block text-xs font-mono text-teal-700">ling4</span>
              </button>
              <button onclick="speak('一')" class="hover-lift p-3 rounded-xl bg-teal-50/60 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-xl font-bold text-neutral-900">1 一</span>
                <span class="block text-xs font-mono text-teal-700">jat1 (-t)</span>
              </button>
              <button onclick="speak('二')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-xl font-bold text-neutral-900">2 二</span>
                <span class="block text-xs font-mono text-teal-700">ji6 / 兩</span>
              </button>
              <button onclick="speak('三')" class="hover-lift p-3 rounded-xl bg-amber-50/60 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-xl font-bold text-neutral-900">3 三</span>
                <span class="block text-xs font-mono text-amber-800">saam1 (-m)</span>
              </button>
              <button onclick="speak('四')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-xl font-bold text-neutral-900">4 四</span>
                <span class="block text-xs font-mono text-teal-700">sei3</span>
              </button>
              <button onclick="speak('五')" class="hover-lift p-3 rounded-xl bg-amber-50/60 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-xl font-bold text-neutral-900">5 五</span>
                <span class="block text-xs font-mono text-amber-800">ng5 (鼻音)</span>
              </button>
              <button onclick="speak('六')" class="hover-lift p-3 rounded-xl bg-teal-50/60 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-xl font-bold text-neutral-900">6 六</span>
                <span class="block text-xs font-mono text-teal-700">luk6 (-k)</span>
              </button>
              <button onclick="speak('七')" class="hover-lift p-3 rounded-xl bg-teal-50/60 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-xl font-bold text-neutral-900">7 七</span>
                <span class="block text-xs font-mono text-teal-700">cat1 (-t)</span>
              </button>
              <button onclick="speak('八')" class="hover-lift p-3 rounded-xl bg-teal-50/60 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-xl font-bold text-neutral-900">8 八</span>
                <span class="block text-xs font-mono text-teal-700">baat3 (-t)</span>
              </button>
              <button onclick="speak('九')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-xl font-bold text-neutral-900">9 九</span>
                <span class="block text-xs font-mono text-teal-700">gau2</span>
              </button>
              <button onclick="speak('十')" class="hover-lift p-3 rounded-xl bg-teal-50/60 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-xl font-bold text-neutral-900">10 十</span>
                <span class="block text-xs font-mono text-teal-700">sap6 (-p)</span>
              </button>
              <button onclick="speak('廿')" class="hover-lift p-3 rounded-xl bg-neutral-900 text-white border border-neutral-800 hover:border-teal-400 text-center cursor-pointer">
                <span class="block text-xl font-bold">20 廿</span>
                <span class="block text-xs font-mono text-teal-300">jaa6 口語</span>
              </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div class="border-l-2 border-teal-600 pl-4 space-y-1">
                <h4 class="font-bold text-neutral-900">① 時計の「字 (zi6)」＝アナログ時計の目盛り</h4>
                <p class="text-neutral-600 text-xs leading-relaxed">
                  <strong>60分 ÷ 12目盛り ＝ 1個字（5分）</strong>。たとえば <code class="bg-neutral-100 px-1 rounded">八點兩個字</code>＝8:10、<code class="bg-neutral-100 px-1 rounded">八點三個字</code>＝8:15（口語では <code class="bg-neutral-100 px-1 rounded">八點搭三 / 一個骨</code> とも）、<code class="bg-neutral-100 px-1 rounded">八點半</code>＝8:30、<code class="bg-neutral-100 px-1 rounded">八點九個字</code>＝8:45 です。
                </p>
              </div>
              <div class="border-l-2 border-neutral-900 pl-4 space-y-1">
                <h4 class="font-bold text-neutral-900">② 「二」vs「兩」＆ 金額の単位</h4>
                <p class="text-neutral-600 text-xs leading-relaxed">
                  「2時（<strong>兩點</strong>）・200（<strong>兩百</strong>）・20セント（<strong>兩毫子</strong>）・2個字（<strong>兩個字</strong>）」など、量詞の前は普通話と同じく <strong>兩 loeng5</strong> を使います。単位は <strong>百 baak3 / 千 cin1 / 萬 maan6 / 蚊 man1 / 毫子 hou4 zi2</strong>（10セント＝角・毛）。
                </p>
              </div>
            </div>

            <div class="bg-neutral-50 border border-neutral-200 rounded-xl p-3.5 text-xs text-neutral-700 flex flex-wrap gap-x-5 gap-y-1.5">
              <span><strong>前日</strong> <code class="font-mono text-teal-700">cin4 jat6</code></span>
              <span><strong>琴日</strong> <code class="font-mono text-teal-700">kam4 jat6</code></span>
              <span><strong>今日</strong> <code class="font-mono text-teal-700">gam1 jat6</code></span>
              <span><strong>聽日</strong> <code class="font-mono text-teal-700">ting1 jat6</code></span>
              <span><strong>後日</strong> <code class="font-mono text-teal-700">hau6 jat6</code></span>
              <span class="text-neutral-400">|</span>
              <span><strong>朝早</strong> <code class="font-mono text-teal-700">ziu1 zou2</code>（朝）</span>
              <span><strong>下晝</strong> <code class="font-mono text-teal-700">haa6 zau3</code>（午後）</span>
              <span><strong>夜晚</strong> <code class="font-mono text-teal-700">je6 maan5</code>（夜）</span>
            </div>
          </div>
        </section>

        <!-- Section 3: Mini Dialogue -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-teal-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践ミニ会話：待ち合わせの時間変更＆エッグタルト代の精算</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            <div onclick="speak('聽日星期六，不如我哋下晝三點三個字喺中環等啦！')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">地元の友人</span>
                <p class="text-xl font-semibold text-teal-800">聽日星期六，不如我哋下晝三點三個字喺中環等啦！</p>
                <p class="text-xs font-mono text-neutral-600">Ting1 jat6 sing1 kei4 luk6, bat1 jyu4 ngo5 dei6 haa6 zau3 saam1 dim2 saam1 go3 zi6 hai2 zung1 waan4 dang2 laa1!</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：明天星期六，不如我们下午三点十五分在中环等吧！</p>
              </div>
            </div>

            <div onclick="speak('好呀！不過三點三個字我有啲趕，改做四點半得唔得呀？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた（「有啲趕」＝有点赶、「改做」＝改成）</span>
                <p class="text-xl font-semibold text-teal-800">好呀！不過三點三個字我有啲趕，改做四點半得唔得呀？</p>
                <p class="text-xs font-mono text-neutral-600">Hou2 aa3! Bat1 gwo3 saam1 dim2 saam1 go3 zi6 ngo5 jau5 di1 gon2, goi2 zou6 sei3 dim2 bun3 dak1 m4 dak1 aa3?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：好啊！不过三点十五分我有点赶，改成四点半行不行啊？</p>
              </div>
            </div>

            <div onclick="speak('冇問題！四點半見。係喎，琴日啲蛋撻一共廿八蚊。')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">地元の友人（「係喎」＝对了／あっそうだ！）</span>
                <p class="text-xl font-semibold text-teal-800">冇問題！四點半見。係喎，琴日啲蛋撻一共廿八蚊。</p>
                <p class="text-xs font-mono text-neutral-600">Mou5 man6 tai4! Sei3 dim2 bun3 gin3. Hai6 wo3, kam4 jat6 di1 daan6 taat3 jat1 gung6 jaa6 baat3 man1.</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：没问题！四点半见。对了，昨天的蛋挞一共二十八块。</p>
              </div>
            </div>

            <div onclick="speak('唔該晒你提醒！我聽日畀三十蚊你，唔使找啦！')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた（語順注意！「畀＋モノ＋人」で「畀三十蚊你」！）</span>
                <p class="text-xl font-semibold text-teal-800">唔該晒你提醒！我聽日畀三十蚊你，唔使找啦！</p>
                <p class="text-xs font-mono text-neutral-600">M4 goi1 saai3 nei5 tai4 sing2! Ngo5 ting1 jat6 bei2 saam1 sap6 man1 nei5, m4 sai2 zaau2 laa1!</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：谢谢你提醒！我明天给你三十块，不用找了！</p>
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
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. 香港式の時刻「字」</span>
            <p class="font-medium text-neutral-900">「7時45分」（普通話：七点四十五分）を「字」で表すとどっち？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 9 × 5分 ＝ 45分 なので 七點九個字 (cat1 dim2 gau2 go3 zi6) です。', '不正解！ 6 × 5分 ＝ 30分（七點半）になってしまいます。', '七點九個字')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">A. 七點九個字 (cat1 dim2 gau2 go3 zi6)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 9 × 5分 ＝ 45分 なので 七點九個字 (cat1 dim2 gau2 go3 zi6) です。', '不正解！ 6 × 5分 ＝ 30分（七點半）になってしまいます。', '七點九個字')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">B. 七點六個字 (cat1 dim2 luk6 go3 zi6)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 声調の急所：一 vs 日</span>
            <p class="font-medium text-neutral-900">同じ <code class="bg-neutral-100 px-1 rounded">jat</code> の音で、<strong>低平の第6声（jat6）</strong>で読む曜日はどっち？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(2, 0, 0, '正解！ 星期日 は低い第6声 (jat6)。星期一 (jat1) の高い第1声とセットで覚えると忘れません！', '不正解！ 星期一 の「一」は高い第1声 (jat1) です。', '星期日，星期一')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">A. 星期日 (sing1 kei4 jat6)</button>
              <button onclick="checkQuiz(2, 1, 0, '正解！ 星期日 は低い第6声 (jat6)。星期一 (jat1) の高い第1声とセットで覚えると忘れません！', '不正解！ 星期一 の「一」は高い第1声 (jat1) です。', '星期日，星期一')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">B. 星期一 (sing1 kei4 jat1)</button>
            </div>
            <div id="q2-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. 穴埋め変換（二十 → ？）</span>
            <p class="font-medium text-neutral-900">普通話「一共二十五块」を香港口語で「一共 [ ] 五蚊」（jaa6）？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>一共</span>
              <span onclick="revealAnswer(3, '廿 (jaa6)', '一共廿五蚊')" id="q3-slot" class="cursor-pointer border-b-2 border-dashed border-teal-600 px-3 py-0.5 text-teal-700 font-bold hover:bg-teal-50 transition">[ クリックして答えを表示 ]</span>
              <span>五蚊</span>
            </div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. タイピング変換（不用找了 → [ ] 找啦！）</span>
            <p class="font-medium text-neutral-900">「お釣りは要りません（不用＝？）」の空欄2文字（m4 sai2）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q4-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-teal-600 w-44 bg-white">
              <button onclick="checkInput(4, ['唔使', '唔駛'], '唔使找啦！')" class="bg-neutral-900 hover:bg-teal-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>
        </section>

        <!-- Section 5: Cantopop Special -->
        <section class="space-y-4 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 02 Cantopop • 普通話の『十年』を知っている人だけのチート聴き比べ！
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 陳奕迅（Eason Chan）『明年今日』で耳に刻む「-m」と「-t 入声」
            </h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="p-4 rounded-xl border-2 border-teal-200 bg-teal-50/40 space-y-1">
              <div class="flex justify-between items-start">
                <span class="font-bold text-lg text-teal-950">明年今日，別要再失眠</span>
                <button onclick="speak('明年今日，別要再失眠')" class="text-teal-700 hover:text-teal-800 p-1 cursor-pointer">
                  <i data-lucide="volume-2" class="w-4 h-4"></i>
                </button>
              </div>
              <p class="text-teal-700 font-mono text-xs font-medium">Ming4 nin4 gam1 jat6, bit6 jiu3 zoi3 sat1 min4</p>
              <p class="text-neutral-700 text-xs sm:text-sm font-medium">来年の今日、もう二度と眠れぬ夜を過ごさないで</p>
              <p class="text-[11px] text-neutral-400 pt-1">出典：陳奕迅『明年今日』（2002／作詞：林夕・作曲：陳小霞）</p>
            </div>
            <p class="text-xs text-neutral-600 leading-relaxed">
              <strong>【『十年』と同じメロディで比較！】</strong>2003年の普通話の大ヒット曲『十年』とまったく同じ旋律で歌われる広東語のオリジナル版が『明年今日』（2002）です。わずか8文字の中に <strong>今（<code class="bg-neutral-100 px-1 rounded">gam1</code>：-m 語尾）</strong> と、<strong>日（<code class="bg-neutral-100 px-1 rounded">jat6</code>）・別（<code class="bg-neutral-100 px-1 rounded">bit6</code>）・失（<code class="bg-neutral-100 px-1 rounded">sat1</code>）の -t 入声3連発</strong>が詰まっています。息を出さず短く止めるリズムを体感してみてください。（※歌詞全文は「陳奕迅 明年今日 歌詞」で検索してご確認ください）
            </p>
          </div>
        </section>

      </main>
    `;
  }
};
