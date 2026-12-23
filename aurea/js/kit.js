/* ==========================================================================
   ÁUREA · Landing promocional del Kit · Especial de Navidad
   - Vigencia de la promo: hasta el 26/12/2026 23:59 (hora de Argentina).
   - Pasada esa fecha se oculta la oferta y se muestra el valor general.
   - Enlaces de compra por WhatsApp con mensaje precargado.
   ========================================================================== */
(function () {
  "use strict";

  var PROMO_END = new Date("2026-12-27T02:59:59Z"); // 26/12/2026 23:59 en Argentina (UTC-3)
  var WA_NUMBER = "5491131404044";
  var MSG_PROMO = "Hola Fernando, quiero comprar el Kit Áurea con la promo navideña ($45.000 ARS / 45 USD hasta el 26 de diciembre).";
  var MSG_GENERAL = "Hola Fernando, quiero consultar por el Kit Áurea.";

  function waLink(message) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
  }

  function applyPromoState() {
    var remaining = PROMO_END.getTime() - Date.now();
    var expired = remaining <= 0;

    document.querySelectorAll("[data-promo-only]").forEach(function (el) {
      el.hidden = expired;
    });
    document.querySelectorAll("[data-general-only]").forEach(function (el) {
      el.hidden = !expired;
    });
    document.querySelectorAll(".kit-wa-cta").forEach(function (el) {
      el.href = waLink(expired ? MSG_GENERAL : MSG_PROMO);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    });

    if (!expired) {
      var days = Math.ceil(remaining / 86400000);
      var label = remaining <= 86400000
        ? "Último día"
        : (days === 1 ? "Queda 1 día" : "Quedan " + days + " días");
      document.querySelectorAll("[data-kit-countdown]").forEach(function (el) {
        el.textContent = label;
      });
    }
  }

  function initFanTilt() {
    var hero = document.querySelector(".kp-hero");
    var fan = document.querySelector(".kit-fan");
    if (!hero || !fan) return;
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    var raf = null;
    var tx = 0;
    var ty = 0;
    hero.addEventListener("pointermove", function (event) {
      var rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      tx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      ty = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      if (raf) return;
      raf = window.requestAnimationFrame(function () {
        raf = null;
        fan.style.transform = "perspective(1100px) rotateY(" + (tx * 3.5).toFixed(2) + "deg) rotateX(" + (-ty * 2.5).toFixed(2) + "deg)";
      });
    });
    hero.addEventListener("pointerleave", function () {
      fan.style.transform = "";
    });
  }

  function init() {
    applyPromoState();
    initFanTilt();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
