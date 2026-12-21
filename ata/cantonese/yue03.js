const yue03Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-teal-950/35 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-teal-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-teal-950/50 px-3 py-1 rounded-full border border-teal-900/50">
            <i data-lucide="utensils" class="w-3.5 h-3.5"></i>
            <span>Cantonese Day 03 (Week 1 • Day 3)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 03: 飲茶・茶餐廳の注文とカスタマイズ（走冰 / 少甜 / 同埋 / 抵食 / 埋單）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="arrow-left-right" class="w-4 h-4 text-teal-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-teal-300 font-semibold">Mandarin → Cantonese Fast-Track:</strong>
              <span class="ml-1 text-neutral-300">
                香港のローカル店を制覇する鍵は、普通話の「去・不要」にあたる <strong class="text-white">走（zau2）</strong> と、「和・还有」の <strong class="text-white">同埋（tung4 maai4）</strong> です。実は普通話の「买单」は広東語の <strong class="text-white">埋單（maai4 daan1）</strong> 由来なので、覚える負担は最小限です！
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
            <div onclick="speak('唔該，有冇位呀？兩位，唔該。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">入店・席の確認</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">唔該，有冇位呀？兩位，唔該。</p>
              <p class="text-xs text-teal-700 font-mono font-medium">M4 goi1, jau5 mou5 wai2 aa3? Loeng5 wai2, m4 goi1.</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>请问有位子吗？两位，谢谢。
              </p>
              <p class="text-xs text-neutral-600">「有没有→<strong>有冇</strong>」「位子→<strong>位 wai2</strong>」（口語は第2声に変調）。入店から注文まで呼びかけはすべて<strong>唔該</strong>。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('我要一杯凍檸茶，少甜走冰。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">定番カスタマイズ（少甜走冰）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">我要一杯凍檸茶，少甜走冰。</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Ngo5 jiu3 jat1 bui1 dung3 ning4 caa4, siu2 tim4 zau2 bing1.</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>我要一杯冰柠檬茶，少糖去冰。
              </p>
              <p class="text-xs text-neutral-600">「少糖→<strong>少甜</strong>（<strong>甜 tim4</strong> は -m 語尾！）」「去冰→<strong>走冰</strong>」。この一言で香港通っぽさが出ます。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('唔該，要一籠蝦餃同埋一籠燒賣。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">飲茶注文（同埋＝和・还有）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">唔該，要一籠蝦餃同埋一籠燒賣。</p>
              <p class="text-xs text-teal-700 font-mono font-medium">M4 goi1, jiu3 jat1 lung4 haa1 gaau2 tung4 maai4 jat1 lung4 siu1 maai2.</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>劳驾，要一笼虾饺和一笼烧卖。
              </p>
              <p class="text-xs text-neutral-600">超頻出の接続語<strong>同埋（tung4 maai4）</strong>で複数注文。点心の「燒賣」は口語変調で <strong>siu1 maai2</strong>。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('呢個餐跟熱奶茶，轉凍飲加三蚊。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">茶餐廳ルール（跟 / 轉 / 凍飲）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">呢個餐跟熱奶茶，轉凍飲加三蚊。</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Ni1 go3 caan1 gan1 jit6 naai5 caa4, zyun3 dung3 jam2 gaa1 saam1 man1.</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>这个套餐配热奶茶，换冷饮加三块钱。
              </p>
              <p class="text-xs text-neutral-600">セットに「付く」は <strong>跟 gan1</strong>、「変更」は <strong>轉 zyun3</strong>。アイス変更＋数ドルは茶餐廳の定番システムです。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('呢間啲點心好好食，又平又抵食！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">食レポ（好食 / 平 / 抵食）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">呢間啲點心好好食，又平又抵食！</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Ni1 gaan1 di1 dim2 sam1 hou2 hou2 sik6, jau6 peng4 jau6 dai2 sik6!</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>这家店的点心很好吃，又便宜又划算！
              </p>
              <p class="text-xs text-neutral-600">「好吃→<strong>好食</strong>」「便宜→<strong>平 peng4</strong>」「划算→<strong>抵 dai2</strong>」。お店を数える量詞は <strong>間 gaan1</strong>。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('唔該，埋單！收唔收八達通呀？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">お会計（埋單 / 八達通）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">唔該，埋單！收唔收八達通呀？</p>
              <p class="text-xs text-teal-700 font-mono font-medium">M4 goi1, maai4 daan1! Sau1 m4 sau1 baat3 daat6 tung1 aa3?</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>劳驾，买单！收不收八达通啊？
              </p>
              <p class="text-xs text-neutral-600">普通話の「买单」は広東語 <strong>埋單</strong> が語源。「八達通」は<strong>八（-t）＋達（-t）</strong>の入声2連発！</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Tap Board & Customization Rules -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="layout-grid" class="w-5 h-5 text-teal-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. タップ発音ボード：茶餐廳・飲茶の頻出メニュー＆カスタマイズ</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-5 sm:p-6 shadow-sm space-y-5">
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              <button onclick="speak('凍檸茶')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">凍檸茶</span>
                <span class="block text-[11px] font-mono text-teal-700">dung3 ning4 caa4</span>
                <span class="block text-[10px] text-neutral-500">アイスレモンティー</span>
              </button>
              <button onclick="speak('熱奶茶')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">熱奶茶</span>
                <span class="block text-[11px] font-mono text-teal-700">jit6 naai5 caa4</span>
                <span class="block text-[10px] text-neutral-500">ホットミルクティー</span>
              </button>
              <button onclick="speak('鴛鴦')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">鴛鴦</span>
                <span class="block text-[11px] font-mono text-teal-700">jyun1 joeng1</span>
                <span class="block text-[10px] text-neutral-500">珈琲×紅茶ミックス</span>
              </button>
              <button onclick="speak('菠蘿油')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">菠蘿油</span>
                <span class="block text-[11px] font-mono text-teal-700">bo1 lo4 jau4</span>
                <span class="block text-[10px] text-neutral-500">バター挟みパイナップルパン</span>
              </button>
              <button onclick="speak('蝦餃')" class="hover-lift p-3 rounded-xl bg-amber-50/50 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">蝦餃</span>
                <span class="block text-[11px] font-mono text-amber-800">haa1 gaau2</span>
                <span class="block text-[10px] text-neutral-500">エビ蒸し餃子</span>
              </button>
              <button onclick="speak('燒賣')" class="hover-lift p-3 rounded-xl bg-amber-50/50 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">燒賣</span>
                <span class="block text-[11px] font-mono text-amber-800">siu1 maai2</span>
                <span class="block text-[10px] text-neutral-500">シューマイ</span>
              </button>
              <button onclick="speak('叉燒包')" class="hover-lift p-3 rounded-xl bg-amber-50/50 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">叉燒包</span>
                <span class="block text-[11px] font-mono text-amber-800">caa1 siu1 baau1</span>
                <span class="block text-[10px] text-neutral-500">チャーシューまん</span>
              </button>
              <button onclick="speak('蛋撻')" class="hover-lift p-3 rounded-xl bg-amber-50/50 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">蛋撻</span>
                <span class="block text-[11px] font-mono text-amber-800">daan6 taat3 (-t)</span>
                <span class="block text-[10px] text-neutral-500">エッグタルト</span>
              </button>
              <button onclick="speak('走冰')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">走冰</span>
                <span class="block text-[11px] font-mono text-teal-700">zau2 bing1</span>
                <span class="block text-[10px] text-neutral-500">氷抜き（＝去冰）</span>
              </button>
              <button onclick="speak('少甜')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">少甜</span>
                <span class="block text-[11px] font-mono text-teal-700">siu2 tim4 (-m)</span>
                <span class="block text-[10px] text-neutral-500">甘さ控えめ</span>
              </button>
              <button onclick="speak('走青')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">走青</span>
                <span class="block text-[11px] font-mono text-teal-700">zau2 ceng1</span>
                <span class="block text-[10px] text-neutral-500">ネギ抜き</span>
              </button>
              <button onclick="speak('多奶')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">多奶</span>
                <span class="block text-[11px] font-mono text-teal-700">do1 naai5</span>
                <span class="block text-[10px] text-neutral-500">ミルク多め</span>
              </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div class="border-l-2 border-teal-600 pl-4 space-y-1">
                <h4 class="font-bold text-neutral-900">① 「走（〜抜き）」「少（控えめ）」「多（多め）」</h4>
                <p class="text-neutral-600 text-xs leading-relaxed">
                  普通話の「不要〜 / 去〜」は、飲食店では <strong>走 zau2</strong>（<code class="bg-neutral-100 px-1 rounded">走甜</code> 無糖、<code class="bg-neutral-100 px-1 rounded">走青</code> ネギ抜き、<code class="bg-neutral-100 px-1 rounded">走冰</code> 氷抜き）が定番。なお「氷抜き」は <code class="bg-neutral-100 px-1 rounded">飛冰 fei1 bing1</code> と言う人もいます。迷ったら普通話に近い <code class="bg-neutral-100 px-1 rounded">唔要</code> でも通じます！
                </p>
              </div>
              <div class="border-l-2 border-neutral-900 pl-4 space-y-1">
                <h4 class="font-bold text-neutral-900">② 「飲茶」のお茶サイン：叩茶禮</h4>
                <p class="text-neutral-600 text-xs leading-relaxed">
                  飲茶でお茶をついでもらった時、会話中なら口で言う代わりに<strong>人差し指と中指でテーブルを軽くトントン叩く</strong>のが香港定番の「唔該（ありがとう）」の合図です。また、お湯がなくなったら<strong>急須のフタを少しずらして置く</strong>と店員が足してくれます。
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 3: Mini Dialogue -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-teal-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践ミニ会話：香港の茶餐廳でランチ注文〜お会計</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            <div onclick="speak('幾位呀？呢邊坐啦！')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">店員</span>
                <p class="text-xl font-semibold text-teal-800">幾位呀？呢邊坐啦！</p>
                <p class="text-xs font-mono text-neutral-600">Gei2 wai2 aa3? Ni1 bin1 co5 laa1!</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：几位？这边坐吧！</p>
              </div>
            </div>

            <div onclick="speak('兩位，唔該。我想叫一碟乾炒牛河，同埋一杯凍檸茶，少甜走冰。')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた（「叫」＝注文する、「乾炒牛河」の「河」は口語で ho2）</span>
                <p class="text-xl font-semibold text-teal-800">兩位，唔該。我想叫一碟乾炒牛河，同埋一杯凍檸茶，少甜走冰。</p>
                <p class="text-xs font-mono text-neutral-600">Loeng5 wai2, m4 goi1. Ngo5 soeng2 giu3 jat1 dip6 gon1 caau2 ngau4 ho2, tung4 maai4 jat1 bui1 dung3 ning4 caa4, siu2 tim4 zau2 bing1.</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：两位，谢谢。我想点一盘干炒牛河，和一杯冰柠檬茶，少糖去冰。</p>
              </div>
            </div>

            <div onclick="speak('好呀！凍飲加三蚊。仲要唔要其他嘢？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">店員（「仲」＝还/ほかに、「嘢」＝东西）</span>
                <p class="text-xl font-semibold text-teal-800">好呀！凍飲加三蚊。仲要唔要其他嘢？</p>
                <p class="text-xs font-mono text-neutral-600">Hou2 aa3! Dung3 jam2 gaa1 saam1 man1. Zung6 jiu3 m4 jiu3 kei4 taa1 je5?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：好啊！冷饮加三块。还要不要其他东西？</p>
              </div>
            </div>

            <div onclick="speak('唔使啦！係喎，碟牛河可唔可以少油走蔥呀？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた（「少油走蔥」＝油少なめ・ネギ抜き！）</span>
                <p class="text-xl font-semibold text-teal-800">唔使啦！係喎，碟牛河可唔可以少油走蔥呀？</p>
                <p class="text-xs font-mono text-neutral-600">M4 sai2 laa1! Hai6 wo3, dip6 ngau4 ho2 ho2 m4 ho2 ji5 siu2 jau4 zau2 cung1 aa3?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：不用了！对了，这盘牛河能不能少油去葱？</p>
              </div>
            </div>

            <div onclick="speak('唔該，埋單！收唔收八達通呀？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた（食後のお会計）</span>
                <p class="text-xl font-semibold text-teal-800">唔該，埋單！收唔收八達通呀？</p>
                <p class="text-xs font-mono text-neutral-600">M4 goi1, maai4 daan1! Sau1 m4 sau1 baat3 daat6 tung1 aa3?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：劳驾，买单！收不收八达通啊？</p>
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
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. 「走」のカスタマイズ</span>
            <p class="font-medium text-neutral-900">冷たい飲み物を「氷抜き（普通話：去冰）」にしたい時の注文はどっち？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 走冰 (zau2 bing1) が「氷抜き」です。無糖にしたい時は 走甜 (zau2 tim4) と言います。', '不正解！ 走甜 (zau2 tim4) は「無糖（砂糖抜き）」の意味です。', '走冰')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">A. 走冰 (zau2 bing1)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 走冰 (zau2 bing1) が「氷抜き」です。無糖にしたい時は 走甜 (zau2 tim4) と言います。', '不正解！ 走甜 (zau2 tim4) は「無糖（砂糖抜き）」の意味です。', '走冰')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">B. 走甜 (zau2 tim4)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 接続語「和 / 还有」の変換</span>
            <p class="font-medium text-neutral-900">普通話「一笼虾饺和一笼烧卖」の「和」にあたる超頻出表現はどっち？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(2, 0, 0, '正解！ 同埋 (tung4 maai4) は日常会話で「〜と〜」をつなぐ超頻出語です。', '不正解！ 仲係 (zung6 hai6) は普通話の「还是（依然として〜だ）」という意味です。', '一籠蝦餃同埋一籠燒賣')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">A. 同埋 (tung4 maai4)</button>
              <button onclick="checkQuiz(2, 1, 0, '正解！ 同埋 (tung4 maai4) は日常会話で「〜と〜」をつなぐ超頻出語です。', '不正解！ 仲係 (zung6 hai6) は普通話の「还是（依然として〜だ）」という意味です。', '一籠蝦餃同埋一籠燒賣')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">B. 仲係 (zung6 hai6)</button>
            </div>
            <div id="q2-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. 穴埋め変換（划算 → ？）</span>
            <p class="font-medium text-neutral-900">「安くてコスパ最高！（又平又 [ ] 食！）」（dai2）の空欄1文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>呢間好好食，又平又</span>
              <span onclick="revealAnswer(3, '抵 (dai2)', '呢間好好食，又平又抵食！')" id="q3-slot" class="cursor-pointer border-b-2 border-dashed border-teal-600 px-3 py-0.5 text-teal-700 font-bold hover:bg-teal-50 transition">[ クリックして答えを表示 ]</span>
              <span>食！</span>
            </div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. タイピング変換（お会計！买单 → ？）</span>
            <p class="font-medium text-neutral-900">普通話「买单」の語源にもなった広東語2文字（maai4 daan1）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q4-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-teal-600 w-44 bg-white">
              <button onclick="checkInput(4, ['埋單', '埋单'], '唔該，埋單！')" class="bg-neutral-900 hover:bg-teal-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer">判定</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>
        </section>

        <!-- Section 5: Cantopop Special -->
        <section class="space-y-4 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 03 Cantopop • 歌詞の「喜歡」を口語では何と言う？
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. Beyond『喜歡你』で押さえる「喜歡 vs 鍾意」とそり舌音ゼロの感覚
            </h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="p-4 rounded-xl border-2 border-teal-200 bg-teal-50/40 space-y-1">
              <div class="flex justify-between items-start">
                <span class="font-bold text-lg text-teal-950">喜歡你，那雙眼動人，笑聲更迷人</span>
                <button onclick="speak('喜歡你，那雙眼動人，笑聲更迷人')" class="text-teal-700 hover:text-teal-800 p-1 cursor-pointer">
                  <i data-lucide="volume-2" class="w-4 h-4"></i>
                </button>
              </div>
              <p class="text-teal-700 font-mono text-xs font-medium">Hei2 fun1 nei5, naa5 soeng1 ngaan5 dung6 jan4, siu3 sing1 gang3 mai4 jan4</p>
              <p class="text-neutral-700 text-xs sm:text-sm font-medium">君が好きだ、その瞳が心を揺さぶり、笑い声がさらに惹きつける</p>
              <p class="text-[11px] text-neutral-400 pt-1">出典：Beyond『喜歡你』（1988）</p>
            </div>
            <p class="text-xs text-neutral-600 leading-relaxed">
              <strong>【書面語→口語の切り替え練習！】</strong>この名曲では歌詞なので書面語の <strong>喜歡（hei2 fun1）</strong> や <strong>那（naa5）</strong> が使われていますが、実際の会話で「このお店が好き！」「蝦餃が好き！」と言う時は <strong>鍾意（zung1 ji3）</strong> と <strong>嗰（go2）</strong> を使います（例：<code class="bg-neutral-100 px-1 rounded">我好鍾意食蝦餃！</code>）。また、普通話でそり舌の <code class="bg-neutral-100 px-1 rounded">shuāng</code>（雙）が広東語では舌を巻かない <code class="bg-neutral-100 px-1 rounded">soeng1</code> になる点も音でチェックしてみてください。（※歌詞全文は「Beyond 喜歡你 歌詞」で検索してご確認ください）
            </p>
          </div>
        </section>

      </main>
    `;
  }
};
