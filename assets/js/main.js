/* ==========================================================================
   Zhuolong Zhang Homepage — Theme, Copy, BibTeX, News Expand, ScrollSpy, Reveal
   ========================================================================== */

(function () {
  const root = document.documentElement;
  const isZh = root.lang && root.lang.toLowerCase().startsWith("zh");

  // 1. Theme Initialization & Toggle
  function getPreferredTheme() {
    const saved = localStorage.getItem("zzl-theme");
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const sunIcon = document.getElementById("icon-sun");
    const moonIcon = document.getElementById("icon-moon");
    if (sunIcon && moonIcon) {
      sunIcon.style.display = theme === "dark" ? "block" : "none";
      moonIcon.style.display = theme === "dark" ? "none" : "block";
    }
  }

  applyTheme(getPreferredTheme());

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(root.getAttribute("data-theme") || "light");

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        localStorage.setItem("zzl-theme", next);
        applyTheme(next);
      });
    }

    // 2. Preserve section hash when switching language (/ <-> /zh/)
    const langBtn = document.getElementById("lang-switch");
    if (langBtn) {
      langBtn.addEventListener("click", function (e) {
        const hash = window.location.hash;
        if (hash) {
          e.preventDefault();
          window.location.href = langBtn.getAttribute("href") + hash;
        }
      });
    }

    // 3. Mobile Nav Toggle
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("nav-links");
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener("click", function () {
        navLinks.classList.toggle("open");
      });
      navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          navLinks.classList.remove("open");
        });
      });
    }

    // 4. Toast Helper
    const toast = document.getElementById("toast");
    let toastTimer = null;
    function showToast(msg) {
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toast.classList.remove("show");
      }, 2200);
    }

    // 5. Email Copy Button
    document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const email = btn.getAttribute("data-copy-email");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(function () {
            showToast(isZh ? "已复制邮箱：" + email : "Copied email: " + email);
          });
        } else {
          window.location.href = "mailto:" + email;
        }
      });
    });

    // 6. BibTeX Drawers & Copy
    document.querySelectorAll("[data-bib-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const targetId = btn.getAttribute("data-bib-toggle");
        const drawer = document.getElementById(targetId);
        if (drawer) {
          drawer.classList.toggle("open");
        }
      });
    });

    document.querySelectorAll("[data-bib-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const pre = btn.parentElement.querySelector("pre");
        if (!pre) return;
        navigator.clipboard.writeText(pre.textContent.trim()).then(function () {
          showToast(isZh ? "已复制 BibTeX 引用" : "BibTeX copied to clipboard");
        });
      });
    });

    // 7. News Expand / Collapse Toggle
    const newsBtn = document.getElementById("news-toggle-btn");
    if (newsBtn) {
      const hiddenItems = document.querySelectorAll(".news-item.news-extra");
      let expanded = false;
      newsBtn.addEventListener("click", function () {
        expanded = !expanded;
        hiddenItems.forEach(function (item) {
          item.classList.toggle("news-hidden", !expanded);
        });
        const label = newsBtn.querySelector("span");
        if (label) {
          label.textContent = expanded
            ? newsBtn.getAttribute("data-less")
            : newsBtn.getAttribute("data-more");
        }
      });
    }

    // 8. ScrollSpy & Back-to-Top Button
    const sections = document.querySelectorAll("section[id]");
    const navItems = document.querySelectorAll(".nav-links a[href^='#']");
    const backTopBtn = document.getElementById("back-to-top");

    if (backTopBtn) {
      backTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    function onScroll() {
      const scrollPos = window.scrollY + 130;
      if (sections.length && navItems.length) {
        let currentId = sections[0].id;
        sections.forEach(function (sec) {
          if (sec.offsetTop <= scrollPos) {
            currentId = sec.id;
          }
        });
        navItems.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + currentId);
        });
      }
      if (backTopBtn) {
        backTopBtn.classList.toggle("visible", window.scrollY > 420);
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // 9. Subtle Section Entrance Reveal
    if ("IntersectionObserver" in window && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      const targets = document.querySelectorAll(".section");
      targets.forEach(function (el) {
        el.classList.add("reveal-ready");
      });
      const observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      targets.forEach(function (el) {
        observer.observe(el);
      });
    }
  });
})();
