/* Avicen Health — progressive enhancement only.
   Everything below is optional: with JavaScript off the site still reads,
   navigates, and opens its FAQ answers. */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Header settles onto a solid background once scrolled ---- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---- Mobile navigation ----
     The panel is hidden with `visibility` as well as a transform, so its links
     are not reachable by keyboard while it is closed. */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    var isOpen = function () {
      return toggle.getAttribute("aria-expanded") === "true";
    };
    var setNav = function (open, returnFocus) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
      document.body.style.overflow = open ? "hidden" : "";
      toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
      if (open) {
        var first = nav.querySelector("a");
        if (first) first.focus();
      } else if (returnFocus) {
        toggle.focus();
      }
    };

    toggle.addEventListener("click", function () {
      setNav(!isOpen());
    });

    /* A tap on a link, or anywhere outside the panel, closes it. */
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNav(false);
    });
    document.addEventListener("click", function (e) {
      if (!isOpen()) return;
      if (!nav.contains(e.target) && !toggle.contains(e.target)) setNav(false, true);
    });

    addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) setNav(false, true);
    });

    /* Widening past the breakpoint must not leave the page scroll-locked. */
    addEventListener("resize", function () {
      if (window.innerWidth > 900 && isOpen()) setNav(false);
    });
  }

  /* ---- Stagger indices, so CSS can offset each child's delay ---- */
  document.querySelectorAll(".stagger, .checklist").forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (child, i) {
      child.style.setProperty("--i", i);
    });
  });

  /* ---- Scroll reveal ---- */
  var targets = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---- Contact form composes an email; there is no server to post to ---- */
  var form = document.querySelector("[data-mailto]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var get = function (n) {
        var f = form.elements[n];
        return f && f.value ? f.value.trim() : "";
      };
      var service = get("service");
      var subject = "Website enquiry" + (service ? " — " + service : "");
      var body = [
        "Full Name: " + get("name"),
        "Email Address: " + get("email"),
        "Phone Number: " + get("phone"),
        "Service of Interest: " + service,
        "",
        "Message:",
        get("message")
      ].join("\n");

      window.location.href = form.getAttribute("data-mailto")
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(body);
    });
  }
})();
