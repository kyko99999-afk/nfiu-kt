/* NFIL 사용자 사이트 공통 스크립트 (목업) */
(function () {
  var LANGS = [
    ["ko", "한국어", "한국어"], ["en", "English", "영어"], ["vi", "Tiếng Việt", "베트남어"], ["zh", "中文", "중국어"],
    ["th", "ภาษาไทย", "태국어"], ["id", "Bahasa Indonesia", "인도네시아어"], ["mn", "Монгол", "몽골어"],
    ["ne", "नेपाली", "네팔어"], ["uz", "O‘zbek", "우즈베크어"], ["km", "ខ្មែរ", "캄보디아어"], ["tl", "Filipino", "필리핀어"]
  ];
  var T = {
    ko: { nav: ["조합소개", "조합원 센터", "비자·행정 지원", "24h AI 상담센터", "교육센터", "코링카 연계", "기관 전용"], login: "로그인", heroTitle: "한국에서 일하는 당신의 권리, 함께 지킵니다", heroSub: "여권 촬영 한 번으로 가입하고, 비자·행정 대행부터 24시간 AI 상담, 정착 교육까지 11개 언어로 지원받으세요.", ctaJoin: "간편 가입하기", ctaCounsel: "24시간 AI 상담" },
    en: { nav: ["About Union", "Member Center", "Visa & Legal", "24h Counseling", "Academy", "KOLINKA Services", "Institutions"], login: "Log in", heroTitle: "Your rights at work in Korea — we protect them together", heroSub: "Sign up with one passport photo, then get visa and legal support, 24-hour AI counseling and settlement education in 11 languages.", ctaJoin: "Quick sign-up", ctaCounsel: "24h AI counseling" },
    vi: { nav: ["Giới thiệu", "Trung tâm đoàn viên", "Visa & Hành chính", "Tư vấn 24h", "Học viện", "Dịch vụ KOLINKA", "Cổng cơ quan"], login: "Đăng nhập", heroTitle: "Cùng nhau bảo vệ quyền lợi của bạn khi làm việc tại Hàn Quốc", heroSub: "Đăng ký chỉ bằng một lần chụp hộ chiếu, nhận hỗ trợ visa, hành chính, tư vấn AI 24 giờ và giáo dục định cư bằng 11 ngôn ngữ.", ctaJoin: "Đăng ký nhanh", ctaCounsel: "Tư vấn AI 24h" },
    zh: { nav: ["工会介绍", "会员中心", "签证·行政支援", "24小时咨询中心", "教育中心", "KOLINKA服务", "机构专区"], login: "登录", heroTitle: "在韩国工作的权利，我们一起守护", heroSub: "拍一张护照即可注册，用11种语言获得签证与行政代办、24小时AI咨询和定居教育支持。", ctaJoin: "快速注册", ctaCounsel: "24小时AI咨询" },
    th: { nav: ["เกี่ยวกับสหภาพ", "ศูนย์สมาชิก", "วีซ่าและกฎหมาย", "ปรึกษา 24 ชม.", "ศูนย์การเรียน", "บริการ KOLINKA", "หน่วยงาน"], login: "เข้าสู่ระบบ", heroTitle: "ร่วมกันปกป้องสิทธิของคุณในการทำงานที่เกาหลี", heroSub: "สมัครง่ายด้วยการถ่ายรูปหนังสือเดินทางครั้งเดียว รับความช่วยเหลือด้านวีซ่า การปรึกษา AI 24 ชั่วโมง และการศึกษาเพื่อการตั้งถิ่นฐานใน 11 ภาษา", ctaJoin: "สมัครด่วน", ctaCounsel: "ปรึกษา AI 24 ชม." },
    id: { nav: ["Tentang Serikat", "Pusat Anggota", "Visa & Hukum", "Konsultasi 24 Jam", "Akademi", "Layanan KOLINKA", "Instansi"], login: "Masuk", heroTitle: "Bersama kita lindungi hak Anda bekerja di Korea", heroSub: "Daftar cukup dengan satu foto paspor, lalu dapatkan bantuan visa dan hukum, konsultasi AI 24 jam, serta pendidikan adaptasi dalam 11 bahasa.", ctaJoin: "Daftar cepat", ctaCounsel: "Konsultasi AI 24 jam" },
    mn: { nav: ["Танилцуулга", "Гишүүдийн төв", "Виз ба хууль", "24 цагийн зөвлөгөө", "Сургалтын төв", "KOLINKA үйлчилгээ", "Байгууллага"], login: "Нэвтрэх", heroTitle: "Солонгост ажиллах таны эрхийг хамтдаа хамгаална", heroSub: "Паспортоо нэг удаа зураг авч бүртгүүлээд виз, хууль зүйн туслалцаа, 24 цагийн AI зөвлөгөө, дасан зохицох сургалтыг 11 хэлээр аваарай.", ctaJoin: "Хурдан бүртгүүлэх", ctaCounsel: "24 цагийн AI зөвлөгөө" },
    ne: { nav: ["हाम्रो बारेमा", "सदस्य केन्द्र", "भिसा र कानुनी सेवा", "२४ घण्टा परामर्श", "शिक्षा केन्द्र", "KOLINKA सेवा", "संस्था"], login: "लगइन", heroTitle: "कोरियामा काम गर्ने तपाईंको अधिकार, हामी सँगै रक्षा गर्छौं", heroSub: "राहदानीको एउटा फोटोबाट दर्ता गर्नुहोस् र भिसा तथा कानुनी सहयोग, २४ घण्टा AI परामर्श र बसोबास शिक्षा ११ भाषामा पाउनुहोस्।", ctaJoin: "छिटो दर्ता", ctaCounsel: "२४ घण्टा AI परामर्श" },
    uz: { nav: ["Biz haqimizda", "A’zolar markazi", "Viza va huquq", "24 soat maslahat", "Ta’lim markazi", "KOLINKA xizmatlari", "Tashkilotlar"], login: "Kirish", heroTitle: "Koreyada ishlash huquqlaringizni birgalikda himoya qilamiz", heroSub: "Pasport suratini bir marta olib ro‘yxatdan o‘ting va viza, huquqiy yordam, 24 soatlik AI maslahat hamda moslashuv ta’limini 11 tilda oling.", ctaJoin: "Tez ro‘yxatdan o‘tish", ctaCounsel: "24 soat AI maslahat" },
    km: { nav: ["អំពីសហជីព", "មជ្ឈមណ្ឌលសមាជិក", "ទិដ្ឋាការ និងច្បាប់", "ប្រឹក្សា ២៤ម៉ោង", "មជ្ឈមណ្ឌលសិក្សា", "សេវា KOLINKA", "ស្ថាប័ន"], login: "ចូលគណនី", heroTitle: "ការពារសិទ្ធិការងាររបស់អ្នកនៅកូរ៉េ ជាមួយគ្នា", heroSub: "ចុះឈ្មោះដោយថតលិខិតឆ្លងដែនតែម្តង ហើយទទួលជំនួយទិដ្ឋាការ ច្បាប់ ការប្រឹក្សា AI ២៤ម៉ោង និងការអប់រំតាំងលំនៅ ជា ១១ ភាសា។", ctaJoin: "ចុះឈ្មោះរហ័ស", ctaCounsel: "ប្រឹក្សា AI ២៤ម៉ោង" },
    tl: { nav: ["Tungkol sa Unyon", "Member Center", "Visa at Legal", "24h Konsultasyon", "Academy", "KOLINKA Services", "Institusyon"], login: "Mag-log in", heroTitle: "Sama-sama nating ipagtanggol ang iyong karapatan sa trabaho sa Korea", heroSub: "Mag-sign up gamit ang isang larawan ng pasaporte, at makakuha ng tulong sa visa at legal, 24-oras na AI konsultasyon at edukasyon sa paninirahan sa 11 wika.", ctaJoin: "Mabilis na sign-up", ctaCounsel: "24h AI konsultasyon" }
  };
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  window.nfilToast = function (msg) {
    var t = document.createElement("div");
    t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2600);
  };

  /* ---------- language ---------- */
  var SITE = document.documentElement.getAttribute("data-site") || "ko";
  var current = SITE;
  /* nfiu.kr 단독 사이트: 다국어 페이지는 기존 다국어 사이트(NFIL)로 연결 */
  var ALT_BASE = "http://www.nfiu.store/";
  function altFor(code) { var m = document.querySelector('meta[name="nfil-alt-' + code + '"]'); var p = m ? m.getAttribute("content") : ""; return p ? ALT_BASE + p : ""; }
  function save(code) { try { localStorage.setItem("nfil-lang", code); } catch (e) {} }
  function pick(code) {
    var alt = altFor(code);
    if (code !== SITE && alt) { save(code); location.href = alt; return; }
    if (code === SITE && current !== SITE) { save(code); location.reload(); return; }
    applyLang(code);
  }
  function applyLang(code) {
    current = code;
    var t = T[code] || T.ko;
    if (code !== SITE) $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var m = /^nav(\d)$/.exec(k);
      var v = m ? t.nav[+m[1]] : t[k];
      if (v) el.textContent = v;
    });
    var cur = LANGS.filter(function (l) { return l[0] === code; })[0] || LANGS[0];
    var lc = $("#langCur"); if (lc) lc.textContent = cur[1];
    $$(".lang").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-lang") === code); });
    var note = $("#langNote"); if (note) note.hidden = code === SITE;
    document.documentElement.lang = code;
    save(code);
  }
  function initLang() {
    var grid = $("#langGrid"); if (!grid) return;
    LANGS.forEach(function (l) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "lang"; b.setAttribute("data-lang", l[0]);
      b.innerHTML = "<b></b><span></span>";
      b.firstChild.textContent = l[1]; b.lastChild.textContent = l[2];
      b.addEventListener("click", function () { pick(l[0]); $("#langPanel").hidden = true; $("#langBtn").setAttribute("aria-expanded", "false"); });
      grid.appendChild(b);
    });
    $("#langBtn").addEventListener("click", function () {
      var p = $("#langPanel"); p.hidden = !p.hidden;
      this.setAttribute("aria-expanded", String(!p.hidden));
    });
    var saved = "";
    try { saved = localStorage.getItem("nfil-lang") || ""; } catch (e) {}
    if (!saved) {
      var nav = (navigator.language || SITE).slice(0, 2);
      saved = T[nav] ? nav : (nav === "fi" ? "tl" : SITE);
    }
    if (!T[saved] || (saved !== SITE && altFor(saved))) saved = SITE;
    applyLang(saved);
  }

  /* ---------- mobile menu ---------- */
  function initMenu() {
    var b = $("#menuBtn"), g = $("#gnb"); if (!b || !g) return;
    b.addEventListener("click", function () { g.classList.toggle("open"); b.setAttribute("aria-expanded", String(g.classList.contains("open"))); });
  }

  /* ---------- tabs: [data-tabs] > .tab[data-tab] + [data-panel] ---------- */
  function initTabs() {
    $$("[data-tabs]").forEach(function (box) {
      var tabs = $$(".tab", box), panels = $$("[data-panel]", box);
      function show(id) {
        tabs.forEach(function (t) { var on = t.getAttribute("data-tab") === id; t.classList.toggle("on", on); t.setAttribute("aria-selected", String(on)); });
        panels.forEach(function (p) { p.hidden = p.getAttribute("data-panel") !== id; });
      }
      tabs.forEach(function (t) { t.addEventListener("click", function () { show(t.getAttribute("data-tab")); }); });
      var h = (location.hash || "").slice(1);
      var byHash = tabs.filter(function (t) { return t.getAttribute("data-tab") === h; })[0];
      if (tabs[0]) show((byHash || tabs.filter(function (t) { return t.classList.contains("on"); })[0] || tabs[0]).getAttribute("data-tab"));
      window.addEventListener("hashchange", function () {
        var hh = location.hash.slice(1);
        if (tabs.some(function (t) { return t.getAttribute("data-tab") === hh; })) show(hh);
      });
    });
  }

  /* ---------- mock forms ---------- */
  function initForms() {
    $$("form[data-mock]").forEach(function (f) {
      f.addEventListener("submit", function (e) { e.preventDefault(); nfilToast(f.getAttribute("data-mock")); });
    });
    $$("[data-toast]").forEach(function (b) {
      b.addEventListener("click", function (e) { if (b.tagName === "A") e.preventDefault(); nfilToast(b.getAttribute("data-toast")); });
    });
  }

  /* ---------- OCR mock ---------- */
  function initOcr() {
    var b = $("#ocrBtn"); if (!b) return;
    b.addEventListener("click", function () {
      var s = $("#ocrScan"); s.textContent = "여권 정보를 읽는 중…";
      setTimeout(function () { $("#ocrResult").hidden = false; s.textContent = "인식 완료 · 내용을 확인해 주세요"; $("#ocrResult").scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 700);
    });
  }

  /* ---------- tier select ---------- */
  function initTier() {
    var radios = $$("input[name=tier]"); if (!radios.length) return;
    var info = {
      general: ["일반회원", "무료", "AI 챗봇 상담 · 비자 대행 정상가 · 코링카 일반 이용", false],
      associate: ["준회원", "1,500원 (심사)", "AI + 게시판 상담 · 비자 행정 30% 할인 쿠폰 · 유학 서비스 할인", false],
      regular: ["정회원", "월 3,900원", "1:1 전담 노무사 무료 상담 · 비자 행정 처리비용 50% 할인 · 법률 자문단 무상 지원 · 복지 6종 · 잡매칭 우선 추천 · 여행 할인", true]
    };
    function upd() {
      var v = (radios.filter(function (r) { return r.checked; })[0] || radios[0]).value;
      var i = info[v];
      $("#tierName").textContent = i[0]; $("#tierFee").textContent = i[1]; $("#tierBen").textContent = i[2];
      var pay = $("#payBox"); if (pay) pay.hidden = !i[3];
    }
    radios.forEach(function (r) { r.addEventListener("change", upd); }); upd();
  }

  /* ---------- chatbot ---------- */
  var QA = {
    univ: ["대학교 정보 좀 알려주세요.", "한국 대학 진학을 준비하시는군요. 전공·지역별 대학과 학과, 등록금·장학금, TOPIK·영어 성적 요건, 원서 접수 일정까지 정리해 드릴 수 있습니다. 희망 전공과 희망 지역, 현재 한국어 수준을 알려주시면 조건에 맞는 학교를 골라 안내해 드립니다."],
    admis: ["입학 상담을 받고 싶어요.", "1:1 입학 상담을 신청하시면 담당 상담사가 최종 학력, 희망 전공·지역, 한국어(TOPIK)·영어 성적을 확인해 지원 가능한 대학과 입학 절차를 안내해 드립니다. 여권 사본, 최종 학력 증명서(번역본), 성적표를 준비해 두시면 상담이 빠릅니다. 지금 접수해 드릴까요?"],
    wage: ["임금을 2개월째 못 받았어요.", "임금체불은 고용노동부에 진정을 제기할 수 있습니다. 근로계약서, 급여명세서, 출퇴근 기록, 통장 입금 내역을 준비하세요. 임금채권은 3년이 지나면 청구가 어려우니 빨리 진행하는 것이 좋습니다. 진정서 작성을 도와드릴까요?"],
    sev: ["퇴직금은 어떻게 계산해요?", "같은 사업장에서 1년 이상, 주 15시간 이상 일했다면 퇴직금 대상입니다. 기본 계산은 30일분 평균임금 × 근속연수입니다. E-9 근로자는 출국만기보험으로 일부가 지급될 수 있습니다. 아래 간이 계산기로 예상 금액을 확인해 보세요."],
    acc: ["일하다 다쳤어요. 산재 신청은?", "업무 중 다쳤다면 근로복지공단에 산재(요양급여) 신청을 할 수 있으며, 사업주 동의가 없어도 신청할 수 있습니다. 먼저 치료를 받고, 사고 장소·시간·목격자를 기록해 두세요. 신청서 작성은 조합 노무사가 도와드립니다."],
    min: ["최저임금은 얼마예요?", "2026년 최저임금은 시간당 10,320원입니다. 주 40시간 근무 기준 월 환산액은 주휴수당을 포함해 약 215만 원입니다. 숙식비 공제가 있다면 근로계약서 내용을 함께 확인해 보세요."],
    move: ["사업장을 바꾸고 싶어요.", "E-9 근로자의 사업장 변경은 사유와 횟수 제한이 있습니다. 임금체불·폭행 등 사업주 귀책 사유가 있으면 변경이 인정될 수 있습니다. 개인 상황에 따라 달라지므로 전문가 1:1 상담으로 연결해 드릴까요?"],
    hit: ["사장님이 때렸어요.", "SYS"]
  };
  function initChat() {
    var log = $("#chatLog"); if (!log) return;
    function add(cls, text, sub) {
      var d = document.createElement("div"); d.className = "bub " + cls; d.textContent = text;
      if (sub) { var s = document.createElement("small"); s.textContent = sub; d.appendChild(s); }
      log.appendChild(d); log.scrollTop = log.scrollHeight;
    }
    $$("[data-q]").forEach(function (b) {
      b.addEventListener("click", function () {
        var qa = QA[b.getAttribute("data-q")];
        add("me", qa[0]);
        setTimeout(function () {
          if (qa[1] === "SYS") {
            add("sys", "폭행·인권침해는 민감 사안으로 분류되어 조합 소속 노무사·변호사에게 자동 배정됩니다. 지금 위험하다면 112에 바로 신고하세요. 아래 '전문가 1:1 비밀상담'에서 증빙을 첨부할 수 있습니다.");
          } else { add("ai", qa[1]); }
        }, 450);
      });
    });
    var f = $("#chatForm");
    if (f) f.addEventListener("submit", function (e) {
      e.preventDefault(); var i = $("#chatInput"); if (!i.value.trim()) return;
      add("me", i.value.trim()); i.value = "";
      setTimeout(function () { add("ai", "질문을 확인했습니다. 목업에서는 자주 묻는 질문 버튼으로 답변 예시를 볼 수 있습니다. 실제 서비스에서는 11개 언어로 즉시 답변하고, 해결되지 않으면 전문가에게 연결합니다."); }, 450);
    });
  }

  /* ---------- severance calculator ---------- */
  function initCalc() {
    var b = $("#calcBtn"); if (!b) return;
    b.addEventListener("click", function () {
      var w = parseFloat(($("#calcWage").value || "").replace(/,/g, "")) || 0;
      var m = parseFloat($("#calcMonths").value) || 0;
      var out = $("#calcOut");
      if (m < 12) { out.textContent = "근속 1년 미만은 퇴직금 대상이 아닙니다."; return; }
      var amt = Math.round(w * (m / 12) / 1000) * 1000;
      out.textContent = "예상 퇴직금 약 " + amt.toLocaleString("ko-KR") + "원 (월평균임금 × 근속연수 기준 간이 계산)";
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLang(); initMenu(); initTabs(); initForms(); initOcr(); initTier(); initChat(); initCalc();
  });
})();
