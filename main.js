(function () {
  "use strict";
  var cfg = window.MASKINI || {};
  var ua = navigator.userAgent || "";
  var isAndroid = /Android/i.test(ua);
  var isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isMobile = isAndroid || isIOS || /Mobi/i.test(ua);
  var available = !!cfg.apkUrl;

  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  // Every download link points at the APK (or, if none yet, stays on the page).
  $$(".js-download").forEach(function (a) {
    if (available) {
      a.href = cfg.apkUrl;
      a.setAttribute("download", "Maskini.apk");
      a.addEventListener("click", function () {
        // After the browser starts the download, show the install steps.
        setTimeout(function () {
          var el = document.getElementById("install");
          if (el && isAndroid) el.scrollIntoView({ behavior: "smooth" });
        }, 900);
      });
    } else {
      a.href = "#install";
    }
  });

  var big = $(".btn-big");
  if (big) big.removeAttribute("data-state");
  var label = $(".js-btn-label");
  var sub = $(".js-btn-sub");

  if (!available) {
    if (big) { big.setAttribute("aria-disabled", "true"); big.removeAttribute("href"); }
    if (label) label.textContent = "Coming soon";
    if (sub) sub.textContent = "Android · free";
  } else if (sub) {
    var bits = ["v" + (cfg.version || "")];
    if (cfg.sizeMB) bits.push(cfg.sizeMB + " MB");
    bits.push("free");
    sub.textContent = bits.join(" · ");
  }

  // Version line under the button.
  var meta = $(".js-meta");
  if (meta) {
    var parts = [];
    if (cfg.minAndroid) parts.push(cfg.minAndroid);
    if (cfg.released) parts.push("Updated " + cfg.released);
    meta.textContent = parts.join(" · ");
    if (cfg.sha256) {
      var br = document.createElement("br");
      var code = document.createElement("code");
      code.textContent = "SHA-256 " + cfg.sha256;
      meta.appendChild(br);
      meta.appendChild(code);
    }
  }
  $$(".js-min-android").forEach(function (el) { if (cfg.minAndroid) el.textContent = cfg.minAndroid; });

  // Device hints: iPhone can't install APKs; desktops get a QR code.
  var note = $(".js-device-note");
  if (isIOS && note) {
    note.hidden = false;
    note.textContent = "Maskini is Android only for now. Open this page on an Android phone to install it.";
  } else if (!isMobile && available) {
    var qr = $(".js-qr");
    if (qr) qr.hidden = false;
  }
})();
