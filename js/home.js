(function () {
  "use strict";
  var menu = document.querySelector(".all-menu"), toast = document.querySelector(".toast"), timer;
  document.getElementById("open-menu").addEventListener("click", function () { menu.showModal(); });
  menu.addEventListener("click", function (e) {
    if (e.target === menu || e.target.closest(".close, a, [data-soon]")) menu.close();
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-soon]");
    if (!b) return;
    toast.textContent = b.dataset.soon + " 안내는 준비 중입니다.";
    clearTimeout(timer);
    timer = setTimeout(function () { toast.textContent = ""; }, 2500);
  });
})();
