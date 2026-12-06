/* ============================================================================
 * Talegard Public Landing Page Controller (Cookie-free, XSS-safe DOM updates)
 * ========================================================================== */
(function () {
  "use strict";

  var cfg = window.TALEGARD_CONFIG || {};
  var dict = window.TALEGARD_I18N || {};
  var currentLang = "hu";
  var activePlatform = detectOS();
  var latestRelease = null;
  var releaseLoadFailed = false;
  var releaseList = [];
  var lightboxIndex = 0;
  var heroTimer = null;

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

  function detectOS() {
    var ua = (navigator.userAgent || "").toLowerCase();
    var plat = (navigator.platform || "").toLowerCase();
    if (ua.indexOf("steamos") !== -1 || ua.indexOf("steam deck") !== -1 || ua.indexOf("valve") !== -1) {
      return "steamos";
    }
    if (ua.indexOf("win") !== -1 || plat.indexOf("win") !== -1) {
      return "windows";
    }
    if (ua.indexOf("mac") !== -1 || plat.indexOf("mac") !== -1) {
      return "macos";
    }
    return "linux";
  }

  function formatBytes(bytes) {
    var b = Number(bytes) || 0;
    if (b <= 0) return "-";
    var mb = b / (1024 * 1024);
    if (mb >= 1024) return (mb / 1024).toFixed(2) + " GB";
    return mb.toFixed(1) + " MB";
  }

  function formatDate(isoStr, lang) {
    if (!isoStr) return "-";
    try {
      var d = new Date(isoStr);
      if (isNaN(d.getTime())) return isoStr;
      return d.toLocaleDateString(lang === "hu" ? "hu-HU" : "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
    } catch (_e) {
      return isoStr;
    }
  }

  function findLauncherAsset(assets, platform) {
    if (!Array.isArray(assets) || assets.length === 0) return null;
    var launcherAssets = assets.filter(function (a) {
      var n = (a.name || "").toLowerCase();
      return n.indexOf("launcher") !== -1;
    });
    var pool = launcherAssets.length > 0 ? launcherAssets : assets;

    var patterns = {
      windows: ["win", ".exe", ".msi"],
      linux: ["linux", "x86_64", "appimage"],
      steamos: ["linux", "x86_64", "steamos", "appimage"],
      macos: ["mac", "darwin", ".dmg", "universal"]
    };
    var pats = patterns[platform] || patterns.linux;
    for (var i = 0; i < pool.length; i++) {
      var name = (pool[i].name || "").toLowerCase();
      if (name === "manifest.json") continue;
      for (var j = 0; j < pats.length; j++) {
        if (name.indexOf(pats[j]) !== -1) return pool[i];
      }
    }
    return null;
  }

  function setText(id, val) {
    var el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function renderPillars(t) {
    var grid = document.getElementById("pillarsGrid");
    if (!grid) return;
    var nodes = (t.pillars || []).map(function (p) {
      var card = document.createElement("article");
      card.className = "card";
      var h3 = document.createElement("h3");
      h3.textContent = p.title;
      var body = document.createElement("p");
      body.textContent = p.body;
      card.appendChild(h3);
      card.appendChild(body);
      return card;
    });
    grid.replaceChildren.apply(grid, nodes);
  }

  function renderGallery() {
    var grid = document.getElementById("galleryGrid");
    if (!grid) return;
    var shots = cfg.screenshots || [];
    var nodes = shots.map(function (s, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "card gallery-card";
      btn.setAttribute("aria-label", currentLang === "hu" ? s.captionHu : s.captionEn);
      btn.addEventListener("click", function () {
        openLightbox(idx);
      });

      var img = document.createElement("img");
      img.src = s.src;
      img.alt = currentLang === "hu" ? s.altHu : s.altEn;
      img.loading = "lazy";

      var cap = document.createElement("div");
      cap.className = "gallery-caption";
      cap.textContent = currentLang === "hu" ? s.captionHu : s.captionEn;

      btn.appendChild(img);
      btn.appendChild(cap);
      return btn;
    });
    grid.replaceChildren.apply(grid, nodes);
  }

  function openLightbox(idx) {
    var shots = cfg.screenshots || [];
    if (shots.length === 0) return;
    lightboxIndex = (idx + shots.length) % shots.length;
    var s = shots[lightboxIndex];
    var lb = document.getElementById("lightbox");
    var img = document.getElementById("lightboxImg");
    var cap = document.getElementById("lightboxCaption");
    if (img) {
      img.src = s.src;
      img.alt = currentLang === "hu" ? s.altHu : s.altEn;
    }
    if (cap) cap.textContent = currentLang === "hu" ? s.captionHu : s.captionEn;
    if (lb) lb.hidden = false;
  }

  function closeLightbox() {
    var lb = document.getElementById("lightbox");
    if (lb) lb.hidden = true;
  }

  function renderSteps(t) {
    var grid = document.getElementById("stepsGrid");
    if (!grid) return;
    var nodes = (t.steps || []).map(function (st) {
      var card = document.createElement("article");
      card.className = "card";
      var badge = document.createElement("span");
      badge.className = "step-num display-font";
      badge.textContent = st.num;
      var h3 = document.createElement("h3");
      h3.textContent = st.title;
      var p = document.createElement("p");
      p.textContent = st.body;
      card.appendChild(badge);
      card.appendChild(h3);
      card.appendChild(p);
      return card;
    });
    grid.replaceChildren.apply(grid, nodes);
  }

  function renderDownloadPanel() {
    var t = dict[currentLang] || dict.hu;
    var panel = document.getElementById("releasePanel");
    if (!panel) return;

    var tabButtons = document.querySelectorAll("[data-platform]");
    for (var i = 0; i < tabButtons.length; i++) {
      var b = tabButtons[i];
      var isAct = b.getAttribute("data-platform") === activePlatform;
      b.classList.toggle("active", isAct);
      b.setAttribute("aria-selected", isAct ? "true" : "false");
    }

    var wrap = document.createElement("div");
    var platformLabels = {
      windows: "Windows (64-bit)",
      linux: "Linux (x86_64)",
      steamos: "SteamOS / Steam Deck",
      macos: "macOS"
    };

    if (latestRelease && !releaseLoadFailed) {
      var meta = document.createElement("div");
      meta.className = "release-meta";

      var mVer = document.createElement("span");
      mVer.textContent = t.dlLatestVersionLabel + " ";
      var mVerStrong = document.createElement("strong");
      mVerStrong.textContent = latestRelease.tag_name || latestRelease.name || "v0.6.0-playtest.1";
      mVer.appendChild(mVerStrong);

      var mDate = document.createElement("span");
      mDate.textContent = t.dlReleaseDateLabel + " ";
      var mDateStrong = document.createElement("strong");
      mDateStrong.textContent = formatDate(latestRelease.published_at, currentLang);
      mDate.appendChild(mDateStrong);

      var asset = findLauncherAsset(latestRelease.assets || [], activePlatform);
      var mSize = document.createElement("span");
      mSize.textContent = t.dlFileSizeLabel + " ";
      var mSizeStrong = document.createElement("strong");
      mSizeStrong.textContent = asset ? formatBytes(asset.size) : "-";
      mSize.appendChild(mSizeStrong);

      meta.appendChild(mVer);
      meta.appendChild(mDate);
      meta.appendChild(mSize);
      wrap.appendChild(meta);

      var dlLink = document.createElement("a");
      dlLink.className = "btn btn-primary";
      dlLink.rel = "noopener noreferrer";
      if (asset && asset.browser_download_url) {
        dlLink.href = asset.browser_download_url;
        dlLink.textContent = t.dlDownloadBtnPrefix + platformLabels[activePlatform];
      } else {
        dlLink.href = latestRelease.html_url || cfg.releasesPageUrl;
        dlLink.target = "_blank";
        dlLink.textContent = t.dlFallbackBtn;
      }
      wrap.appendChild(dlLink);
    } else if (releaseLoadFailed) {
      var fbTitle = document.createElement("h3");
      fbTitle.textContent = t.dlFallbackTitle;
      fbTitle.style.marginTop = "0";
      fbTitle.style.color = "var(--text-gold)";
      var fbBody = document.createElement("p");
      fbBody.textContent = t.dlFallbackBody;
      fbBody.style.color = "var(--text-dim)";
      var fbLink = document.createElement("a");
      fbLink.className = "btn btn-primary";
      fbLink.href = cfg.releasesPageUrl;
      fbLink.target = "_blank";
      fbLink.rel = "noopener noreferrer";
      fbLink.textContent = t.dlFallbackBtn;
      wrap.appendChild(fbTitle);
      wrap.appendChild(fbBody);
      wrap.appendChild(fbLink);
    } else {
      var loadP = document.createElement("p");
      loadP.textContent = t.dlLoading;
      loadP.style.color = "var(--text-dim)";
      wrap.appendChild(loadP);
    }

    var guideData = (t.dlPlatformGuides || {})[activePlatform];
    if (guideData) {
      var details = document.createElement("details");
      details.className = "guide-box";
      details.open = true;
      var summary = document.createElement("summary");
      summary.textContent = guideData.title;
      var ol = document.createElement("ol");
      (guideData.steps || []).forEach(function (stepTxt) {
        var li = document.createElement("li");
        li.textContent = stepTxt;
        ol.appendChild(li);
      });
      details.appendChild(summary);
      details.appendChild(ol);
      wrap.appendChild(details);
    }

    panel.replaceChildren(wrap);
  }

  function renderSysReq(t) {
    setText("sysReqTitle", t.sysReqTitle);
    var table = document.getElementById("sysReqTable");
    if (!table) return;
    var thead = document.createElement("thead");
    var htr = document.createElement("tr");
    (t.sysReqHeaders || []).forEach(function (h) {
      var th = document.createElement("th");
      th.textContent = h;
      htr.appendChild(th);
    });
    thead.appendChild(htr);

    var tbody = document.createElement("tbody");
    (t.sysReqRows || []).forEach(function (row) {
      var tr = document.createElement("tr");
      row.forEach(function (cell) {
        var td = document.createElement("td");
        td.textContent = cell;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.replaceChildren(thead, tbody);
  }

  function renderChangelog(t) {
    var list = document.getElementById("changelogList");
    if (!list) return;
    if (!Array.isArray(releaseList) || releaseList.length === 0) {
      var emptyCard = document.createElement("div");
      emptyCard.className = "card";
      var p = document.createElement("p");
      p.textContent = t.changelogEmpty;
      emptyCard.appendChild(p);
      list.replaceChildren(emptyCard);
      return;
    }

    var nodes = releaseList.slice(0, 5).map(function (rel) {
      var card = document.createElement("article");
      card.className = "card changelog-entry";
      var h3 = document.createElement("h3");
      h3.textContent = (rel.tag_name || rel.name || "Release") + " — " + formatDate(rel.published_at, currentLang);
      var pre = document.createElement("pre");
      pre.textContent = (rel.body || "").trim() || "-";
      card.appendChild(h3);
      card.appendChild(pre);
      return card;
    });
    list.replaceChildren.apply(list, nodes);
  }

  function renderFaq(t) {
    var list = document.getElementById("faqList");
    if (!list) return;
    var nodes = (t.faqs || []).map(function (item) {
      var det = document.createElement("details");
      det.className = "faq-item";
      var sum = document.createElement("summary");
      sum.textContent = item.q;
      var p = document.createElement("p");
      p.textContent = item.a;
      det.appendChild(sum);
      det.appendChild(p);
      return det;
    });
    list.replaceChildren.apply(list, nodes);
  }

  function applyLanguage(lang) {
    currentLang = (lang === "en") ? "en" : "hu";
    try {
      localStorage.setItem("talegard_lang", currentLang);
    } catch (_e) {}

    var t = dict[currentLang] || dict.hu;
    document.documentElement.lang = currentLang;
    document.title = t.pageTitle;

    setText("navAbout", t.navAbout);
    setText("navJoin", t.navJoin);
    setText("navDownload", t.navDownload);
    setText("navChangelog", t.navChangelog);
    setText("navFaq", t.navFaq);
    setText("navLegal", t.navLegal);

    setText("heroBadge", t.heroBadge);
    setText("heroSubtitle", t.heroSubtitle);
    setText("heroDesc", t.heroDesc);
    setText("ctaDownload", t.ctaDownload);
    setText("ctaDiscord", t.ctaDiscord);
    setText("heroPrivacyNote", t.heroPrivacyNote);

    setText("aboutTitle", t.aboutTitle);
    setText("aboutLead", t.aboutLead);
    setText("galleryTitle", t.galleryTitle);
    setText("galleryLead", t.galleryLead);
    setText("joinTitle", t.joinTitle);
    setText("joinLead", t.joinLead);
    setText("joinDiscordBtn", t.joinDiscordBtn);
    setText("dlTitle", t.dlTitle);
    setText("dlLead", t.dlLead);
    setText("changelogTitle", t.changelogTitle);
    setText("changelogLead", t.changelogLead);
    setText("faqTitle", t.faqTitle);

    setText("legalSummaryTitle", t.legalSummaryTitle);
    setText("legalSummaryDesc", t.legalSummaryDesc);
    setText("legalBtnPrivacy", t.legalBtnPrivacy);
    setText("legalBtnTos", t.legalBtnTos);
    setText("legalBtnLicenses", t.legalBtnLicenses);

    setText("footerCopy", t.footerCopy);
    setText("footerContact", t.footerContact);
    setText("footerNoCookies", t.footerNoCookies);
    setText("footerPrivacyLink", t.legalBtnPrivacy);
    setText("footerTosLink", t.legalBtnTos);
    setText("footerLicensesLink", t.legalBtnLicenses);

    var langBtns = document.querySelectorAll("[data-lang]");
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].classList.toggle("active", langBtns[i].getAttribute("data-lang") === currentLang);
    }

    renderPillars(t);
    renderGallery();
    renderSteps(t);
    renderDownloadPanel();
    renderSysReq(t);
    renderChangelog(t);
    renderFaq(t);
  }

  function fetchReleases() {
    var repo = cfg.githubRepo || "outpost42games/talegard";
    fetch("https://api.github.com/repos/" + repo + "/releases/latest", {
      headers: { Accept: "application/vnd.github+json" }
    })
      .then(function (resp) {
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        return resp.json();
      })
      .then(function (data) {
        latestRelease = data;
        releaseLoadFailed = false;
        renderDownloadPanel();
      })
      .catch(function () {
        releaseLoadFailed = true;
        renderDownloadPanel();
      });

    fetch("https://api.github.com/repos/" + repo + "/releases?per_page=5", {
      headers: { Accept: "application/vnd.github+json" }
    })
      .then(function (resp) {
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        return resp.json();
      })
      .then(function (arr) {
        if (Array.isArray(arr)) {
          releaseList = arr;
          renderChangelog(dict[currentLang] || dict.hu);
        }
      })
      .catch(function () {
        releaseList = [];
        renderChangelog(dict[currentLang] || dict.hu);
      });
  }

  function initHeroSlideshow() {
    var host = document.getElementById("heroSlideshow");
    if (!host) return;
    var shots = cfg.screenshots || [];
    if (shots.length === 0) return;

    var imgs = shots.map(function (s, idx) {
      var img = document.createElement("img");
      img.className = "hero-slide" + (idx === 0 ? " is-active" : "");
      img.src = s.src;
      img.alt = "";
      img.setAttribute("aria-hidden", "true");
      img.loading = idx === 0 ? "eager" : "lazy";
      img.decoding = "async";
      host.appendChild(img);
      return img;
    });

    if (imgs.length <= 1) return;
    var activeIdx = 0;
    if (heroTimer) {
      clearInterval(heroTimer);
    }
    heroTimer = window.setInterval(function () {
      imgs[activeIdx].classList.remove("is-active");
      activeIdx = (activeIdx + 1) % imgs.length;
      imgs[activeIdx].classList.add("is-active");
    }, 6500);
  }

  function init() {
    var discordUrl = cfg.discordInviteUrl || "https://discord.gg/s48meUWCPr";
    var dLinks = document.querySelectorAll("[data-discord-link]");
    for (var i = 0; i < dLinks.length; i++) {
      dLinks[i].setAttribute("href", discordUrl);
    }

    var langBtns = document.querySelectorAll("[data-lang]");
    for (var j = 0; j < langBtns.length; j++) {
      langBtns[j].addEventListener("click", function (ev) {
        applyLanguage(ev.currentTarget.getAttribute("data-lang"));
      });
    }

    var tabBtns = document.querySelectorAll("[data-platform]");
    for (var k = 0; k < tabBtns.length; k++) {
      tabBtns[k].addEventListener("click", function (ev) {
        activePlatform = ev.currentTarget.getAttribute("data-platform");
        renderDownloadPanel();
      });
    }

    var menuBtn = document.getElementById("menuToggle");
    var navLinks = document.getElementById("navLinks");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("open");
      });
      navLinks.addEventListener("click", function () {
        navLinks.classList.remove("open");
      });
    }

    var lbClose = document.getElementById("lightboxClose");
    var lbPrev = document.getElementById("lightboxPrev");
    var lbNext = document.getElementById("lightboxNext");
    var lb = document.getElementById("lightbox");
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { openLightbox(lightboxIndex - 1); });
    if (lbNext) lbNext.addEventListener("click", function () { openLightbox(lightboxIndex + 1); });
    if (lb) {
      lb.addEventListener("click", function (ev) {
        if (ev.target === lb) closeLightbox();
      });
    }
    document.addEventListener("keydown", function (ev) {
      if (lb && !lb.hidden) {
        if (ev.key === "Escape") closeLightbox();
        else if (ev.key === "ArrowLeft") openLightbox(lightboxIndex - 1);
        else if (ev.key === "ArrowRight") openLightbox(lightboxIndex + 1);
      }
    });

    initHeroSlideshow();
    applyLanguage(resolveInitialLang());
    fetchReleases();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
