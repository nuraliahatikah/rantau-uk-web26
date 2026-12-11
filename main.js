(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- scroll progress + back to top ---------- */
  var progressWrap = document.querySelector(".scroll-progress");
  var progressBar = document.getElementById("scroll-progress-bar");
  var toTop = document.getElementById("to-top");
  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    if (progressBar) progressBar.style.transform = "scaleX(" + pct + ")";
    if (toTop) toTop.hidden = window.scrollY < 600;
  }
  if (progressWrap) window.addEventListener("scroll", onScroll, { passive: true });
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
  }
  onScroll();

  /* ---------- EN / BM language toggle ---------- */
  // Elements opt in with data-bm="<malay>" — the original English stays in
  // the markup, so nothing from content.json is ever lost.
  var currentLang = "en";
  var langToggle = document.getElementById("lang-toggle");
  var langThumb = langToggle ? langToggle.querySelector(".lang-toggle__thumb") : null;
  var i18nEls = Array.prototype.slice.call(document.querySelectorAll("[data-bm]"));
  i18nEls.forEach(function (el) { el.dataset.en = el.textContent; });
  function setLang(lang) {
    var bm = lang === "bm";
    i18nEls.forEach(function (el) {
      el.textContent = bm ? el.dataset.bm : el.dataset.en;
    });
    if (langThumb) langThumb.textContent = bm ? "BM" : "EN";
    if (langToggle) langToggle.setAttribute("aria-pressed", String(bm));
    document.documentElement.lang = bm ? "ms" : "en-GB";
  }
  if (langToggle) {
    langToggle.addEventListener("click", function () {
      setLang(langToggle.getAttribute("aria-pressed") === "true" ? "en" : "bm");
    });
  }

  /* ---------- mobile nav ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------- scroll reveals ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- count-up stats ---------- */
  var counters = document.querySelectorAll("[data-count]");
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var plain = el.hasAttribute("data-plain");
    if (reduced || plain) {
      el.textContent = (plain ? target : target.toLocaleString("en-GB")) + suffix;
      return;
    }
    var start = null, dur = 1200;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = Math.round(target * eased);
      el.textContent = val.toLocaleString("en-GB") + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window && !reduced) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

  /* ---------- programme tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
  function selectTab(tab) {
    tabs.forEach(function (t) {
      var selected = t === tab;
      t.classList.toggle("is-active", selected);
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) panel.hidden = !selected;
    });
    tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { selectTab(tab); });
    tab.addEventListener("keydown", function (e) {
      var dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (dir) {
        e.preventDefault();
        selectTab(tabs[(i + dir + tabs.length) % tabs.length]);
      }
    });
  });

  /* ---------- boarding-pass countdown ---------- */
  var cd = document.getElementById("boarding-countdown");
  if (cd) {
    var target = new Date("2027-06-12T11:00:00+01:00"); // 11:00 UK time (BST)
    function tickCountdown() {
      var days = Math.ceil((target - Date.now()) / 86400000);
      cd.textContent = days > 0 ? days.toLocaleString("en-GB") + " days to go" : "It's festival time!";
    }
    tickCountdown();
    setInterval(tickCountdown, 60000);
  }

  /* ---------- form helper ---------- */
  function bindForm(formId, successId) {
    var form = document.getElementById(formId);
    if (!form) return;
    var success = document.getElementById(successId);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      ["name", "email"].forEach(function (name) {
        var input = form.elements[name];
        var err = form.querySelector("#" + formId + "-" + name + "-err");
        var valid = input.value.trim() !== "" &&
          (name !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()));
        input.setAttribute("aria-invalid", valid ? "false" : "true");
        if (err) err.hidden = valid;
        if (!valid && ok) { input.focus(); ok = false; }
      });
      if (!ok) return;
      if (success) {
        var name = form.elements.name.value.trim().split(" ")[0];
        success.textContent = "Terima kasih, " + name + "! This is a demo form — nothing was stored or sent. See you at Festival Rantau 2027! 🎪";
        success.hidden = false;
      }
      form.reset();
    });
  }
  bindForm("join-form", "join-success");
  bindForm("ticket-form", "tk-success");

  /* ---------- ticket modal ---------- */
  var modal = document.getElementById("ticket-modal");
  var ticketForm = document.getElementById("ticket-form");
  var lastFocus = null;
  function openModal(ticketType) {
    lastFocus = document.activeElement;
    if (ticketType) {
      var sel = document.getElementById("tk-type");
      Array.prototype.forEach.call(sel.options, function (opt) {
        if (opt.text.indexOf(ticketType) === 0) sel.value = opt.value;
      });
    }
    var tkSuccess = document.getElementById("tk-success");
    if (tkSuccess) tkSuccess.hidden = true;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("tk-name").focus();
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll("[data-buy]").forEach(function (btn) {
    btn.addEventListener("click", function () { openModal(btn.getAttribute("data-buy")); });
  });
  // "Get Festival Rantau tickets" hero CTA opens the demo checkout too
  var heroTicketCta = document.querySelector('a[href="#tickets"].btn--red');
  if (heroTicketCta) {
    heroTicketCta.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(null);
    });
  }
  modal.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
    if (e.key === "Tab" && !modal.hidden) {
      var focusables = modal.querySelectorAll("button, input, select, a[href]");
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
