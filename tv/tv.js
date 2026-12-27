(function () {
  "use strict";

  var CODE = "TINYTRAM14";
  var APP_BASE = "https://apps.apple.com/app/apple-store/id6814555489?pt=128690758&mt=8";
  var CPP_HK = "fa2a1fe2-2d29-4edd-a4fe-6dfbf38ad1e9";
  var CPP_OVERSEAS = "74888733-0ec3-4cd4-86d1-631d14c4a0d7";

  var COPY = {
    hk: {
      htmlLang: "zh-Hant-HK",
      title: "Tiny Tram 叮叮小電車 · 免費下載｜客廳大電視 3D 魔法畫紙",
      badge: "App Store 5.0 ★ · 香港爸爸實拍打造",
      h1: "屋企客廳大電視變迷你 teamLab！",
      subtitle: "2–6 歲畫完即 3D 浮雕離紙變活 · 零廣告 · 不收集資料 · 100% 全離線",
      p1: "🎨 免費 8 張 2027 新年畫紙",
      p2: "🚋 免費 3 大香港生活車站",
      p3: "📺 16:9 電視投屏共玩",
      cta: "立即於 App Store 免費下載試玩",
      ctaNote: "免費下載毋須先綁卡 — 打開即免費畫金粉羊、投屏大電視同玩 3 個香港車站！",
      bonusLabel: "🎁 親友專屬進階福利（可選）",
      bonusDesc: "試完想完整解鎖全部 314 張泥膠字卡、510 字筆順、11 本 3D 英語繪本與 52 張畫紙？用親友碼 TINYTRAM14 可享 14 日免費體驗（比公開 7 日多一倍！）：",
      copyBtn: "複製 TINYTRAM14",
      copiedBtn: "已複製 TINYTRAM14！",
      giftLink: "打開 14 日禮券頁 →",
      bonusHint: "安裝後直接喺 App 內「家長設定 → 兌換優惠碼」輸入 TINYTRAM14 最快，唔使驚社群瀏覽器阻擋！",
      featTitle: "點解香港同海外爸媽都揀 Tiny Tram？",
      f1: "✨ 3D 魔法畫紙 × AirPlay 大電視：手機／iPad 一邊用金粉筆油色，客廳大電視即時放大同步，畫完即立體飛上維港夜景",
      f2: "🚋 免費 3 個 3D 黏土香港生活車站：茶餐廳落單、街坊超市買餸、在家出門執書包，邊玩邊學地道廣東話同英式英語",
      f3: "🗣️ 314 張泥膠字卡 ＋ 2,487 段錄音室發音：粵語、英式英語、普通話、台灣國語一鍵切換，開飛行模式搭飛機照用",
      f4: "💛 屋企人相片有聲砌圖：錄低公公婆婆、爸爸媽媽把聲變做砌圖，相片錄音只留喺你部機，100% 零廣告零追蹤",
      legal: "支援 iPhone 與 iPad（iOS 17+），年費方案支援 Apple 家庭共享與 7 日免費試用（輸入親友碼 TINYTRAM14 可享 14 日免費體驗），隨時可於 iOS 設定取消。本頁零廣告、零第三方追蹤、不設 Cookie。"
    },
    tw: {
      htmlLang: "zh-Hant-TW",
      title: "Tiny Tram 叮叮小電車 · 免費下載｜客廳大電視 3D 魔法畫板",
      badge: "App Store 5.0 ★ · 獨立爸爸實拍打造",
      h1: "把客廳大電視變成迷你 teamLab！",
      subtitle: "2–6 歲畫完立刻 3D 立體變活 · 零廣告 · 不收集資料 · 100% 離線可用",
      p1: "🎨 免費 8 張 2027 新年畫紙",
      p2: "🚋 免費 3 大生活情境車站",
      p3: "📺 16:9 電視投影親子共玩",
      cta: "立即前往 App Store 免費下載",
      ctaNote: "免費下載不需先綁卡 — 打開就能免費畫金粉羊、投影大電視與玩 3 個生活車站！",
      bonusLabel: "🎁 親友專屬 14 天完整體驗碼（選用）",
      bonusDesc: "試玩後想完整解鎖 314 張字卡（含台灣國語日常詞彙）、510 字筆順與 11 本 3D 英語繪本？輸入 TINYTRAM14 享 14 天免費體驗：",
      copyBtn: "複製 TINYTRAM14",
      copiedBtn: "已複製 TINYTRAM14！",
      giftLink: "前往 14 天禮券頁 →",
      bonusHint: "安裝後直接於 App 內「家長設定 → 兌換優惠碼」輸入 TINYTRAM14 最順暢！",
      featTitle: "為什麼港台與海外爸媽都推薦 Tiny Tram？",
      f1: "✨ 3D 魔法畫板 × AirPlay 大電視：手機／iPad 邊塗彩虹金粉，大電視同步放大，畫完立刻立體飛進夜景世界",
      f2: "🚋 免費 3 個 3D 黏土生活車站：餐廳點餐、超市採買、出門整理書包，邊玩邊自然學雙語",
      f3: "🗣️ 314 張黏土字卡 ＋ 2,487 段錄音室語音：台灣國語、英式英語、廣東話、普通話一鍵切換，飛航模式也能用",
      f4: "💛 家人照片有聲拼圖：錄下阿公阿嬤與爸媽的聲音做成拼圖，照片錄音僅留在本機，零廣告零追蹤",
      legal: "支援 iPhone 與 iPad（iOS 17+），年費方案支援 Apple 家人共享，隨時可於 iOS 設定取消。本頁零廣告、零追蹤、不使用 Cookie。"
    },
    sc: {
      htmlLang: "zh-Hans",
      title: "Tiny Tram 叮叮小电车 · 免费下载｜客厅大电视 3D 魔法画纸",
      badge: "App Store 5.0 ★ · 香港爸爸实拍打造",
      h1: "把客厅大电视变成迷你 teamLab！",
      subtitle: "2–6 岁画完立刻 3D 立体变活 · 零广告 · 不收集数据 · 100% 全离线",
      p1: "🎨 免费 8 张 2027 新年画纸",
      p2: "🚋 免费 3 大生活情景车站",
      p3: "📺 16:9 电视投屏亲子共玩",
      cta: "立即前往 App Store 免费下载",
      ctaNote: "免费下载无需先绑卡 — 打开即可免费画金粉羊、投屏大电视并畅玩 3 个生活车站！",
      bonusLabel: "🎁 亲友专属 14 天完整体验码（可选）",
      bonusDesc: "试玩后想解锁全部 314 张黏土字卡、510 字笔顺与 11 本 3D 英语绘本？使用 TINYTRAM14 享 14 天免费体验：",
      copyBtn: "复制 TINYTRAM14",
      copiedBtn: "已复制 TINYTRAM14！",
      giftLink: "打开 14 天礼券页 →",
      bonusHint: "安装后直接在 App 内「家长设置 → 兑换优惠码」输入 TINYTRAM14 最顺畅！",
      featTitle: "为什么这么多家庭选择 Tiny Tram？",
      f1: "✨ 3D 魔法画纸 × AirPlay 大电视：手机／iPad 一边涂彩虹金粉，客厅大电视同步放大，画完即立体飞进维港夜景",
      f2: "🚋 免费 3 个 3D 黏土香港生活车站：茶餐厅、街坊超市、在家出门，边玩边学三语",
      f3: "🗣️ 314 张黏土字卡 ＋ 2,487 段录音室语音：粤语、英式英语、普通话、台湾国语一键切换，全离线可用",
      f4: "💛 家人照片有声拼图：录下外公外婆与爸妈声音做成拼图，照片录音仅留本机，零广告零追踪",
      legal: "支持 iPhone 与 iPad（iOS 17+），年费方案支持 Apple 家人共享，随时可在 iOS 设置取消。本页零广告、零第三方追踪、不使用 Cookie。"
    },
    en: {
      htmlLang: "en",
      title: "Tiny Tram · Free Download | Turn Your Living Room TV into a Mini teamLab",
      badge: "App Store 5.0 ★ · Built by a Hong Kong Dad",
      h1: "Turn Your Living Room TV into a Mini teamLab!",
      subtitle: "Kids' drawings lift off in 3D onto your 16:9 TV · Ages 2–6 · Zero Ads · 100% Offline",
      p1: "🎨 8 Free 2027 LNY Sheets",
      p2: "🚋 3 Free HK Life Stations",
      p3: "📺 16:9 AirPlay TV Cast",
      cta: "Download Free on the App Store",
      ctaNote: "Free to download, no card needed — try 8 free festive drawing sheets, TV casting & 3 HK play stations right away!",
      bonusLabel: "🎁 Optional 14-Day Family Gift Code",
      bonusDesc: "Want to unlock all 314 clay word cards, 510 writing strokes & 11 3D phonics storybooks? Use code TINYTRAM14 for 14 days free (double the standard 7-day trial):",
      copyBtn: "Copy TINYTRAM14",
      copiedBtn: "Copied TINYTRAM14!",
      giftLink: "Open 14-Day Gift Pass →",
      bonusHint: "Tip: After installing free, open Parent Settings inside Tiny Tram > Redeem Offer Code and paste TINYTRAM14.",
      featTitle: "Why Hong Kong & overseas Cantonese families love Tiny Tram",
      f1: "✨ 3D Magic Drawing × 16:9 TV Cast: Color with rainbow glitter on iPhone/iPad and watch it come alive on your big living room TV",
      f2: "🚋 3 Free 3D Clay HK Stations: Cha Chaan Teng, Neighborhood Market & Getting Ready at Home — playful daily Cantonese & British English",
      f3: "🗣️ 314 Clay Word Cards + 2,487 Studio Voices: Instant switch across HK Cantonese, British English, Mandarin & Taiwan Mandarin — 100% offline",
      f4: "💛 Family-Photo Talking Puzzles: Record grandparents' voices on your own device (zero tracking, zero ads, Data Not Collected)",
      legal: "For iPhone & iPad (iOS 17+). Optional yearly plan supports Apple Family Sharing and can be cancelled anytime in iOS Settings. Zero ads, zero trackers, zero cookies."
    }
  };

  function getCampaignToken() {
    try {
      var params = new URLSearchParams(window.location.search || "");
      var c = (params.get("c") || "").trim();
      if (/^[a-zA-Z0-9_-]{3,36}$/.test(c)) return c;
    } catch (_) {}
    return "realtv_hk";
  }

  function detectLang() {
    try {
      var params = new URLSearchParams(window.location.search || "");
      var forced = (params.get("lang") || "").trim().toLowerCase();
      if (COPY[forced]) return forced;
    } catch (_) {}
    var lang = (navigator.language || "zh-HK").toLowerCase();
    if (lang.indexOf("en") === 0) return "en";
    if (lang.indexOf("zh-tw") === 0) return "tw";
    if (lang.indexOf("zh-cn") === 0 || lang.indexOf("zh-sg") === 0 || lang.indexOf("hans") !== -1) return "sc";
    return "hk";
  }

  var ct = getCampaignToken();
  var currentLang = detectLang();
  var ids = {
    "t-badge": "badge",
    "tv-title": "h1",
    "t-subtitle": "subtitle",
    "t-p1": "p1",
    "t-p2": "p2",
    "t-p3": "p3",
    "t-cta": "cta",
    "t-cta-note": "ctaNote",
    "t-bonus-label": "bonusLabel",
    "t-bonus-desc": "bonusDesc",
    "gift-link": "giftLink",
    "t-bonus-hint": "bonusHint",
    "t-feat-title": "featTitle",
    "t-f1": "f1",
    "t-f2": "f2",
    "t-f3": "f3",
    "t-f4": "f4",
    "t-legal": "legal"
  };

  function applyLang(code) {
    currentLang = COPY[code] ? code : "hk";
    var c = COPY[currentLang];
    document.documentElement.lang = c.htmlLang;
    document.title = c.title;
    Object.keys(ids).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = c[ids[id]];
    });
    var dl = document.getElementById("download-link");
    if (dl) {
      var ppid = (currentLang === "en") ? CPP_OVERSEAS : CPP_HK;
      dl.href = APP_BASE + "&ct=" + encodeURIComponent(ct) + "&ppid=" + ppid;
    }
    var copyBtn = document.getElementById("copy-btn");
    if (copyBtn && !copyBtn.classList.contains("is-copied")) {
      copyBtn.textContent = c.copyBtn;
    }
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-lang") === currentLang);
    });
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
    });
  });

  var copyBtn = document.getElementById("copy-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      function markCopied() {
        copyBtn.classList.add("is-copied");
        copyBtn.textContent = COPY[currentLang].copiedBtn;
        window.setTimeout(function () {
          copyBtn.classList.remove("is-copied");
          copyBtn.textContent = COPY[currentLang].copyBtn;
        }, 2500);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(CODE).then(markCopied, markCopied);
      } else {
        var ta = document.createElement("textarea");
        ta.value = CODE;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (_) {}
        document.body.removeChild(ta);
        markCopied();
      }
    });
  }

  applyLang(currentLang);
})();
