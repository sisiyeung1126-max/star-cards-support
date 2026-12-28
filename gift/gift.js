(function () {
  "use strict";

  var CODE = "TINYTRAM14";
  var COPY = {
    hk: {
      htmlLang: "zh-Hant-HK",
      title: "Tiny Tram · 親友專屬 14 日免費禮券 (TINYTRAM14)",
      badge: "親友專屬禮券 · 14 日免費試用",
      h1: "送你 14 日免費玩 Tiny Tram",
      subtitle: "香港爸爸為 2–6 歲打造 · 零廣告、全離線粵／英／普／台四口音三語啟蒙樂園",
      wvTitle: "偵測到你正在社群 App 內建瀏覽器開啟",
      wvBody: "若下方按鈕無法跳轉 App Store，請按右上角「⋯」並選擇「在 Safari 開啟」，即可一鍵領取！",
      cta: "一鍵於 App Store 領取 14 日免費體驗",
      ctaNote: "未下載 Tiny Tram 亦無問題 — Apple 會自動引導你免費下載並綁定試用。",
      codeLabel: "官方優惠代碼（Apple 原生）",
      copyBtn: "複製代碼",
      copiedBtn: "已複製 TINYTRAM14！",
      codeHint: "如已安裝 App，亦可於 Tiny Tram 家長設定頁點「兌換優惠碼」直接輸入。",
      featTitle: "免費體驗期內完整解鎖",
      f1: "🎨 3D 魔法畫紙 ＋ 16:9 電視投屏：52 款繪本畫紙（含 8 張免費羊年畫紙）畫完即立體變活",
      f2: "🗣️ 314 張繪本字卡 ＋ 2,487 段錄音室語音：純離線廣東話、普通話、台灣國語（67 個台灣詞彙）與英式英語",
      f3: "📚 11 本 3D 硬皮英語拼讀繪本 ＋ 0–20 點心數學 ＋ 家人相片有聲砌圖 ＋ 彩虹音樂室",
      f4: "👨‍👩‍👧 Apple 家庭共享 ＋ 私人 iCloud 同步：一家人 iPhone 與 iPad 共用，最多支援 3 位小朋友檔案",
      qrTitle: "用電腦睇緊？或者想面交送畀朋友？",
      qrBody: "直接用 iPhone 或 iPad 原生相機掃描左邊二維碼，即刻彈出 Apple 官方免費兌換視窗。",
      stack: "小驚喜提示：如你的 Apple ID 從未試用過 Tiny Tram Pro 年費，Apple 可能會自動將「7 日標準免費試用」與「14 日親友碼」疊加（合共長達 21 日免費），實際免費日數請以 Apple 兌換視窗顯示為準。",
      legal: "免費體驗期滿後將自動銜接年費訂閱（Tiny Tram Pro），你可隨時於 iPhone「設定 → Apple ID → 訂閱項目」取消，不收取任何費用。本頁零廣告、零第三方追蹤、不設 Cookie。",
      roadmap: "家有 5–6 歲（K3）或小學生？睇睇同一爸爸製作嘅 2–12 歲升小銜接路線圖 →"
    },
    tw: {
      htmlLang: "zh-Hant-TW",
      title: "Tiny Tram · 親友專屬 14 天免費體驗禮券 (TINYTRAM14)",
      badge: "親友專屬禮券 · 14 天免費體驗",
      h1: "送孩子 14 天免費玩 Tiny Tram",
      subtitle: "專為 2–6 歲打造 · 零廣告、全離線台灣國語／英式英語／粵語多語啟蒙樂園",
      wvTitle: "偵測到您正在社群 App 內建瀏覽器開啟",
      wvBody: "若下方按鈕無法跳轉 App Store，請點右上角「⋯」選擇「使用 Safari 開啟」，即可一鍵領取！",
      cta: "一鍵前往 App Store 領取 14 天免費體驗",
      ctaNote: "尚未下載 Tiny Tram 也沒關係 — Apple 會自動引導您免費下載並綁定試用。",
      codeLabel: "官方優惠代碼（Apple 原生）",
      copyBtn: "複製代碼",
      copiedBtn: "已複製 TINYTRAM14！",
      codeHint: "若已安裝 App，也可於 Tiny Tram 家長設定頁點選「兌換優惠碼」直接輸入。",
      featTitle: "免費體驗期內完整解鎖",
      f1: "🎨 3D 魔法畫板 ＋ 16:9 電視投屏：52 款繪本畫紙（含 8 張免費羊年畫紙）畫完即立體變活",
      f2: "🗣️ 314 張繪本字卡 ＋ 2,487 段錄音室語音：全離線台灣國語（67 個台灣生活詞彙）、英式英語與粵語",
      f3: "📚 11 本 3D 硬皮英語拼讀繪本 ＋ 0–20 點心數學 ＋ 家人照片有聲拼圖 ＋ 彩虹音樂室",
      f4: "👨‍👩‍👧 Apple 家人共享 ＋ 私人 iCloud 同步：全家 iPhone 與 iPad 共用，最多支援 3 位孩子檔案",
      qrTitle: "使用電腦瀏覽？或想面對面分享給親友？",
      qrBody: "直接用 iPhone 或 iPad 相機掃描左側 QR Code，即可開啟 Apple 官方免費兌換視窗。",
      stack: "貼心提示：若您的 Apple ID 從未試用過 Tiny Tram Pro 年費，Apple 可能會自動疊加「7 天標準試用」與「14 天親友碼」（最長 21 天免費），實際天數請以 Apple 兌換畫面為準。",
      legal: "免費體驗期滿後將自動續訂年費方案（Tiny Tram Pro），您可隨時於 iPhone「設定 → Apple ID → 訂閱項目」取消。本頁零廣告、零追蹤、不使用 Cookie。",
      roadmap: "家有 5–6 歲（大班）或國小生？查看同一開發者的 2–12 歲升小銜接路線圖 →"
    },
    sc: {
      htmlLang: "zh-Hans",
      title: "Tiny Tram · 亲友专属 14 天免费体验礼券 (TINYTRAM14)",
      badge: "亲友专属礼券 · 14 天免费试用",
      h1: "送你 14 天免费玩 Tiny Tram",
      subtitle: "香港爸爸为 2–6 岁打造 · 零广告、全离线粤／英／普／台四口音三语启蒙乐园",
      wvTitle: "检测到您正在微信或社交 App 内置浏览器打开",
      wvBody: "若下方按钮无法跳转 App Store，请点击右上角「⋯」并选择「在 Safari 中打开」，即可一键领取！",
      cta: "一键前往 App Store 领取 14 天免费体验",
      ctaNote: "尚未下载 Tiny Tram 也没关系 — Apple 会自动引导您免费下载并绑定试用。",
      codeLabel: "官方优惠代码（Apple 原生）",
      copyBtn: "复制代码",
      copiedBtn: "已复制 TINYTRAM14！",
      codeHint: "如已安装 App，也可在 Tiny Tram 家长设置页点击「兑换优惠码」直接输入。",
      featTitle: "免费体验期内完整解锁",
      f1: "🎨 3D 魔法画纸 ＋ 16:9 电视投屏：52 款绘本画纸（含 8 张免费羊年画纸）画完即立体变活",
      f2: "🗣️ 314 张绘本字卡 ＋ 2,487 段录音室语音：纯离线粤语、普通话、台湾国语（67 个台湾词汇）与英式英语",
      f3: "📚 11 本 3D 硬皮英语拼读绘本 ＋ 0–20 点心数学 ＋ 家人照片有声拼图 ＋ 彩虹音乐室",
      f4: "👨‍👩‍👧 Apple 家人共享 ＋ 私人 iCloud 同步：全家 iPhone 与 iPad 共用，最多支持 3 位孩子档案",
      qrTitle: "正在用电脑看？或想当面分享给朋友？",
      qrBody: "直接用 iPhone 或 iPad 相机扫描左侧二维码，即可弹出 Apple 官方免费兑换窗口。",
      stack: "小惊喜提示：如果您的 Apple ID 从未试用过 Tiny Tram Pro 年费，Apple 可能会自动叠加「7 天标准试用」与「14 天亲友码」（最长 21 天免费），实际天数以 Apple 兑换窗口显示为准。",
      legal: "免费体验期满后将自动续订年费（Tiny Tram Pro），您可随时在 iPhone「设置 → Apple ID → 订阅」中取消。本页零广告、零第三方追踪、不使用 Cookie。",
      roadmap: "家有 5–6 岁或小学生？查看同一爸爸制作的 2–12 岁幼小衔接路线图 →"
    },
    en: {
      htmlLang: "en",
      title: "Tiny Tram · 14-Day Free Family Gift Pass (TINYTRAM14)",
      badge: "Family Gift Pass · 14 Days Free",
      h1: "14 Days Free on Tiny Tram",
      subtitle: "Calm, ad-free Cantonese, English & Mandarin early learning for ages 2–6 (100% offline)",
      wvTitle: "Viewing inside a social app browser?",
      wvBody: "If the button below does not open the App Store, tap ••• in the top corner and choose 'Open in Safari' to redeem in one tap.",
      cta: "Redeem 14 Days Free on App Store",
      ctaNote: "No need to install first — Apple guides you to download Tiny Tram free and applies your pass.",
      codeLabel: "OFFICIAL APPLE OFFER CODE",
      copyBtn: "Copy Code",
      copiedBtn: "Copied TINYTRAM14!",
      codeHint: "Already installed? Open Parent Settings inside Tiny Tram and tap 'Redeem Offer Code'.",
      featTitle: "Everything unlocked during your pass",
      f1: "🎨 3D Magic Drawing + 16:9 TV Cast: 52 story canvases (incl. 8 free 2027 LNY sheets) that lift off in 3D",
      f2: "🗣️ 314 Word Cards + 2,487 Studio Voices: 100% offline Cantonese, Mandarin, Taiwan Mandarin & British English",
      f3: "📚 11 3D Hardcover Phonics Storybooks + Dim Sum 0–20 Math + Family-Photo Talking Puzzles + Music Room",
      f4: "👨‍👩‍👧 Apple Family Sharing + Private iCloud Sync: share across family iPhones & iPads for up to 3 kids",
      qrTitle: "On desktop or sharing in person?",
      qrBody: "Point your iPhone or iPad Camera at this QR code to open Apple's native free redemption sheet.",
      stack: "Good to know: If your Apple ID has never tried Tiny Tram Pro Yearly before, Apple may stack the standard 7-day trial with this 14-day family pass (up to 21 days free). Exact dates always appear in Apple's confirmation sheet.",
      legal: "After the free period ends, Tiny Tram Pro auto-renews yearly unless cancelled anytime in iOS Settings > Apple ID > Subscriptions. Zero ads, zero tracking, zero cookies.",
      roadmap: "Have a 5–6 yr old or primary sibling? Explore our Ages 2–12 Ad-Free Learning Roadmap →"
    }
  };

  function detectLang() {
    var lang = (navigator.language || "zh-HK").toLowerCase();
    if (lang.indexOf("en") === 0) return "en";
    if (lang.indexOf("zh-tw") === 0) return "tw";
    if (lang.indexOf("zh-cn") === 0 || lang.indexOf("zh-sg") === 0 || lang.indexOf("hans") !== -1) return "sc";
    return "hk";
  }

  function isInAppWebView() {
    var ua = navigator.userAgent || "";
    return /Instagram|FBAN|FBAV|FB_IAB|Line\/|MicroMessenger|Barcelona|Threads/i.test(ua);
  }

  var currentLang = detectLang();
  var ids = {
    "t-badge": "badge",
    "gift-title": "h1",
    "t-subtitle": "subtitle",
    "t-wv-title": "wvTitle",
    "t-wv-body": "wvBody",
    "t-cta": "cta",
    "t-cta-note": "ctaNote",
    "t-code-label": "codeLabel",
    "t-code-hint": "codeHint",
    "t-feat-title": "featTitle",
    "t-f1": "f1",
    "t-f2": "f2",
    "t-f3": "f3",
    "t-f4": "f4",
    "t-qr-title": "qrTitle",
    "t-qr-body": "qrBody",
    "t-stack": "stack",
    "t-legal": "legal",
    "t-roadmap": "roadmap"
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
    var copyBtn = document.getElementById("copy-btn");
    if (copyBtn && !copyBtn.classList.contains("is-copied")) {
      copyBtn.textContent = c.copyBtn;
    }
    var buttons = document.querySelectorAll(".lang-btn");
    buttons.forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-lang") === currentLang);
    });
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
    });
  });

  if (isInAppWebView()) {
    var tip = document.getElementById("webview-tip");
    if (tip) tip.hidden = false;
  }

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
        navigator.clipboard.writeText(CODE).then(markCopied, function () {
          markCopied();
        });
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
