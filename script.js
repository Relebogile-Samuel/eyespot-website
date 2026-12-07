/* =========================================================
   EyeSpot Camera Installation — site interactions
   ========================================================= */

(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  var mobileMenu = document.getElementById("mobile-menu");

  /* ---------- Sticky header state ---------- */
  var ticking = false;

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        if (header) {
          header.classList.toggle("is-scrolled", window.scrollY > 8);
        }
        updateActiveNav();
        ticking = false;
      });
      ticking = true;
    }
  }

  /* ---------- Active nav link ---------- */
  var sections = Array.prototype.slice.call(
    document.querySelectorAll("main section[id]")
  );
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".nav a[href^='#']")
  );

  function updateActiveNav() {
    if (!sections.length || !navLinks.length) return;

    var position = window.scrollY + 150;
    var currentId = "";

    sections.forEach(function (section) {
      if (position >= section.offsetTop) {
        currentId = section.id;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.toggle(
        "is-active",
        link.getAttribute("href") === "#" + currentId
      );
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Mobile menu ---------- */
  function setMenu(open, returnFocus) {
    if (!navToggle || !mobileMenu) return;

    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);

    if (!open && returnFocus) {
      navToggle.focus();
    }
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenu(!isOpen, false);
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false, false);
      });
    });

    document.addEventListener("click", function (event) {
      if (
        navToggle.getAttribute("aria-expanded") === "true" &&
        !mobileMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenu(false, false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false, true);
      }
    });

    var desktopQuery = window.matchMedia("(min-width: 1025px)");
    var handleDesktop = function (event) {
      if (event.matches) setMenu(false, false);
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleDesktop);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(handleDesktop);
    }
  }

  /* ---------- Scroll reveal ---------- */
  var revealItems = Array.prototype.slice.call(
    document.querySelectorAll(".reveal")
  );

  if ("IntersectionObserver" in window && revealItems.length) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* ---------- Camera feed clock (South African time) ---------- */
  var feedStamp = document.getElementById("feed-stamp");

  if (feedStamp) {
    var timeFormatter;

    try {
      timeFormatter = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Johannesburg",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      });
    } catch (error) {
      timeFormatter = new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      });
    }

    var updateClock = function () {
      feedStamp.textContent = timeFormatter
        .format(new Date())
        .replace(",", "")
        .toUpperCase();
    };

    updateClock();
    window.setInterval(updateClock, 1000);
  }

  /* ---------- FAQ: one open at a time ---------- */
  var faqItems = Array.prototype.slice.call(
    document.querySelectorAll(".faq-item")
  );

  faqItems.forEach(function (item) {
    var summary = item.querySelector("summary");
    if (!summary) return;

    summary.addEventListener("click", function () {
      // item.open is still the previous state here, before the browser opens it.
      if (item.open) return;

      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* ---------- Package buttons pre-fill the quote form ---------- */
  var packageSelect = document.getElementById("package");
  var quoteCard = document.getElementById("quote");

  document.querySelectorAll("[data-package]").forEach(function (button) {
    button.addEventListener("click", function () {
      if (!packageSelect) return;

      var value = button.getAttribute("data-package");
      var hasOption = Array.prototype.some.call(
        packageSelect.options,
        function (option) {
          return option.value === value;
        }
      );

      if (hasOption) packageSelect.value = value;

      if (quoteCard) {
        quoteCard.classList.remove("is-highlighted");
        // Restart the highlight animation.
        void quoteCard.offsetWidth;
        quoteCard.classList.add("is-highlighted");
        window.setTimeout(function () {
          quoteCard.classList.remove("is-highlighted");
        }, 2200);
      }
    });
  });

  /* ---------- Quote form → WhatsApp ---------- */
  var quoteForm = document.getElementById("quote-form");
  var formStatus = document.getElementById("form-status");

  if (quoteForm) {
    quoteForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!quoteForm.checkValidity()) {
        quoteForm.reportValidity();
        if (formStatus) {
          formStatus.textContent = "Please complete your name and phone number so we can reach you.";
          formStatus.className = "form-status is-error";
        }
        return;
      }

      var data = new FormData(quoteForm);
      var get = function (key) {
        return String(data.get(key) || "").trim();
      };

      var lines = [
        "Hi EyeSpot, I'd like a free site assessment and quote.",
        "",
        "Name: " + get("name"),
        "Phone: " + get("phone")
      ];

      if (get("email")) lines.push("Email: " + get("email"));
      if (get("property")) lines.push("Property type: " + get("property"));
      if (get("package")) lines.push("Package: " + get("package"));
      if (get("message")) lines.push("", "Message: " + get("message"));

      lines.push("", "Please contact me to arrange a free assessment.");

      var url =
        "https://wa.me/27724951021?text=" +
        encodeURIComponent(lines.join("\n"));

      // noopener keeps this page safe; ignore the null return value that comes with it.
      window.open(url, "_blank", "noopener,noreferrer");

      if (formStatus) {
        formStatus.textContent =
          "Opening WhatsApp with your details — just press send.";
        formStatus.className = "form-status";
      }
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
