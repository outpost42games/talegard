/* ============================================================================
 * Talegard Legal Documentation Page Controller (legal.html)
 * ========================================================================== */
(function () {
  "use strict";

  var dict = window.TALEGARD_I18N || {};
  var currentLang = "hu";

  function resolveInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = (params.get("lang") || "").toLowerCase();
      if (q === "hu" || q === "en") {
        localStorage.setItem("talegard_lang", q);
        return q;
      }
      var stored = (localStorage.getItem("talegard_lang") || "").toLowerCase();
      if (stored === "hu" || stored === "en") return stored;
    } catch (_e) {}
    return "hu";
  }

  function renderSectionBlocks(containerId, blocks) {
    var container = document.getElementById(containerId);
    if (!container) return;
    var nodes = (blocks || []).map(function (blk) {
      var wrap = document.createElement("div");
      wrap.className = "legal-block";
      var h3 = document.createElement("h3");
      h3.textContent = blk.h;
      var ul = document.createElement("ul");
      (blk.items || []).forEach(function (item) {
        var li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
      });
      wrap.appendChild(h3);
      wrap.appendChild(ul);
      return wrap;
    });
    container.replaceChildren.apply(container, nodes);
  }

  function applyLanguage(lang) {
    currentLang = (lang === "en") ? "en" : "hu";
    try {
      localStorage.setItem("talegard_lang", currentLang);
    } catch (_e) {}

    var t = dict[currentLang] || dict.hu;
    document.documentElement.lang = currentLang;
    document.title = t.legalPageTitle;

    var map = {
      legalBackHome: t.legalBackHome,
      legalPageHeading: t.legalPageHeading,
      legalPrivacyHeading: t.legalPrivacyHeading,
      legalTosHeading: t.legalTosHeading,
      legalLicensesHeading: t.legalLicensesHeading,
      navPrivacyLink: t.legalBtnPrivacy,
      navTosLink: t.legalBtnTos,
      navLicensesLink: t.legalBtnLicenses,
      footerCopy: t.footerCopy,
      footerContact: t.footerContact,
      footerNoCookies: t.footerNoCookies
    };
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = map[id];
    });

    var langBtns = document.querySelectorAll("[data-lang]");
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].classList.toggle("active", langBtns[i].getAttribute("data-lang") === currentLang);
    }

    renderSectionBlocks("privacyBody", t.legalPrivacyBody);
    renderSectionBlocks("tosBody", t.legalTosBody);
  }

  function loadLicenses() {
    var pre = document.getElementById("licensesPre");
    if (!pre) return;
    fetch("assets/LICENSES.txt")
      .then(function (resp) {
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        return resp.text();
      })
      .then(function (txt) {
        pre.textContent = txt;
      })
      .catch(function () {
        pre.textContent = "LICENSES.txt could not be loaded.";
      });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var langBtns = document.querySelectorAll("[data-lang]");
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener("click", function (ev) {
        applyLanguage(ev.currentTarget.getAttribute("data-lang"));
      });
    }
    applyLanguage(resolveInitialLang());
    loadLicenses();
  });
})();
