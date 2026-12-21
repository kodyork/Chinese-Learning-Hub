const yue06Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-teal-950/35 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-teal-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-teal-950/50 px-3 py-1 rounded-full border border-teal-900/50">
            <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
            <span>Cantonese Day 06 (Week 1 • Day 6)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 06: 感情・リアクション・終助詞（啦 / 呀 / 喎 / 㗎 / 囉 / 咩 / 啫）
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="arrow-left-right" class="w-4 h-4 text-teal-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-teal-300 font-semibold">Mandarin → Cantonese Fast-Track:</strong>
              <span class="ml-1 text-neutral-300">
                普通話で「啊・吧・呢・吗・嘛」が文の空気を作るように、広東語らしさの正体は文末の終助詞です。種類は多いですが、まずコア5つ（<strong class="text-white">呀・啦・喎・㗎・囉</strong>）を普通話と1対1で結びつけ、さらに <strong class="text-white">㗎＝嘅＋呀</strong> の合体ルールを知れば一気に「生きた香港口語」になります。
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
            <div onclick="speak('好呀！我哋而家就去啦！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">同意・誘い（呀 aa3 / 啦 laa1）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">好呀！我哋而家就去啦！</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Hou2 aa3! Ngo5 dei6 ji4 gaa1 zau6 heoi3 laa1!</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>好啊！我们现在就去吧！
              </p>
              <p class="text-xs text-neutral-600">やわらげの <strong>呀（aa3）</strong> と、促し・勧誘の <strong>啦（laa1・高平1声）</strong>。まずこの2つを普通話の「啊・吧」と同じ感覚で使います。</p>
            </div>

            <!-- Card 2 -->
            <div onclick="speak('真係㗎？你好犀利喎！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">驚き・称賛（㗎 gaa3 / 喎 wo3）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">真係㗎？你好犀利喎！</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Zan1 hai6 gaa3? Nei5 hou2 sai1 lei6 wo3!</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>真的吗？你好厉害哦！
              </p>
              <p class="text-xs text-neutral-600"><strong>㗎（gaa3）＝ 嘅＋呀</strong>（＝的啊）。「すごい！」は普通話の「厉害」にあたる <strong>犀利（sai1 lei6）</strong> ＋ 気づきの <strong>喎（wo3）</strong>。</p>
            </div>

            <!-- Card 3 -->
            <div onclick="speak('唔緊要啦，得閒再約囉！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">気遣い・納得（囉 lo1）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">唔緊要啦，得閒再約囉！</p>
              <p class="text-xs text-teal-700 font-mono font-medium">M4 gan2 jiu3 laa1, dak1 haan4 zoi3 joek3 lo1!</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>没关系啦，有空再约咯！
              </p>
              <p class="text-xs text-neutral-600">「没关系→<strong>唔緊要</strong>」。文末の <strong>囉（lo1）</strong> は「じゃあそうしよう／当然そうだね」のあっさりした締め（＝咯・呗）。</p>
            </div>

            <!-- Card 4 -->
            <div onclick="speak('呢度啲嘢幾好食喎！不過貴咗啲啫。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">再発見＆控えめ（喎 wo3 / 啫 ze1）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">呢度啲嘢幾好食喎！不過貴咗啲啫。</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Ni1 dou6 di1 je5 gei2 hou2 sik6 wo3! Bat1 gwo3 gwai3 zo2 di1 ze1.</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>这里的东西挺好吃的嘛！不过贵了一点而已。
              </p>
              <p class="text-xs text-neutral-600"><strong>啫（ze1）</strong> は普通話の「而已／罢了」（〜だけだよ）に相当し、ツッコミや値段への不満を柔らかくしてくれます。</p>
            </div>

            <!-- Card 5 -->
            <div onclick="speak('今日好攰呀，我想早啲返屋企休息喇。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">疲れ・変化完了（攰 / 喇 laa3）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">今日好攰呀，我想早啲返屋企休息喇。</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Gam1 jat6 hou2 gui6 aa3, ngo5 soeng2 zou2 di1 faan1 uk1 kei2 jau1 sik1 laa3.</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>今天好累啊，我想早点回家休息了。
              </p>
              <p class="text-xs text-neutral-600">「累→<strong>攰 gui6</strong>」「回家→<strong>返屋企</strong>」。文末の <strong>喇（laa3・中平3声）</strong> は変化・完了の「〜したよ／〜だね（了）」。</p>
            </div>

            <!-- Card 6 -->
            <div onclick="speak('係咩？原來係咁㗎！唔該晒你話我知喎。')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">相づち3連発（係咩 / 原來係咁㗎）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-lg font-bold text-neutral-900">係咩？原來係咁㗎！唔該晒你話我知喎。</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Hai6 me1? Jyun4 loi4 hai6 gam2 gaa3! M4 goi1 saai3 nei5 waa6 ngo5 zi1 wo3.</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>是吗？原来是这样的啊！谢谢你告诉我哦。
              </p>
              <p class="text-xs text-neutral-600">意外さの <strong>咩（me1）</strong>、「告诉→<strong>話…知（waa6 … zi1）</strong>」、「如此→<strong>咁（gam2）</strong>」。この相づちだけで会話が弾みます。</p>
            </div>
          </div>
        </section>

        <!-- Section 2: Tap Board & Nuance Matrix -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="smile" class="w-5 h-5 text-teal-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. タップ発音ボード：終助詞の聞き分け ＆ 感情ワード</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-5 sm:p-6 shadow-sm space-y-5">
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              <button onclick="speak('好呀！')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">好呀！</span>
                <span class="block text-[11px] font-mono text-teal-700">hou2 aa3</span>
                <span class="block text-[10px] text-neutral-500">やわらげ・同意（啊）</span>
              </button>
              <button onclick="speak('係呀？')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">係呀？</span>
                <span class="block text-[11px] font-mono text-teal-700">hai6 aa4 (↑)</span>
                <span class="block text-[10px] text-neutral-500">聞き返し（是吗？）</span>
              </button>
              <button onclick="speak('快啲啦！')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">快啲啦！</span>
                <span class="block text-[11px] font-mono text-teal-700">faai3 di1 laa1</span>
                <span class="block text-[10px] text-neutral-500">促し・誘い（吧／啦）</span>
              </button>
              <button onclick="speak('我走喇！')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">我走喇！</span>
                <span class="block text-[11px] font-mono text-teal-700">ngo5 zau2 laa3</span>
                <span class="block text-[10px] text-neutral-500">変化・完了（了）</span>
              </button>
              <button onclick="speak('好平喎！')" class="hover-lift p-3 rounded-xl bg-amber-50/60 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">好平喎！</span>
                <span class="block text-[11px] font-mono text-amber-800">hou2 peng4 wo3</span>
                <span class="block text-[10px] text-neutral-500">気づき・意外（哦！）</span>
              </button>
              <button onclick="speak('係㗎！')" class="hover-lift p-3 rounded-xl bg-amber-50/60 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">係㗎！</span>
                <span class="block text-[11px] font-mono text-amber-800">hai6 gaa3</span>
                <span class="block text-[10px] text-neutral-500">嘅＋呀（是的啊）</span>
              </button>
              <button onclick="speak('行囉！')" class="hover-lift p-3 rounded-xl bg-amber-50/60 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">行囉！</span>
                <span class="block text-[11px] font-mono text-amber-800">haang4 lo1</span>
                <span class="block text-[10px] text-neutral-500">当然・納得（咯／呗）</span>
              </button>
              <button onclick="speak('係咩？')" class="hover-lift p-3 rounded-xl bg-amber-50/60 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">係咩？</span>
                <span class="block text-[11px] font-mono text-amber-800">hai6 me1</span>
                <span class="block text-[10px] text-neutral-500">驚き疑問（真的吗？）</span>
              </button>
              <button onclick="speak('十蚊啫！')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">十蚊啫！</span>
                <span class="block text-[11px] font-mono text-teal-700">sap6 man1 ze1</span>
                <span class="block text-[10px] text-neutral-500">〜だけ（而已）</span>
              </button>
              <button onclick="speak('好開心！')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">好開心！</span>
                <span class="block text-[11px] font-mono text-teal-700">hou2 hoi1 sam1</span>
                <span class="block text-[10px] text-neutral-500">嬉しい（-m 語尾）</span>
              </button>
              <button onclick="speak('好嬲呀！')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">好嬲呀！</span>
                <span class="block text-[11px] font-mono text-teal-700">hou2 nau1 aa3</span>
                <span class="block text-[10px] text-neutral-500">怒った！（生氣）</span>
              </button>
              <button onclick="speak('唔緊要！')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">唔緊要！</span>
                <span class="block text-[11px] font-mono text-teal-700">m4 gan2 jiu3</span>
                <span class="block text-[10px] text-neutral-500">気にしないで（沒關係）</span>
              </button>
            </div>

            <div class="bg-neutral-50 border border-neutral-200 rounded-xl p-3.5 text-xs text-neutral-700 flex flex-wrap gap-x-5 gap-y-1.5">
              <span><strong>好正</strong> <code class="font-mono text-teal-700">hou2 zeng3</code>（最高・激うま）</span>
              <span><strong>好犀利</strong> <code class="font-mono text-teal-700">hou2 sai1 lei6</code>（すごい）</span>
              <span><strong>好驚</strong> <code class="font-mono text-teal-700">hou2 geng1</code>（怖い・怕）</span>
              <span><strong>好攰</strong> <code class="font-mono text-teal-700">hou2 gui6</code>（疲れた・累）</span>
              <span class="text-neutral-400">|</span>
              <span><strong>冇所謂</strong> <code class="font-mono text-teal-700">mou5 so2 wai6</code>（どっちでもいい）</span>
              <span><strong>冇錯</strong> <code class="font-mono text-teal-700">mou5 co3</code>（その通り）</span>
              <span><strong>搞錯呀</strong> <code class="font-mono text-teal-700">gaau2 co3 aa3</code>（嘘でしょ／ひどいな）</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div class="border-l-2 border-teal-600 pl-4 space-y-1">
                <h4 class="font-bold text-neutral-900">① 声調ひとつでニュアンスが反転する！</h4>
                <p class="text-neutral-600 text-xs leading-relaxed">
                  同じ漢字でも声調で意味が変わります。<strong>aa3</strong>（穏やかな相づち：<code class="bg-neutral-100 px-1 rounded">好呀</code>）vs <strong>aa4</strong>（上昇の聞き返し：<code class="bg-neutral-100 px-1 rounded">係呀？</code>）。<strong>laa1</strong>（誘い・促し）vs <strong>laa3</strong>（完了・変化：<code class="bg-neutral-100 px-1 rounded">喇</code>）。<strong>wo3</strong>（自分の気づき）vs <strong>wo5</strong>（伝聞：<code class="bg-neutral-100 px-1 rounded">聽日落雨喎</code> 明日雨らしいよ）。
                </p>
              </div>
              <div class="border-l-2 border-neutral-900 pl-4 space-y-1">
                <h4 class="font-bold text-neutral-900">② 「㗎 gaa3」の正体 ＆ 2個重ねテクニック</h4>
                <p class="text-neutral-600 text-xs leading-relaxed">
                  <strong>㗎（gaa3）</strong> は <strong>嘅（ge3）＋ 呀（aa3）</strong> が縮まった形です。普通話の「是这样的啊！」→ <code class="bg-neutral-100 px-1 rounded">係咁㗎！</code> と対応します。さらに会話では終助詞を2つ重ねてニュアンスを盛るのも定番：<code class="bg-neutral-100 px-1 rounded">得㗎喇</code>（dak1 gaa3 laa3＝もう大丈夫！）、<code class="bg-neutral-100 px-1 rounded">係㗎囉</code>（hai6 gaa3 lo1＝そりゃそうだよ！）。
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 3: Mini Dialogue -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="message-square" class="w-5 h-5 text-teal-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 実践ミニ会話：香港の友達とカフェで近況トーク（終助詞フル活用！）</h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            <div onclick="speak('喂，好耐冇見！你近排點呀？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">地元の友人（好耐＝好久 ／ 近排＝最近）</span>
                <p class="text-xl font-semibold text-teal-800">喂，好耐冇見！你近排點呀？</p>
                <p class="text-xs font-mono text-neutral-600">Wai3, hou2 noi6 mou5 gin3! Nei5 gan6 paai4 dim2 aa3?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：喂，好久不见！你最近怎么样啊？</p>
              </div>
            </div>

            <div onclick="speak('好耐冇見呀！呢排返工好忙好攰呀，你呢？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた（呀＝親しみ・やわらげ）</span>
                <p class="text-xl font-semibold text-teal-800">好耐冇見呀！呢排返工好忙好攰呀，你呢？</p>
                <p class="text-xs font-mono text-neutral-600">Hou2 noi6 mou5 gin3 aa3! Ni1 paai4 faan1 gung1 hou2 mong4 hou2 gui6 aa3, nei5 ne1?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：好久不见啊！最近上班好忙好累啊，你呢？</p>
              </div>
            </div>

            <div onclick="speak('我上星期去咗日本旅行喎！啲拉麵好正呀，又唔係好貴。')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">地元の友人（喎＝報告・プチ自慢 ／ 好正＝最高・激うま）</span>
                <p class="text-xl font-semibold text-teal-800">我上星期去咗日本旅行喎！啲拉麵好正呀，又唔係好貴。</p>
                <p class="text-xs font-mono text-neutral-600">Ngo5 soeng6 sing1 kei4 heoi3 zo2 jat6 bun2 leoi5 hang4 wo3! Di1 laa1 min6 hou2 zeng3 aa3, jau6 m4 hai6 hou2 gwai3.</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：我上星期去了日本旅游哦！那里的拉面超赞啊，而且也不是很贵。</p>
              </div>
            </div>

            <div onclick="speak('係咩？真係㗎！你去咗幾多日呀？我好羨慕喎！')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた（係咩 → 真係㗎 → 喎 の黄金リアクション）</span>
                <p class="text-xl font-semibold text-teal-800">係咩？真係㗎！你去咗幾多日呀？我好羨慕喎！</p>
                <p class="text-xs font-mono text-neutral-600">Hai6 me1? Zan1 hai6 gaa3! Nei5 heoi3 zo2 gei2 do1 jat6 aa3? Ngo5 hou2 sin6 mou6 wo3!</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：真的吗？！真的啊！你去了几天啊？我好羡慕哦！</p>
              </div>
            </div>

            <div onclick="speak('五日啫！下個月得閒我哋一齊去飲茶囉！')" class="p-5 hover:bg-neutral-50/40 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">地元の友人（啫＝5日だけ ／ 囉＝じゃあ〜しようよ）</span>
                <p class="text-xl font-semibold text-teal-800">五日啫！下個月得閒我哋一齊去飲茶囉！</p>
                <p class="text-xs font-mono text-neutral-600">Ng5 jat6 ze1! Haa6 go3 jyut6 dak1 haan4 ngo5 dei6 jat1 cai4 heoi3 jam2 caa4 lo1!</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：才五天而已！下个月有空我们一起去喝茶咯！</p>
              </div>
            </div>

            <div onclick="speak('好呀！咁一言為定啦，我到時話你知喎！')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた（啦＝約束の締め ／ 話你知＝告诉你）</span>
                <p class="text-xl font-semibold text-teal-800">好呀！咁一言為定啦，我到時話你知喎！</p>
                <p class="text-xs font-mono text-neutral-600">Hou2 aa3! Gam2 jat1 jin4 wai4 ding6 laa1, ngo5 dou3 si4 waa6 nei5 zi1 wo3!</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：好啊！那就一言为定啦，我到时候告诉你哦！</p>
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
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. 終助詞「㗎 (gaa3)」の正体</span>
            <p class="font-medium text-neutral-900">普通話の「真的啊！／〜的啊」にあたる超頻出の終助詞 <strong>㗎 (gaa3)</strong> は、どの2文字が合体してできた？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 0, '正解！ 嘅 (ge3) ＋ 呀 (aa3) ＝ 㗎 (gaa3)。普通話の「的＋啊」と構造がまったく同じです！', '不正解！ 嘅 (ge3) ＋ 呀 (aa3) ＝ 㗎 (gaa3) です。喺 (hai2) は「在（〜にいる）」の意味。', '真係㗎？')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">A. 嘅 ＋ 呀 (ge3 + aa3)</button>
              <button onclick="checkQuiz(1, 1, 0, '正解！ 嘅 (ge3) ＋ 呀 (aa3) ＝ 㗎 (gaa3)。普通話の「的＋啊」と構造がまったく同じです！', '不正解！ 嘅 (ge3) ＋ 呀 (aa3) ＝ 㗎 (gaa3) です。喺 (hai2) は「在（〜にいる）」の意味。', '真係㗎？')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">B. 喺 ＋ 呀 (hai2 + aa3)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. 「啦 laa1」vs「喇 laa3」の声調</span>
            <p class="font-medium text-neutral-900">「もう帰るね（普通話：我回家了）」の状態変化・完了を表す文末はどっち？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(2, 0, 0, '正解！ 喇 (laa3・中平3声) は「〜した・〜になった（了）」。啦 (laa1・高平1声) は誘いや促し（吧）です！', '不正解！ 高平1声の 啦 (laa1) は「〜しようよ・〜しなよ」の促し。変化・完了は中平3声の 喇 (laa3) を使います。', '我返屋企喇')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">A. 我返屋企喇 (laa3)</button>
              <button onclick="checkQuiz(2, 1, 0, '正解！ 喇 (laa3・中平3声) は「〜した・〜になった（了）」。啦 (laa1・高平1声) は誘いや促し（吧）です！', '不正解！ 高平1声の 啦 (laa1) は「〜しようよ・〜しなよ」の促し。変化・完了は中平3声の 喇 (laa3) を使います。', '我返屋企喇')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">B. 我返屋企啦 (laa1)</button>
            </div>
            <div id="q2-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q3 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. 穴埋め変換（才五天而已 → 五日 [ ]！）</span>
            <p class="font-medium text-neutral-900">「たった5日だけだよ！（五日 [ ]！）」（ze1）の空欄1文字は？（タップで表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>五日</span>
              <span onclick="revealAnswer(3, '啫 (ze1)', '五日啫！')" id="q3-slot" class="cursor-pointer border-b-2 border-dashed border-teal-600 px-3 py-0.5 text-teal-700 font-bold hover:bg-teal-50 transition">[ クリックして答えを表示 ]</span>
              <span>！</span>
            </div>
          </div>

          <!-- Q4 -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. タイピング変換（没关系 → ？）</span>
            <p class="font-medium text-neutral-900">「大丈夫・気にしないで（普通話：没关系）」にあたる広東語3文字（m4 gan2 jiu3）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <input type="text" id="q4-input" placeholder="漢字3文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-teal-600 w-44 bg-white">
              <button onclick="checkInput(4, ['唔緊要', '唔紧要'], '唔緊要啦！')" class="bg-neutral-900 hover:bg-teal-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer shrink-0">判定</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>
        </section>

        <!-- Section 5: Cantopop Special -->
        <section class="space-y-4 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 06 Cantopop • 歌詞の「吧・很・怕」を香港口語に訳し替える！
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 陳奕迅（Eason Chan）『浮誇』で体感する「書面語の終助詞 vs 口語の終助詞」
            </h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="p-4 rounded-xl border-2 border-teal-200 bg-teal-50/40 space-y-1">
              <div class="flex justify-between items-start">
                <span class="font-bold text-lg text-teal-950">你當我是浮誇吧，誇張只因我很怕</span>
                <button onclick="speak('你當我是浮誇吧，誇張只因我很怕')" class="text-teal-700 hover:text-teal-800 p-1 cursor-pointer">
                  <i data-lucide="volume-2" class="w-4 h-4"></i>
                </button>
              </div>
              <p class="text-teal-700 font-mono text-xs font-medium">Nei5 dong3 ngo5 si6 fau4 kwaa1 baa6, kwaa1 zoeng1 zi2 jan1 ngo5 han2 paa3</p>
              <p class="text-neutral-700 text-xs sm:text-sm font-medium">私を大げさだと思えばいい、誇張するのはただすごく怖いから</p>
              <p class="text-[11px] text-neutral-400 pt-1">出典：陳奕迅『浮誇』（2005／作詞：黃偉文・作曲：C.Y. Kong）</p>
            </div>
            <p class="text-xs text-neutral-600 leading-relaxed">
              <strong>【歌詞→日常会話に変換してみよう！】</strong>このサビをそのまま香港のカフェで友だちに喋るなら、書面語の <strong>當我是〜吧</strong> → 口語の <strong>當我係〜啦（または 囉）</strong>、<strong>我很怕（ngo5 han2 paa3）</strong> → 口語の <strong>我好驚（ngo5 hou2 geng1）</strong> に丸ごと差し替わります。お気に入りの歌を「頭の中で口語に吹き替え」てみると、終助詞の感覚が最速で定着します！（※歌詞全文は「陳奕迅 浮誇 歌詞」で検索してご確認ください）
            </p>
          </div>
        </section>

      </main>
    `;
  }
};
