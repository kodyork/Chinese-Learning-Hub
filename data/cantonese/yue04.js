const yue04Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-teal-950/35 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-teal-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-teal-950/50 px-3 py-1 rounded-full border border-teal-900/50">
            <i data-lucide="train-front" class="w-3.5 h-3.5"></i>
            <span>Cantonese Day 04 (Week 1 • Day 4)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 04: 交通・道案内・MTR・タクシー（行 / 落車 / 邊度 / 隔籬 / 有落）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="arrow-left-right" class="w-4 h-4 text-teal-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-teal-300 font-semibold">Mandarin → Cantonese Fast-Track:</strong>
              <span class="ml-1 text-neutral-300">
                普通話話者が最も引っかかりやすいのが「歩く＝<strong class="text-white">行（haang4）</strong>」「降りる＝<strong class="text-white">落車（lok6 ce1）</strong>」の2つです。さらに「どこ・ここ・あそこ＝<strong class="text-white">〜度（dou6）</strong>」と香港名物の下車合図 <strong class="text-white">有落（jau5 lok6）</strong> を押さえれば、香港の街歩きが一気に快適になります。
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
            <div onclick="speak('唔該，去中環點行呀？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">道を尋ねる（點行＝怎么走）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">唔該，去中環點行呀？</p>
              <p class="text-xs text-teal-700 font-mono font-medium">M4 goi1, heoi3 zung1 waan4 dim2 haang4 aa3?</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>请问，去中环怎么走啊？
              </p>
              <p class="text-xs text-neutral-600">「怎么→<strong>點 dim2</strong>」「走（歩く）→<strong>行 haang4</strong>」。なお「中環」の環は第4声 <strong>waan4</strong>（銅鑼灣は第1声 waan1）。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('轉左，再直行兩分鐘就到啦。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">道案内（轉左 / 直行）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">轉左，再直行兩分鐘就到啦。</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Zyun3 zo2, zoi3 zik6 haang4 loeng5 fan1 zung1 zau6 dou3 laa1.</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>左转，再直走两分钟就到了。
              </p>
              <p class="text-xs text-neutral-600">「左转→<strong>轉左 zyun3 zo2</strong>」「直走→<strong>直行 zik6 haang4</strong>」（<strong>直</strong>は -k 入声！）。右折は <strong>轉右 zyun3 jau6</strong>。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('搭地鐵喺邊個站落車？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">MTR（搭 / 邊個 / 落車）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">搭地鐵喺邊個站落車？</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Daap3 dei6 tit3 hai2 bin1 go3 zaam6 lok6 ce1?</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>坐地铁在哪个站下车？
              </p>
              <p class="text-xs text-neutral-600">一文に<strong>搭（-p）・鐵（-t）・落（-k）</strong>の入声3種が全部入り！短くピタッと止める練習に最適な文です。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('司機，唔該去尖沙咀。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">タクシー乗車</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">司機，唔該去尖沙咀。</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Si1 gei1, m4 goi1 heoi3 zim1 saa1 zeoi2.</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>师傅，麻烦去尖沙咀。
              </p>
              <p class="text-xs text-neutral-600">運転手さんへの呼びかけは「師傅」より <strong>司機 si1 gei1</strong> が香港定番。「尖 <strong>zim1</strong>」は唇を閉じる -m 語尾！</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('前面燈位有落，唔該！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">下車合図（香港名物「有落」）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">前面燈位有落，唔該！</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Cin4 min6 dang1 wai2 jau5 lok6, m4 goi1!</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>前面红绿灯停一下（有人下车），谢谢！
              </p>
              <p class="text-xs text-neutral-600"><strong>燈位 dang1 wai2</strong>＝信号機付近、<strong>有落 jau5 lok6</strong>＝「降ります！」。香港のミニバス（小巴）では必須の一言です。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('呢度離旺角遠唔遠呀？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">距離を聞く（呢度 / 遠唔遠）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">呢度離旺角遠唔遠呀？</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Ni1 dou6 lei4 wong6 gok3 jyun5 m4 jyun5 aa3?</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>这里离旺角远不远啊？
              </p>
              <p class="text-xs text-neutral-600">「这里→<strong>呢度 ni1 dou6</strong>」「离→<strong>離 lei4</strong>」（そのまま！）。「近い」は <strong>近 gan6</strong>（口語では kan5）。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Tap Board & Grammar Bridge -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="map" class="w-5 h-5 text-teal-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. タップ発音ボード ＆ 普通話話者の落とし穴</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-5 sm:p-6 shadow-sm space-y-5">
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              <button onclick="speak('地鐵')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">地鐵</span>
                <span class="block text-[11px] font-mono text-teal-700">dei6 tit3 (-t)</span>
                <span class="block text-[10px] text-neutral-500">MTR / 地下鉄</span>
              </button>
              <button onclick="speak('巴士')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">巴士</span>
                <span class="block text-[11px] font-mono text-teal-700">baa1 si2</span>
                <span class="block text-[10px] text-neutral-500">バス</span>
              </button>
              <button onclick="speak('小巴')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">小巴</span>
                <span class="block text-[11px] font-mono text-teal-700">siu2 baa1</span>
                <span class="block text-[10px] text-neutral-500">ミニバス</span>
              </button>
              <button onclick="speak('的士')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">的士</span>
                <span class="block text-[11px] font-mono text-teal-700">dik1 si2 (-k)</span>
                <span class="block text-[10px] text-neutral-500">タクシー</span>
              </button>
              <button onclick="speak('天星小輪')" class="hover-lift p-3 rounded-xl bg-amber-50/50 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">天星小輪</span>
                <span class="block text-[11px] font-mono text-amber-800">tin1 sing1 siu2 leon4</span>
                <span class="block text-[10px] text-neutral-500">スターフェリー</span>
              </button>
              <button onclick="speak('轉車')" class="hover-lift p-3 rounded-xl bg-amber-50/50 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">轉車</span>
                <span class="block text-[11px] font-mono text-amber-800">zyun3 ce1</span>
                <span class="block text-[10px] text-neutral-500">乗り換え（＝換乘）</span>
              </button>
              <button onclick="speak('上車')" class="hover-lift p-3 rounded-xl bg-amber-50/50 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">上車</span>
                <span class="block text-[11px] font-mono text-amber-800">soeng5 ce1</span>
                <span class="block text-[10px] text-neutral-500">乗車する（5声！）</span>
              </button>
              <button onclick="speak('落車')" class="hover-lift p-3 rounded-xl bg-amber-50/50 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">落車</span>
                <span class="block text-[11px] font-mono text-amber-800">lok6 ce1 (-k)</span>
                <span class="block text-[10px] text-neutral-500">下車する（＝下車）</span>
              </button>
              <button onclick="speak('轉左')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">轉左</span>
                <span class="block text-[11px] font-mono text-teal-700">zyun3 zo2</span>
                <span class="block text-[10px] text-neutral-500">左折する</span>
              </button>
              <button onclick="speak('轉右')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">轉右</span>
                <span class="block text-[11px] font-mono text-teal-700">zyun3 jau6</span>
                <span class="block text-[10px] text-neutral-500">右折する</span>
              </button>
              <button onclick="speak('直行')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">直行</span>
                <span class="block text-[11px] font-mono text-teal-700">zik6 haang4 (-k)</span>
                <span class="block text-[10px] text-neutral-500">まっすぐ歩く</span>
              </button>
              <button onclick="speak('出口')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">出口</span>
                <span class="block text-[11px] font-mono text-teal-700">ceot1 hau2 (-t)</span>
                <span class="block text-[10px] text-neutral-500">出口</span>
              </button>
            </div>

            <div class="bg-neutral-50 border border-neutral-200 rounded-xl p-3.5 text-xs text-neutral-700 flex flex-wrap gap-x-5 gap-y-1.5">
              <span><strong>呢度</strong> <code class="font-mono text-teal-700">ni1 dou6</code>（ここ）</span>
              <span><strong>嗰度</strong> <code class="font-mono text-teal-700">go2 dou6</code>（あそこ）</span>
              <span><strong>邊度</strong> <code class="font-mono text-teal-700">bin1 dou6</code>（どこ）</span>
              <span class="text-neutral-400">|</span>
              <span><strong>對面</strong> <code class="font-mono text-teal-700">deoi3 min6</code>（向かい）</span>
              <span><strong>隔籬</strong> <code class="font-mono text-teal-700">gaak3 lei4</code>（隣）</span>
              <span><strong>過馬路</strong> <code class="font-mono text-teal-700">gwo3 maa5 lou6</code>（道を渡る）</span>
              <span><strong>尾箱</strong> <code class="font-mono text-teal-700">mei5 soeng1</code>（トランク）</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div class="border-l-2 border-teal-600 pl-4 space-y-1">
                <h4 class="font-bold text-neutral-900">① 最大の偽友人：「走」vs「行」</h4>
                <p class="text-neutral-600 text-xs leading-relaxed">
                  普通話の「走（歩く）」は、広東語では <strong>行（haang4）</strong> です。広東語の <strong>走（zau2）</strong> は「逃げる・去る・抜きにする（Day 3 の <code class="bg-neutral-100 px-1 rounded">走冰</code>）」という意味になります！また、<strong>行</strong>は「銀行（<code class="bg-neutral-100 px-1 rounded">ngan4 hong4</code>）」では <strong>hong4</strong> と読む点にも注意。
                </p>
              </div>
              <div class="border-l-2 border-neutral-900 pl-4 space-y-1">
                <h4 class="font-bold text-neutral-900">② 香港タクシー豆知識：「過海（gwo3 hoi2）」</h4>
                <p class="text-neutral-600 text-xs leading-relaxed">
                  ビクトリア湾を渡って香港島⇔九龍へ移動することを <strong>過海（gwo3 hoi2）</strong> と言います。乗車前に <code class="bg-neutral-100 px-1 rounded">呢架車過唔過海？</code>（この車は海を渡りますか？）と確認でき、渡る場合はトンネル代（<strong>隧道費 seoi6 dou6 fai3</strong>）が別途加算されます。なお車体は赤＝全域、緑＝新界、青＝ランタオ島。
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 3: Mini Dialogue -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-teal-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践ミニ会話：旺角で道案内 → MTRで尖沙咀へ（＋タクシー下車）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            <div onclick="speak('唔好意思，請問去旺角地鐵站點行呀？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた</span>
                <p class="text-xl font-semibold text-teal-800">唔好意思，請問去旺角地鐵站點行呀？</p>
                <p class="text-xs font-mono text-neutral-600">M4 hou2 ji3 si1, cing2 man6 heoi3 wong6 gok3 dei6 tit3 zaam6 dim2 haang4 aa3?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：不好意思，请问去旺角地铁站怎么走啊？</p>
              </div>
            </div>

            <div onclick="speak('一直向前行，過條馬路再轉右，就喺銀行隔籬！')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">地元の人（行＝歩く haang4 ／ 銀行＝ngan4 hong4 の読み分け！）</span>
                <p class="text-xl font-semibold text-teal-800">一直向前行，過條馬路再轉右，就喺銀行隔籬！</p>
                <p class="text-xs font-mono text-neutral-600">Jat1 zik6 hoeng3 cin4 haang4, gwo3 tiu4 maa5 lou6 zoi3 zyun3 jau6, zau6 hai2 ngan4 hong4 gaak3 lei4!</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：一直往前走，过条马路再右转，就在银行旁边！</p>
              </div>
            </div>

            <div onclick="speak('唔該晒！如果我去尖沙咀，喺邊個站落車最近呀？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた</span>
                <p class="text-xl font-semibold text-teal-800">唔該晒！如果我去尖沙咀，喺邊個站落車最近呀？</p>
                <p class="text-xs font-mono text-neutral-600">M4 goi1 saai3! Jyu4 gwo2 ngo5 heoi3 zim1 saa1 zeoi2, hai2 bin1 go3 zaam6 lok6 ce1 zeoi3 gan6 aa3?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：谢谢！如果我去尖沙咀，在哪个站下车最近啊？</p>
              </div>
            </div>

            <div onclick="speak('搭荃灣線三個站就到，唔使轉車，好快㗎！')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">地元の人（旺角→油麻地→佐敦→尖沙咀＝実際にちょうど3駅！）</span>
                <p class="text-xl font-semibold text-teal-800">搭荃灣線三個站就到，唔使轉車，好快㗎！</p>
                <p class="text-xs font-mono text-neutral-600">Daap3 cyun4 waan1 sin3 saam1 go3 zaam6 zau6 dou3, m4 sai2 zyun3 ce1, hou2 faai3 gaa3!</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：坐荃湾线三站就到，不用换乘，很快的！</p>
              </div>
            </div>

            <div onclick="speak('司機，前面燈位有落，唔該！收唔收八達通呀？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた（＋α：的士・小巴で降りる時）</span>
                <p class="text-xl font-semibold text-teal-800">司機，前面燈位有落，唔該！收唔收八達通呀？</p>
                <p class="text-xs font-mono text-neutral-600">Si1 gei1, cin4 min6 dang1 wai2 jau5 lok6, m4 goi1! Sau1 m4 sau1 baat3 daat6 tung1 aa3?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：师傅，前面红绿灯停一下，谢谢！收不收八达通啊？</p>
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
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. 偽友人「走」vs「行」</span>
            <p class="font-medium text-neutral-900">「まっすぐ歩いてください（普通話：直走）」を広東語で言うとどっち？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 広東語で「歩く」は 行 (haang4) です。直走 と言うと「まっすぐ逃げろ」のように聞こえてしまいます！', '不正解！ 広東語の 走 (zau2) は「逃げる・去る・抜きにする」の意味。歩く時は 行 (haang4) を使います。', '直行')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">A. 直行 (zik6 haang4)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 広東語で「歩く」は 行 (haang4) です。直走 と言うと「まっすぐ逃げろ」のように聞こえてしまいます！', '不正解！ 広東語の 走 (zau2) は「逃げる・去る・抜きにする」の意味。歩く時は 行 (haang4) を使います。', '直行')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">B. 直走 (zik6 zau2)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 乗車・下車の動詞</span>
            <p class="font-medium text-neutral-900">MTR やバスから「降りる（普通話：下车）」を広東語で言うとどっち？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(2, 0, 0, '正解！ 落車 (lok6 ce1) が「下車」。語尾の -k を短く止めます。「乗車」は 上車 (soeng5 ce1)！', '不正解！ 広東語では「下」ではなく 落 (lok6) を使って 落車 (lok6 ce1) と言います。', '落車')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">A. 落車 (lok6 ce1)</button>
              <button onclick="checkQuiz(2, 1, 0, '正解！ 落車 (lok6 ce1) が「下車」。語尾の -k を短く止めます。「乗車」は 上車 (soeng5 ce1)！', '不正解！ 広東語では「下」ではなく 落 (lok6) を使って 落車 (lok6 ce1) と言います。', '落車')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">B. 下車 (haa6 ce1)</button>
            </div>
            <div id="q2-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. 穴埋め変換（在哪儿 → 喺 [ ] ？）</span>
            <p class="font-medium text-neutral-900">「地下鉄の駅はどこですか？（地鐵站喺 [ ] 呀？）」（bin1 dou6）の空欄2文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>地鐵站喺</span>
              <span onclick="revealAnswer(3, '邊度 (bin1 dou6)', '地鐵站喺邊度呀？')" id="q3-slot" class="cursor-pointer border-b-2 border-dashed border-teal-600 px-3 py-0.5 text-teal-700 font-bold hover:bg-teal-50 transition">[ クリックして答えを表示 ]</span>
              <span>呀？</span>
            </div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. タイピング変換（不用换乘 → 唔使 [ ]！）</span>
            <p class="font-medium text-neutral-900">「乗り換え不要」の空欄2文字（zyun3 ce1）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q4-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-teal-600 w-44 bg-white">
              <button onclick="checkInput(4, ['轉車', '转车'], '唔使轉車！')" class="bg-neutral-900 hover:bg-teal-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>
        </section>

        <!-- Section 5: Cantopop Special -->
        <section class="space-y-4 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 04 Cantopop • 1フレーズで「-m・-p・-t・-k」全部盛り！
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 陳奕迅（Eason Chan）『富士山下』で味わう「路」と全4種の閉鎖語尾
            </h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="p-4 rounded-xl border-2 border-teal-200 bg-teal-50/40 space-y-1">
              <div class="flex justify-between items-start">
                <span class="font-bold text-lg text-teal-950">攔路雨偏似雪花，飲泣的你凍嗎</span>
                <button onclick="speak('攔路雨偏似雪花，飲泣的你凍嗎')" class="text-teal-700 hover:text-teal-800 p-1 cursor-pointer">
                  <i data-lucide="volume-2" class="w-4 h-4"></i>
                </button>
              </div>
              <p class="text-teal-700 font-mono text-xs font-medium">Laan4 lou6 jyu5 pin1 ci5 syut3 faa1, jam2 jap1 dik1 nei5 dung3 maa3</p>
              <p class="text-neutral-700 text-xs sm:text-sm font-medium">行く手を阻む雨はまるで雪のよう、むせび泣く君は寒くないかい</p>
              <p class="text-[11px] text-neutral-400 pt-1">出典：陳奕迅『富士山下』（2006／作詞：林夕・作曲：Christopher Chak / 澤日生）</p>
            </div>
            <p class="text-xs text-neutral-600 leading-relaxed">
              <strong>【『愛情轉移』の広東語オリジナル！】</strong>普通話の超名曲『愛情轉移』（2007）と同じメロディの広東語版です。この冒頭わずか13文字に、<strong>飲（<code class="bg-neutral-100 px-1 rounded">jam2</code>：-m）・泣（<code class="bg-neutral-100 px-1 rounded">jap1</code>：-p）・雪（<code class="bg-neutral-100 px-1 rounded">syut3</code>：-t）・的（<code class="bg-neutral-100 px-1 rounded">dik1</code>：-k）</strong>の4大語尾が奇跡のように揃っています！また、歌詞（書面語）では <strong>的</strong> を <strong>dik1</strong> と読む点も、口語の <strong>嘅（ge3）</strong> と対比して押さえてみてください。（※歌詞全文は「陳奕迅 富士山下 歌詞」で検索してご確認ください）
            </p>
          </div>
        </section>

      </main>
    `;
  }
};
