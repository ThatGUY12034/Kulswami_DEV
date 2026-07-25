// ═══ Kulswami Builders & Developers — demo interactions ═══
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── Navbar: solid background after scroll ── */
  var navbar = document.getElementById("navbar");
  var backTop = document.getElementById("backTop");

  function onScroll() {
    var y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 40);
    backTop.classList.toggle("visible", y > 600);
    highlightNav();
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ── Mobile menu ── */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");

  navToggle.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  navLinks.addEventListener("click", function (e) {
    if (e.target.closest("a")) {
      navLinks.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ── Active nav link based on section in view ── */
  var sections = Array.prototype.slice.call(document.querySelectorAll("section[id]"));
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));

  function highlightNav() {
    var pos = window.scrollY + 120;
    var current = sections[0] ? sections[0].id : "";
    sections.forEach(function (sec) {
      if (sec.offsetTop <= pos) current = sec.id;
    });
    links.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }

  /* ── Scroll reveal ── */
  var revealEls = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ── Animated counters ── */
  var counters = document.querySelectorAll(".stat-num");
  var counterObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        counterObserver.unobserve(entry.target);
        animateCount(entry.target);
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach(function (el) { counterObserver.observe(el); });

  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (prefersReducedMotion) {
      el.textContent = target.toLocaleString("en-IN");
      return;
    }
    var duration = 1600;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString("en-IN");
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ── Project filter ── */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var filter = btn.getAttribute("data-filter");
      projectCards.forEach(function (card) {
        var show = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  /* ── Testimonial slider ── */
  var slides = document.getElementById("slides");
  var slideEls = slides.children;
  var dotsWrap = document.getElementById("sliderDots");
  var current = 0;
  var autoTimer = null;

  for (var i = 0; i < slideEls.length; i++) {
    (function (idx) {
      var dot = document.createElement("button");
      dot.className = "dot" + (idx === 0 ? " active" : "");
      dot.setAttribute("aria-label", "Go to testimonial " + (idx + 1));
      dot.addEventListener("click", function () { goTo(idx); restartAuto(); });
      dotsWrap.appendChild(dot);
    })(i);
  }
  var dots = dotsWrap.children;

  function goTo(idx) {
    current = (idx + slideEls.length) % slideEls.length;
    slides.style.transform = "translateX(-" + current * 100 + "%)";
    for (var d = 0; d < dots.length; d++) {
      dots[d].classList.toggle("active", d === current);
    }
  }

  document.getElementById("prevSlide").addEventListener("click", function () { goTo(current - 1); restartAuto(); });
  document.getElementById("nextSlide").addEventListener("click", function () { goTo(current + 1); restartAuto(); });

  function restartAuto() {
    if (prefersReducedMotion) return;
    clearInterval(autoTimer);
    autoTimer = setInterval(function () { goTo(current + 1); }, 6000);
  }
  restartAuto();

  /* ── Contact form (demo only — no backend yet) ── */
  var form = document.getElementById("contactForm");
  var formNote = document.getElementById("formNote");
  var submitBtn = document.getElementById("submitBtn");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    setTimeout(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Enquiry";
      formNote.textContent = "Thank you! Our team will contact you within one business day.";
      form.reset();
      setTimeout(function () { formNote.textContent = ""; }, 6000);
    }, 900);
  });

  /* ── Back to top ── */
  backTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  onScroll();
})();
