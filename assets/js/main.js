(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var PROJECTS = {
    farmwork: {
      kicker: "GenAI | Google Hackathon Winner",
      title: "Farmwork: AI Agri Assistant",
      summary: "Built for Agentic AI Day 2025, where it won the Google Hackathon.",
      problem: "Indian farmers face fragmented agricultural knowledge, limited local-language support and little access to real-time crop intelligence.",
      approach: "A multilingual, voice-enabled conversational assistant using LLMs and RAG pipelines to deliver local-language, location-based crop guidance.",
      result: "Winner of the Google Hackathon at Agentic AI Day 2025.",
      stack: ["LLMs", "RAG", "Voice", "Multilingual", "Agentic AI"],
      code: "https://github.com/bindhushree-m/AI-Powered-Agri-Assistant-Agentic-AI-Day-2025"
    },
    reqintel: {
      kicker: "GenAI | Bosch",
      title: "Requirement Intelligence Platform",
      summary: "An AI-powered platform I led from vision to launch.",
      problem: "Mapping requirements across product versions was manual, slow and error-prone, which made impact assessment unreliable.",
      approach: "Vector embeddings and semantic analysis to automatically map requirements across versions, with release milestones defined across global engineering teams.",
      result: "40% less manual analysis effort, better impact-assessment accuracy and 80% better project evaluation efficiency through workflow automation.",
      stack: ["Python", "Vector Embeddings", "Semantic Analysis", "Product Ownership"]
    },
    rag: {
      kicker: "GenAI and Data | Bosch",
      title: "RAG Data Pipeline & Context Catalogue",
      summary: "The data foundation behind GenAI assistants for engineers.",
      problem: "Engineers needed trustworthy answers, but the relevant knowledge sat in many disconnected, inconsistent sources.",
      approach: "Owned the pipeline layer and a context catalogue that ingest, clean and enrich 20 sources to feed RAG-based assistants and analytics.",
      result: "Reliable retrieval for GenAI assistants and reusable data for analytics, plus AI training sessions that drove adoption across teams.",
      stack: ["Python", "SQL", "RAG", "LLMs", "Vector Embeddings"]
    },
    sil: {
      kicker: "Data and ML | Bosch",
      title: "SiL Validation with Anomaly Detection",
      summary: "Smarter software-in-the-loop validation.",
      problem: "Validation depended heavily on physical hardware, which slowed test cycles.",
      approach: "Built SiL validation models that use predictive analytics and anomaly detection to catch issues in simulation.",
      result: "Reduced hardware dependency and cut test cycle time by 30%.",
      stack: ["Python", "Predictive Analytics", "Anomaly Detection", "Simulation"]
    },
    iot: {
      kicker: "IoT and Cloud | IEEE Publication",
      title: "Cloud-Based Health Tracking",
      summary: "Heart rate monitoring and GPS tracking system, published with IEEE.",
      problem: "Connected health and safety use cases need continuous monitoring and location awareness that people can rely on.",
      approach: "An IoT solution with real-time analytics and a cloud-based architecture for streaming and storing health and location data.",
      result: "A practical, published implementation of IoT integration for real-world healthcare and safety applications.",
      stack: ["IoT", "Cloud", "Real-time Analytics", "Python"]
    },
    telegram: {
      kicker: "Research | Research Paper",
      title: "Telegram UX Intelligence Research",
      summary: "A user-research study of the Telegram application.",
      problem: "Users struggled with navigation complexity, visual inconsistency and limited customization.",
      approach: "Conducted user research to identify usability gaps, then designed an improved interface with simpler navigation flows, standardized UI components and customizable themes.",
      result: "A redesigned, more accessible interface backed by research findings.",
      stack: ["User Research", "UX Design", "Accessibility", "Prototyping"]
    }
  };

  var root = document.documentElement;
  var themeBtn = $("#themeToggle");
  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  var nav = $("#nav");
  var progress = $("#progress");
  var toTop = $("#toTop");
  function onScroll() {
    var y = window.scrollY;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    nav.classList.toggle("scrolled", y > 8);
    toTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); });

  var menuBtn = $("#menuBtn");
  var links = $("#links");
  function closeMenu() {
    links.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
  menuBtn.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  $$("a", links).forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  var sectionLinks = {};
  $$("a[href^='#']", links).forEach(function (a) { sectionLinks[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          Object.keys(sectionLinks).forEach(function (k) { sectionLinks[k].classList.remove("active"); });
          var l = sectionLinks[en.target.id];
          if (l) l.classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { spy.observe(s); });
  }

  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = Math.min((i % 4) * 70, 210) + "ms";
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  var typed = $("#typed");
  var phrases = ["Software Engineer", "RAG & GenAI Builder", "Data & Analytics Engineer", "Product-minded Problem Solver"];
  if (reduced) {
    typed.textContent = phrases[0];
  } else {
    var p = 0, c = 0, del = false;
    (function tick() {
      var word = phrases[p];
      c += del ? -1 : 1;
      typed.textContent = word.slice(0, c);
      var wait = del ? 35 : 80;
      if (!del && c === word.length) { del = true; wait = 1600; }
      else if (del && c === 0) { del = false; p = (p + 1) % phrases.length; wait = 350; }
      setTimeout(tick, wait);
    })();
  }

  var photo = $("#photoWrap");
  if (photo && !reduced && window.matchMedia("(hover: hover)").matches) {
    photo.parentNode.addEventListener("mousemove", function (e) {
      var r = photo.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      photo.style.transform = "perspective(900px) rotateY(" + (x * 8) + "deg) rotateX(" + (-y * 8) + "deg)";
    });
    photo.parentNode.addEventListener("mouseleave", function () { photo.style.transform = ""; });
  }

  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduced) { el.textContent = target + suffix; return; }
    var start = null, dur = 1400;
    function step(t) {
      if (start === null) start = t;
      var k = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var statsEl = $("#stats");
  if (statsEl && "IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        $$("[data-count]", statsEl).forEach(countUp);
        so.disconnect();
      }
    }, { threshold: 0.4 });
    so.observe(statsEl);
  } else if (statsEl) {
    $$("[data-count]", statsEl).forEach(countUp);
  }

  $$(".role-head").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var body = btn.parentNode.querySelector(".role-body");
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      body.hidden = open;
    });
  });

  var filterBtns = $$(".chip-btn");
  var cards = $$(".card");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
      cards.forEach(function (c) {
        var cats = c.getAttribute("data-cat").split(" ");
        c.classList.toggle("hide", f !== "all" && cats.indexOf(f) === -1);
      });
    });
  });

  var modal = $("#modal");
  var lastFocus = null;
  function openProject(id) {
    var d = PROJECTS[id];
    if (!d) return;
    $("#modalKicker").textContent = d.kicker;
    $("#modalTitle").textContent = d.title;
    $("#modalSummary").textContent = d.summary;
    $("#modalProblem").textContent = d.problem;
    $("#modalApproach").textContent = d.approach;
    $("#modalResult").textContent = d.result;
    var stack = $("#modalStack");
    stack.innerHTML = "";
    d.stack.forEach(function (s) {
      var span = document.createElement("span");
      span.textContent = s;
      stack.appendChild(span);
    });
    var code = $("#modalCode");
    code.hidden = !d.code;
    if (d.code) code.href = d.code;
    lastFocus = document.activeElement;
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
  }
  cards.forEach(function (card) {
    card.addEventListener("click", function () { openProject(card.getAttribute("data-id")); });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProject(card.getAttribute("data-id")); }
    });
  });
  function closeModal() {
    if (typeof modal.close === "function") modal.close(); else modal.removeAttribute("open");
    if (lastFocus) lastFocus.focus();
  }
  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });

  var skillBtns = $$(".skill");
  var note = $("#skillNote");
  var clearBtn = $("#skillClear");
  var items = $$(".role, .card");
  var activeSkill = null;
  function applySkill(skill) {
    activeSkill = skill;
    skillBtns.forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-skill") === skill); });
    clearBtn.hidden = !skill;
    if (!skill) {
      items.forEach(function (i) { i.classList.remove("match", "dim"); });
      note.textContent = "";
      return;
    }
    var hits = 0;
    items.forEach(function (i) {
      var has = i.getAttribute("data-skills").split(" ").indexOf(skill) !== -1;
      i.classList.toggle("match", has);
      i.classList.toggle("dim", !has);
      if (has) hits++;
    });
    var label = skillBtns.filter(function (b) { return b.getAttribute("data-skill") === skill; })[0].textContent;
    note.textContent = hits
      ? label + " is used in " + hits + " role" + (hits > 1 ? "s" : "") + " or projects, highlighted in Experience and Projects."
      : label + " is a skill I work with day to day, but it isn't tied to a specific item above.";
    if (!hits) { items.forEach(function (i) { i.classList.remove("dim"); }); }
  }
  skillBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var s = b.getAttribute("data-skill");
      applySkill(activeSkill === s ? null : s);
    });
  });
  clearBtn.addEventListener("click", function () { applySkill(null); });

  var search = $("#skillSearch");
  search.addEventListener("input", function () {
    var q = search.value.trim().toLowerCase();
    skillBtns.forEach(function (b) { b.classList.toggle("gone", q && b.textContent.toLowerCase().indexOf(q) === -1); });
    $$(".group").forEach(function (g) {
      var any = $$(".skill", g).some(function (b) { return !b.classList.contains("gone"); });
      g.classList.toggle("gone", !any);
    });
  });

  $$(".flip").forEach(function (f) {
    f.addEventListener("click", function () {
      var on = f.getAttribute("aria-pressed") === "true";
      f.setAttribute("aria-pressed", String(!on));
    });
  });

  var copyBtn = $("#copyEmail");
  copyBtn.addEventListener("click", function () {
    var email = copyBtn.getAttribute("data-email");
    var hint = $("#copyHint");
    function done(msg) {
      hint.textContent = msg;
      copyBtn.classList.add("done");
      setTimeout(function () { hint.textContent = "Click to copy"; copyBtn.classList.remove("done"); }, 2000);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(function () { done("Copied to clipboard"); }, function () { window.location.href = "mailto:" + email; });
    } else {
      window.location.href = "mailto:" + email;
    }
  });

  var form = $("#contactForm");
  var status = $("#formStatus");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.elements.name.value, msg = form.elements.message.value;
    window.location.href = "mailto:bindhushree0407@gmail.com?subject=" +
      encodeURIComponent("Portfolio message from " + name) + "&body=" + encodeURIComponent(msg);
    status.className = "form-status ok";
    status.textContent = "Your email app should open. If it doesn't, copy my address from this page.";
  });

  $("#year").textContent = new Date().getFullYear();
})();
