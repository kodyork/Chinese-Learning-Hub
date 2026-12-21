const yue07Data = {
  render: function() {
    return `
      <!-- Hero Section -->
      <section class="bg-neutral-950 text-white py-12 px-4 border-b border-neutral-800 relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-teal-950/35 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-4xl mx-auto relative z-10">
          <div class="inline-flex items-center space-x-2 text-teal-400 text-xs font-semibold tracking-wider uppercase mb-3 bg-teal-950/50 px-3 py-1 rounded-full border border-teal-900/50">
            <i data-lucide="trophy" class="w-3.5 h-3.5"></i>
            <span>Cantonese Day 07 (Week 1 Finale • Day 7)</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-neutral-100">
            Day 07: Week 1 総復習 ＆ 香港1日旅行フルシミュレーション
          </h2>
          <div class="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex items-start space-x-3 text-xs text-neutral-300 backdrop-blur-sm">
            <i data-lucide="arrow-left-right" class="w-4 h-4 text-teal-400 shrink-0 mt-0.5"></i>
            <div>
              <strong class="text-teal-300 font-semibold">Week 1 Finish Line:</strong>
              <span class="ml-1 text-neutral-300">
                Day 1〜6 で積み上げた「置換語彙・語順差・入声＆-m語尾・終助詞」を、香港の朝・昼・午後・夜の1日シミュレーションで総動員します。仕上げに下の <strong class="text-white">普通話ヒント：OFF</strong> ボタンを押して、自力で聞き取り＆変換テスト全8問に挑戦してみてください！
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

        <!-- Section 1: Week 1 Cheat Sheet (6 Cards) -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="zap" class="w-5 h-5 text-teal-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">1. Week 1 総復習チートシート（Day 01〜06 各1文まとめ）</h3>
            </div>
            <span class="text-xs text-teal-700 font-semibold bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">Tap to Listen</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- D1 Review -->
            <div onclick="speak('早晨！我係日本人，而家喺東京返工，唔識講太多廣東話，多謝晒！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">Day 01：挨拶・係/喺・唔識・多謝</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-base font-bold text-neutral-900">早晨！我係日本人，而家喺東京返工，唔識講太多廣東話，多謝晒！</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Zou2 san4! Ngo5 hai6 jat6 bun2 jan4, ji4 gaa1 hai2 dung1 ging1 faan1 gung1, m4 sik1 gong2 taai3 do1 gwong2 dung1 waa2, do1 ze6 saai3!</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>早上好！我是日本人，现在在东京上班，不太会说广东话，谢谢！
              </p>
            </div>

            <!-- D2 Review -->
            <div onclick="speak('聽日八點三個字見！呢杯廿五個半，畀三十蚊你，唔使找啦！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">Day 02：廿・蚊・個半・字・畀+モノ+人</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-base font-bold text-neutral-900">聽日八點三個字見！呢杯廿五個半，畀三十蚊你，唔使找啦！</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Ting1 jat6 baat3 dim2 saam1 go3 zi6 gin3! Ni1 bui1 jaa6 ng5 go3 bun3, bei2 saam1 sap6 man1 nei5, m4 sai2 zaau2 laa1!</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>明天八点十五分见！这杯二十五块五，给你三十块，不用找了！
              </p>
            </div>

            <!-- D3 Review -->
            <div onclick="speak('一籠蝦餃同埋凍檸茶少甜走冰，又平又抵食，唔該埋單！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">Day 03：走冰・少甜・同埋・抵食・埋單</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-base font-bold text-neutral-900">一籠蝦餃同埋凍檸茶少甜走冰，又平又抵食，唔該埋單！</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Jat1 lung4 haa1 gaau2 tung4 maai4 dung3 ning4 caa4 siu2 tim4 zau2 bing1, jau6 peng4 jau6 dai2 sik6, m4 goi1 maai4 daan1!</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>一笼虾饺和冰柠檬茶少糖去冰，又便宜又划算，劳驾买单！
              </p>
            </div>

            <!-- D4 Review -->
            <div onclick="speak('地鐵站喺邊度？直行轉左搭兩個站，前面燈位有落唔該！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">Day 04：邊度・直行・轉左・有落</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-base font-bold text-neutral-900">地鐵站喺邊度？直行轉左搭兩個站，前面燈位有落唔該！</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Dei6 tit3 zaam6 hai2 bin1 dou6? Zik6 haang4 zyun3 zo2 daap3 loeng5 go3 zaam6, cin4 min6 dang1 wai2 jau5 lok6 m4 goi1!</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>地铁站在哪里？直走左转坐两站，前面红绿灯停一下谢谢！
              </p>
            </div>

            <!-- D5 Review -->
            <div onclick="speak('可唔可以試吓細碼？好啱身喎，平啲得唔得？碌卡定係現金？')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">Day 05：試吓・細碼・啱身・定係・碌卡</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-base font-bold text-neutral-900">可唔可以試吓細碼？好啱身喎，平啲得唔得？碌卡定係現金？</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Ho2 m4 ho2 ji5 si3 haa5 sai3 maa5? Hou2 ngaam1 san1 wo3, peng4 di1 dak1 m4 dak1? Luk1 kaa1 ding6 hai6 jin6 gam1?</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>能不能试一下小号？很合身哦，便宜点行吗？刷卡还是现金？
              </p>
            </div>

            <!-- D6 Review -->
            <div onclick="speak('係咩？原來係咁㗎！唔緊要啦，聽日得閒再約囉，我走先喇！')" class="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm hover:border-teal-400 hover:bg-teal-50/20 transition cursor-pointer space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">Day 06：終助詞フルセット（咩/㗎/啦/囉/喇）</span>
                <i data-lucide="volume-2" class="w-4 h-4 text-neutral-400"></i>
              </div>
              <p class="text-base font-bold text-neutral-900">係咩？原來係咁㗎！唔緊要啦，聽日得閒再約囉，我走先喇！</p>
              <p class="text-xs text-teal-700 font-mono font-medium">Hai6 me1? Jyun4 loi4 hai6 gam2 gaa3! M4 gan2 jiu3 laa1, ting1 jat6 dak1 haan4 zoi3 joek3 lo1, ngo5 zau2 sin1 laa3!</p>
              <p class="cmn-hint text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1">
                <strong>＝ 普通話：</strong>是吗？原来是这样啊！没关系啦，明天有空再约咯，我先走了！
              </p>
            </div>
          </div>
        </section>

        <!-- Section 2: Sound & Syntax Quick Diagnostic Board -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="layers" class="w-5 h-5 text-teal-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">2. 普通話話者が押さえるべき「12大・音韻＆語順トラップ」タップ確認</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl p-5 sm:p-6 shadow-sm space-y-5">
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              <button onclick="speak('係，喺')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">係 vs 喺</span>
                <span class="block text-[11px] font-mono text-teal-700">hai6 / hai2</span>
                <span class="block text-[10px] text-neutral-500">是(6声) / 在(2声)</span>
              </button>
              <button onclick="speak('星期一，星期日')" class="hover-lift p-3 rounded-xl bg-teal-50/70 border border-teal-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-teal-900">一 vs 日</span>
                <span class="block text-[11px] font-mono text-teal-700">jat1 / jat6</span>
                <span class="block text-[10px] text-neutral-500">1声 / 6声</span>
              </button>
              <button onclick="speak('直行，走冰')" class="hover-lift p-3 rounded-xl bg-amber-50/60 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">行 vs 走</span>
                <span class="block text-[11px] font-mono text-amber-800">haang4 / zau2</span>
                <span class="block text-[10px] text-neutral-500">歩く / 去る・抜き</span>
              </button>
              <button onclick="speak('銀行，行街')" class="hover-lift p-3 rounded-xl bg-amber-50/60 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">銀行 vs 行街</span>
                <span class="block text-[11px] font-mono text-amber-800">hong4 / haang4</span>
                <span class="block text-[10px] text-neutral-500">「行」の読み分け</span>
              </button>
              <button onclick="speak('一間舖，時間')" class="hover-lift p-3 rounded-xl bg-amber-50/60 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">一間 vs 時間</span>
                <span class="block text-[11px] font-mono text-amber-800">gaan1 / gaan3</span>
                <span class="block text-[10px] text-neutral-500">1声(軒) / 3声(間)</span>
              </button>
              <button onclick="speak('喜歡你，鍾意你')" class="hover-lift p-3 rounded-xl bg-amber-50/60 border border-amber-200 hover:border-amber-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">喜歡 vs 鍾意</span>
                <span class="block text-[11px] font-mono text-amber-800">書面 / 口語</span>
                <span class="block text-[10px] text-neutral-500">hei2 fun1 / zung1 ji3</span>
              </button>
              <button onclick="speak('畀本書我')" class="hover-lift p-3 rounded-xl bg-neutral-900 text-white border border-neutral-800 hover:border-teal-400 text-center cursor-pointer">
                <span class="block text-base font-bold">畀本書我</span>
                <span class="block text-[11px] font-mono text-teal-300">モノ → 人</span>
                <span class="block text-[10px] text-neutral-400">给我一本书</span>
              </button>
              <button onclick="speak('佢高過我')" class="hover-lift p-3 rounded-xl bg-neutral-900 text-white border border-neutral-800 hover:border-teal-400 text-center cursor-pointer">
                <span class="block text-base font-bold">佢高過我</span>
                <span class="block text-[11px] font-mono text-teal-300">形＋過＋B</span>
                <span class="block text-[10px] text-neutral-400">他比我高</span>
              </button>
              <button onclick="speak('你行先啦')" class="hover-lift p-3 rounded-xl bg-neutral-900 text-white border border-neutral-800 hover:border-teal-400 text-center cursor-pointer">
                <span class="block text-base font-bold">你行先啦</span>
                <span class="block text-[11px] font-mono text-teal-300">動詞＋先</span>
                <span class="block text-[10px] text-neutral-400">你先走吧</span>
              </button>
              <button onclick="speak('黑色白色')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">黑色白色</span>
                <span class="block text-[11px] font-mono text-teal-700">-k 入声4連</span>
                <span class="block text-[10px] text-neutral-500">hak1 sik1 baak6 sik1</span>
              </button>
              <button onclick="speak('三點幾飲茶')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">三點幾飲茶</span>
                <span class="block text-[11px] font-mono text-teal-700">-m 語尾3連</span>
                <span class="block text-[10px] text-neutral-500">saam1 dim2 gei2 jam2</span>
              </button>
              <button onclick="speak('唔該晒，多謝晒')" class="hover-lift p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-teal-500 text-center cursor-pointer">
                <span class="block text-base font-bold text-neutral-900">唔該 vs 多謝</span>
                <span class="block text-[11px] font-mono text-teal-700">労力 / 贈り物</span>
                <span class="block text-[10px] text-neutral-500">両方＝谢谢</span>
              </button>
            </div>
          </div>
        </section>

        <!-- Section 3: Hong Kong 1-Day Full Simulation -->
        <section class="space-y-4">
          <div class="flex items-center space-x-2 border-b border-neutral-200 pb-3">
            <i data-lucide="map-pin" class="w-5 h-5 text-teal-600"></i>
            <h3 class="text-xl font-bold text-neutral-900">3. 香港1日旅行フルシミュレーション（旺角 → 尖沙咀 → 銅鑼灣）</h3>
          </div>

          <div class="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
            <!-- Scene 1 Header -->
            <div class="bg-neutral-100/80 px-5 py-2.5 flex items-center justify-between text-xs font-bold text-neutral-700">
              <span>Scene 1｜朝 08:15・旺角の茶餐廳でモーニング</span>
              <span class="text-teal-700 font-mono">Day 1・Day 3</span>
            </div>
            <div onclick="speak('早晨！幾位呀？呢邊坐，食啲咩呀？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">店員</span>
                <p class="text-lg sm:text-xl font-semibold text-teal-800">早晨！幾位呀？呢邊坐，食啲咩呀？</p>
                <p class="text-xs font-mono text-neutral-600">Zou2 san4! Gei2 wai2 aa3? Ni1 bin1 co5, sik6 di1 me1 aa3?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：早上好！几位？这边坐，吃点什么啊？</p>
              </div>
            </div>
            <div onclick="speak('一位，唔該。我要菠蘿油同埋凍檸茶，少甜走冰！')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた</span>
                <p class="text-lg sm:text-xl font-semibold text-teal-800">一位，唔該。我要菠蘿油同埋凍檸茶，少甜走冰！</p>
                <p class="text-xs font-mono text-neutral-600">Jat1 wai2, m4 goi1. Ngo5 jiu3 bo1 lo4 jau4 tung4 maai4 dung3 ning4 caa4, siu2 tim4 zau2 bing1!</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：一位，谢谢。我要菠萝油和冰柠檬茶，少糖去冰！</p>
              </div>
            </div>

            <!-- Scene 2 Header -->
            <div class="bg-neutral-100/80 px-5 py-2.5 flex items-center justify-between text-xs font-bold text-neutral-700">
              <span>Scene 2｜午前 10:00・会計 ＆ MTR への道案内</span>
              <span class="text-teal-700 font-mono">Day 2・Day 4</span>
            </div>
            <div onclick="speak('一共廿八個半，你拍八達通定係畀現金呀？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">店員（拍 paak3＝カードをタッチする）</span>
                <p class="text-lg sm:text-xl font-semibold text-teal-800">一共廿八個半，你拍八達通定係畀現金呀？</p>
                <p class="text-xs font-mono text-neutral-600">Jat1 gung6 jaa6 baat3 go3 bun3, nei5 paak3 baat3 daat6 tung1 ding6 hai6 bei2 jin6 gam1 aa3?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：一共二十八块五，你刷八达通还是付现金啊？</p>
              </div>
            </div>
            <div onclick="speak('拍八達通，唔該晒！請問去旺角地鐵站點行？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた</span>
                <p class="text-lg sm:text-xl font-semibold text-teal-800">拍八達通，唔該晒！請問去旺角地鐵站點行？</p>
                <p class="text-xs font-mono text-neutral-600">Paak3 baat3 daat6 tung1, m4 goi1 saai3! Cing2 man6 heoi3 wong6 gok3 dei6 tit3 zaam6 dim2 haang4?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：刷八达通，谢谢！请问去旺角地铁站怎么走？</p>
              </div>
            </div>
            <div onclick="speak('出去轉左，直行兩分鐘，就喺銀行隔籬！')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">店員</span>
                <p class="text-lg sm:text-xl font-semibold text-teal-800">出去轉左，直行兩分鐘，就喺銀行隔籬！</p>
                <p class="text-xs font-mono text-neutral-600">Ceot1 heoi3 zyun3 zo2, zik6 haang4 loeng5 fan1 zung1, zau6 hai2 ngan4 hong4 gaak3 lei4!</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：出去左转，直走两分钟，就在银行旁边！</p>
              </div>
            </div>

            <!-- Scene 3 Header -->
            <div class="bg-neutral-100/80 px-5 py-2.5 flex items-center justify-between text-xs font-bold text-neutral-700">
              <span>Scene 3｜昼 12:30・尖沙咀で飲茶 → タクシーで下車</span>
              <span class="text-teal-700 font-mono">Day 3・Day 4</span>
            </div>
            <div onclick="speak('唔該，要一籠蝦餃同埋一籠燒賣。呢間好平又抵食喎！')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた（飲茶店）</span>
                <p class="text-lg sm:text-xl font-semibold text-teal-800">唔該，要一籠蝦餃同埋一籠燒賣。呢間好平又抵食喎！</p>
                <p class="text-xs font-mono text-neutral-600">M4 goi1, jiu3 jat1 lung4 haa1 gaau2 tung4 maai4 jat1 lung4 siu1 maai2. Ni1 gaan1 hou2 peng4 jau6 dai2 sik6 wo3!</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：劳驾，要一笼虾饺和一笼烧卖。这家很便宜又划算哦！</p>
              </div>
            </div>
            <div onclick="speak('司機，前面燈位有落，唔該！')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた（移動のミニバス・タクシー）</span>
                <p class="text-lg sm:text-xl font-semibold text-teal-800">司機，前面燈位有落，唔該！</p>
                <p class="text-xs font-mono text-neutral-600">Si1 gei1, cin4 min6 dang1 wai2 jau5 lok6, m4 goi1!</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：师傅，前面红绿灯停一下，谢谢！</p>
              </div>
            </div>

            <!-- Scene 4 Header -->
            <div class="bg-neutral-100/80 px-5 py-2.5 flex items-center justify-between text-xs font-bold text-neutral-700">
              <span>Scene 4｜午後 15:45・銅鑼灣でお買い物</span>
              <span class="text-teal-700 font-mono">Day 5</span>
            </div>
            <div onclick="speak('呢件黑色外套幾多錢呀？可唔可以試吓細碼？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた</span>
                <p class="text-lg sm:text-xl font-semibold text-teal-800">呢件黑色外套幾多錢呀？可唔可以試吓細碼？</p>
                <p class="text-xs font-mono text-neutral-600">Ni1 gin6 hak1 sik1 ngoi6 tou3 gei2 do1 cin2 aa3? Ho2 m4 ho2 ji5 si3 haa5 sai3 maa5?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：这件黑色外套多少钱啊？能不能试一下小号？</p>
              </div>
            </div>
            <div onclick="speak('今日做緊九折！啱唔啱身呀？你碌卡定係畀現金？')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">店員</span>
                <p class="text-lg sm:text-xl font-semibold text-teal-800">今日做緊九折！啱唔啱身呀？你碌卡定係畀現金？</p>
                <p class="text-xs font-mono text-neutral-600">Gam1 jat6 zou6 gan2 gau2 zit3! Ngaam1 m4 ngaam1 san1 aa3? Nei5 luk1 kaa1 ding6 hai6 bei2 jin6 gam1?</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：今天正在打九折！合不合身啊？你刷卡还是付现金？</p>
              </div>
            </div>
            <div onclick="speak('好啱身！我碌卡，唔使膠袋，唔該晒。')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた</span>
                <p class="text-lg sm:text-xl font-semibold text-teal-800">好啱身！我碌卡，唔使膠袋，唔該晒。</p>
                <p class="text-xs font-mono text-neutral-600">Hou2 ngaam1 san1! Ngo5 luk1 kaa1, m4 sai2 gaau1 doi2, m4 goi1 saai3.</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：很合身！我刷卡，不用塑料袋，非常感谢。</p>
              </div>
            </div>

            <!-- Scene 5 Header -->
            <div class="bg-neutral-100/80 px-5 py-2.5 flex items-center justify-between text-xs font-bold text-neutral-700">
              <span>Scene 5｜夜 19:30・友達とディナー＆解散</span>
              <span class="text-teal-700 font-mono">Day 1・Day 6</span>
            </div>
            <div onclick="speak('今日玩得開唔開心呀？我哋聽日再約食飯囉！')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-neutral-100 text-neutral-800 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-neutral-400">地元の友人（口語の「玩」は第2声 waan2）</span>
                <p class="text-lg sm:text-xl font-semibold text-teal-800">今日玩得開唔開心呀？我哋聽日再約食飯囉！</p>
                <p class="text-xs font-mono text-neutral-600">Gam1 jat6 waan2 dak1 hoi1 m4 hoi1 sam1 aa3? Ngo5 dei6 ting1 jat6 zoi3 joek3 sik6 faan6 lo1!</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：今天玩得开不开心啊？我们明天再约吃饭咯！</p>
              </div>
            </div>
            <div onclick="speak('好開心呀！多謝晒你嘅手信。好攰喇，我返酒店休息先啦！')" class="p-5 hover:bg-teal-50/30 transition cursor-pointer flex items-start space-x-4">
              <div class="mt-1 bg-teal-100 text-teal-700 p-2.5 rounded-full shrink-0"><i data-lucide="volume-2" class="w-4 h-4"></i></div>
              <div class="space-y-0.5">
                <span class="text-xs font-bold text-teal-600">あなた（手信＝お土産なので「多謝」！／ 酒店＝ホテル）</span>
                <p class="text-lg sm:text-xl font-semibold text-teal-800">好開心呀！多謝晒你嘅手信。好攰喇，我返酒店休息先啦！</p>
                <p class="text-xs font-mono text-neutral-600">Hou2 hoi1 sam1 aa3! Do1 ze6 saai3 nei5 ge3 sau2 seon3. Hou2 gui6 laa3, ngo5 faan1 zau2 dim3 jau1 sik1 sin1 laa1!</p>
                <p class="cmn-hint text-[11px] text-amber-800">普通話：好开心啊！非常谢谢你的伴手礼。好累了，我先回酒店休息啦！</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 4: Week 1 Final Check Test (8 Questions) -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div class="flex items-center space-x-2">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-teal-600"></i>
              <h3 class="text-xl font-bold text-neutral-900">4. Week 1 総決算！普通話→広東語 チェックテスト（全8問）</h3>
            </div>
            <span class="text-xs text-teal-700 font-semibold bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">8 Questions</span>
          </div>

          <!-- Q1 (Day 1) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q1. [Day 01] お礼の使い分け</span>
            <p class="font-medium text-neutral-900">香港の友達からお土産（手信）をもらった時のお礼（普通話：谢谢）はどっち？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(1, 0, 1, '正解！ 贈り物・ごちそう・褒め言葉などを受け取った時は 多謝 (do1 ze6) です。', '不正解！ 唔該 (m4 goi1) は店員を呼ぶ時やサービス・ちょっとした手伝いに使います。', '多謝晒你嘅手信！')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">A. 唔該晒 (m4 goi1 saai3)</button>
              <button onclick="checkQuiz(1, 1, 1, '正解！ 贈り物・ごちそう・褒め言葉などを受け取った時は 多謝 (do1 ze6) です。', '不正解！ 唔該 (m4 goi1) は店員を呼ぶ時やサービス・ちょっとした手伝いに使います。', '多謝晒你嘅手信！')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">B. 多謝晒 (do1 ze6 saai3)</button>
            </div>
            <div id="q1-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q2 (Day 2) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q2. [Day 02] 香港式の時刻「字」</span>
            <p class="font-medium text-neutral-900">「8時20分」をアナログ時計の目盛り（1個字＝5分）で表すとどっち？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(2, 0, 0, '正解！ 4 × 5分 ＝ 20分 なので 八點四個字 (baat3 dim2 sei3 go3 zi6) です。', '不正解！ 2 × 5分 ＝ 10分（8時10分）になってしまいます。', '八點四個字')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">A. 八點四個字 (sei3 go3 zi6)</button>
              <button onclick="checkQuiz(2, 1, 0, '正解！ 4 × 5分 ＝ 20分 なので 八點四個字 (baat3 dim2 sei3 go3 zi6) です。', '不正解！ 2 × 5分 ＝ 10分（8時10分）になってしまいます。', '八點四個字')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">B. 八點兩個字 (loeng5 go3 zi6)</button>
            </div>
            <div id="q2-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q3 (Day 3 & Day 4) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q3. [Day 03 &amp; 04] 偽友人「走」vs「行」</span>
            <p class="font-medium text-neutral-900">「氷抜き（去冰）で、まっすぐ歩いて（直走）！」を広東語にするとどっち？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(3, 0, 1, '正解！ 「抜き＝走（zau2）」「歩く＝行（haang4）」の完全マスターです！', '不正解！ 広東語の 走 は「抜き・去る・逃げる」。歩く時は 行 (haang4) を使います。', '走冰，直行！')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">A. 走冰，直走！</button>
              <button onclick="checkQuiz(3, 1, 1, '正解！ 「抜き＝走（zau2）」「歩く＝行（haang4）」の完全マスターです！', '不正解！ 広東語の 走 は「抜き・去る・逃げる」。歩く時は 行 (haang4) を使います。', '走冰，直行！')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">B. 走冰，直行！</button>
            </div>
            <div id="q3-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q4 (Day 5) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q4. [Day 05] 決済 ＆ 疑問の「还是」</span>
            <p class="font-medium text-neutral-900">「カード払い、それとも現金？（普通話：刷卡还是现金？）」の自然な香港口語はどっち？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(4, 0, 1, '正解！ 刷卡 → 碌卡 (luk1 kaa1)、疑問文の「还是」→ 定係 (ding6 hai6) が完璧です。', '不正解！ 或者 は平叙文の「あるいは」、カード払いは 碌卡 (luk1 kaa1) を使います。', '碌卡定係現金？')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">A. 刷卡或者現金？</button>
              <button onclick="checkQuiz(4, 1, 1, '正解！ 刷卡 → 碌卡 (luk1 kaa1)、疑問文の「还是」→ 定係 (ding6 hai6) が完璧です。', '不正解！ 或者 は平叙文の「あるいは」、カード払いは 碌卡 (luk1 kaa1) を使います。', '碌卡定係現金？')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">B. 碌卡定係現金？</button>
            </div>
            <div id="q4-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q5 (Day 6) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q5. [Day 06] 終助詞の声調</span>
            <p class="font-medium text-neutral-900">「（もう疲れたから）ホテルに帰るよ！（普通話：我回酒店了）」と変化・完了を伝える文末はどっち？</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onclick="checkQuiz(5, 0, 0, '正解！ 中平3声の 喇 (laa3) が「〜した・もう〜だ（了）」。高平1声の 啦 (laa1) は促し・勧誘（吧）です！', '不正解！ 高平1声の 啦 (laa1) は「〜しようよ・〜しなよ」の促しです。完了・変化は 喇 (laa3)！', '我返酒店喇')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">A. 我返酒店喇 (laa3)</button>
              <button onclick="checkQuiz(5, 1, 0, '正解！ 中平3声の 喇 (laa3) が「〜した・もう〜だ（了）」。高平1声の 啦 (laa1) は促し・勧誘（吧）です！', '不正解！ 高平1声の 啦 (laa1) は「〜しようよ・〜しなよ」の促しです。完了・変化は 喇 (laa3)！', '我返酒店喇')" class="hover-lift border border-neutral-200 rounded-xl p-4 text-left bg-white font-medium text-sm cursor-pointer">B. 我返酒店啦 (laa1)</button>
            </div>
            <div id="q5-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q6 (Syntax Reveal) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q6. [語順チェック] モノ → 人 の入れ替え</span>
            <p class="font-medium text-neutral-900">普通話「给你三十块」を広東語の語順に並び替えると？（タップして答えを表示）</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-2 text-base border border-neutral-200">
              <span>我</span>
              <span onclick="revealAnswer(6, '畀三十蚊你 (bei2 saam1 sap6 man1 nei5)', '我畀三十蚊你！')" id="q6-slot" class="cursor-pointer border-b-2 border-dashed border-teal-600 px-3 py-0.5 text-teal-700 font-bold hover:bg-teal-50 transition">[ クリックして答えを表示 ]</span>
            </div>
          </div>

          <!-- Q7 (Day 3 Typing) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q7. [Day 03] タイピング変換（买单 → ？）</span>
            <p class="font-medium text-neutral-900">「お会計をお願いします！」の広東語2文字（maai4 daan1）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <span class="text-sm text-neutral-700 shrink-0">唔該，</span>
              <input type="text" id="q7-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-teal-600 w-36 bg-white">
              <span class="text-sm text-neutral-700 shrink-0">！</span>
              <button onclick="checkInput(7, ['埋單', '埋单'], '唔該，埋單！')" class="bg-neutral-900 hover:bg-teal-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer shrink-0">判定</button>
            </div>
            <div id="q7-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>

          <!-- Q8 (Day 4 Typing) -->
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <span class="text-xs font-bold text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">Q8. [Day 04] タイピング変換（在哪儿 → 喺 [ ] ？）</span>
            <p class="font-medium text-neutral-900">「どこですか？（地鐵站喺 [ ] 呀？）」の空欄2文字（bin1 dou6）を入力しなさい。</p>
            <div class="bg-neutral-50 p-4 rounded-xl flex items-center space-x-3 text-base border border-neutral-200">
              <span class="text-sm text-neutral-700 shrink-0">地鐵站喺</span>
              <input type="text" id="q8-input" placeholder="漢字2文字を入力..." class="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-teal-600 w-36 bg-white">
              <span class="text-sm text-neutral-700 shrink-0">呀？</span>
              <button onclick="checkInput(8, ['邊度', '边度'], '地鐵站喺邊度呀？')" class="bg-neutral-900 hover:bg-teal-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer shrink-0">判定</button>
            </div>
            <div id="q8-feedback" class="hidden text-sm p-4 rounded-xl"></div>
          </div>
        </section>

        <!-- Section 5: Cantopop Finale -->
        <section class="space-y-4 pt-6 border-t-2 border-neutral-200">
          <div class="border-b border-neutral-200 pb-3">
            <div class="inline-block bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
              Day 07 Cantopop Finale • 日本のあの名曲が広東語アンセムに！
            </div>
            <h3 class="text-2xl font-bold text-neutral-900">
              5. 李克勤（Hacken Lee）『紅日』で飾る Week 1 フィナーレ
            </h3>
          </div>
          <div class="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-4">
            <div class="p-4 rounded-xl border-2 border-teal-200 bg-teal-50/40 space-y-1">
              <div class="flex justify-between items-start">
                <span class="font-bold text-lg text-teal-950">命運就算顛沛流離，命運就算曲折離奇</span>
                <button onclick="speak('命運就算顛沛流離，命運就算曲折離奇')" class="text-teal-700 hover:text-teal-800 p-1 cursor-pointer">
                  <i data-lucide="volume-2" class="w-4 h-4"></i>
                </button>
              </div>
              <p class="text-teal-700 font-mono text-xs font-medium">Ming6 wan6 zau6 syun3 din1 pui3 lau4 lei4, ming6 wan6 zau6 syun3 kuk1 zit3 lei4 kei4</p>
              <p class="text-neutral-700 text-xs sm:text-sm font-medium">運命がたとえ流転しさまよおうとも、運命がたとえ波乱に満ちていようとも</p>
              <p class="text-[11px] text-neutral-400 pt-1">出典：李克勤『紅日』（1992／作詞：李克勤・作曲：立川俊之）</p>
            </div>
            <p class="text-xs text-neutral-600 leading-relaxed">
              <strong>【日本語×普通話×広東語のトリプル共鳴！】</strong>原曲は大事MANブラザーズバンド『それが大事』（1991）。香港では世代を超えて愛される応援歌になっています。<strong>就算（たとえ〜でも）</strong>は普通話と同じで意味が一瞬で分かり、さらに <strong>曲（<code class="bg-neutral-100 px-1 rounded">kuk1</code>：-k）</strong> と <strong>折（<code class="bg-neutral-100 px-1 rounded">zit3</code>：-t）</strong> の入声が日本語の音読み「キョク・セツ」とそのまま重なります。1週間やりきった耳でぜひ原曲と聴き比べてみてください！（※歌詞全文は「李克勤 紅日 歌詞」で検索してご確認ください）
            </p>
          </div>

          <!-- Week 1 Complete Banner -->
          <div class="bg-neutral-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-neutral-800">
            <div class="space-y-1.5">
              <div class="inline-flex items-center space-x-1.5 text-teal-400 text-xs font-bold">
                <i data-lucide="award" class="w-4 h-4"></i>
                <span>Week 1 Complete!</span>
              </div>
              <h4 class="text-lg font-bold">おつかれさま！これで香港1日旅サバイバルはクリアです</h4>
              <p class="text-xs text-neutral-400">
                次の周回では「普通話ヒント：OFF」＆「1.0x」で Day 01〜07 をシャドーイングすると定着率が倍増します。Week 2（天気・体調/病院・電話/SNS・ビジネス・比較/アスペクト・粤語新聞・香港映画名言）へ進む準備もバッチリです！
              </p>
            </div>
            <button onclick="showBridgeGuide()" class="shrink-0 inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition cursor-pointer">
              <i data-lucide="arrow-left-right" class="w-4 h-4"></i>
              <span>対照表を見返す</span>
            </button>
          </div>
        </section>

      </main>
    `;
  }
};
