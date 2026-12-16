/* nfiu.kr 보조 스크립트
   - 공통 스크립트(common.js)가 만든 언어 목록을 nfiu.store 다국어 페이지로 연결
   - 상단 고정 헤더를 고려한 부드러운 앵커 이동
   - 서브메뉴가 있는 메뉴는 키보드/모바일에서도 열리도록 처리 */
(function () {
  "use strict";

  /* 1) 앵커 이동: 고정 헤더 높이만큼 여백 확보하며 부드럽게 이동 */
  function headerOffset() {
    var hd = document.querySelector(".hd");
    return (hd ? hd.getBoundingClientRect().height : 84) + 16;
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href").slice(1);
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    var top = el.getBoundingClientRect().top + window.pageYOffset - headerOffset();
    window.scrollTo({ top: top > 0 ? top : 0, behavior: "smooth" });
    if (history.replaceState) history.replaceState(null, "", "#" + id);
    /* 모바일 메뉴가 열려 있었다면 닫기 */
    var g = document.getElementById("gnb"), b = document.getElementById("menuBtn");
    if (g && g.classList.contains("open")) {
      g.classList.remove("open");
      if (b) b.setAttribute("aria-expanded", "false");
    }
  });

  /* 2) 데스크톱: 서브메뉴 키보드 접근(포커스 시 표시) */
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var g = document.getElementById("gnb"), b = document.getElementById("menuBtn");
    if (g && g.classList.contains("open")) {
      g.classList.remove("open");
      if (b) { b.setAttribute("aria-expanded", "false"); b.focus(); }
    }
  });
})();

/* 3) 일자리 카드: 유형 필터 */
(function () {
  "use strict";
  var list = document.getElementById("jobList");
  if (!list) return;
  var btns = Array.prototype.slice.call(document.querySelectorAll(".fbtn[data-filter]"));
  var cards = Array.prototype.slice.call(list.querySelectorAll(".job"));
  btns.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-filter");
      btns.forEach(function (o) {
        var on = o === b;
        o.classList.toggle("on", on);
        o.setAttribute("aria-pressed", String(on));
      });
      cards.forEach(function (c) {
        c.hidden = !(f === "all" || c.getAttribute("data-kind") === f);
      });
    });
  });
})();
