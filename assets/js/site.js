(function () {
  function initBackTop() {
    const backTop = document.getElementById("backTop");
    if (!backTop) return;

    function toggleBackTop() {
      if (window.scrollY > 500) {
        backTop.classList.add("show");
      } else {
        backTop.classList.remove("show");
      }
    }

    window.addEventListener("scroll", toggleBackTop);
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    toggleBackTop();
  }

  function initFAQ() {
    const faqButtons = document.querySelectorAll(".faq-btn");
    if (!faqButtons.length) return;

    faqButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const item = btn.closest(".faq-item");
        if (!item) return;
        item.classList.toggle("active");
      });
    });
  }

  function smoothAnchorOffset() {
    const links = document.querySelectorAll('a[href^="#"]');
    if (!links.length) return;

    links.forEach(function (link) {
      link.addEventListener("click", function (e) {
        const href = link.getAttribute("href");
        if (!href || href === "#") return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();

        const topbar = document.querySelector(".topbar");
        const offset = topbar ? topbar.offsetHeight + 12 : 0;
        const targetTop =
          target.getBoundingClientRect().top + window.pageYOffset - offset;

        window.scrollTo({
          top: targetTop,
          behavior: "smooth"
        });
      });
    });
  }

  function activeNavHighlight() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll('.nav a[href^="#"]');
    if (!sections.length || !navLinks.length) return;

    function updateActiveLink() {
      const topbar = document.querySelector(".topbar");
      const offset = topbar ? topbar.offsetHeight + 40 : 100;
      let currentId = "";

      sections.forEach(function (section) {
        const top = section.offsetTop - offset;
        const height = section.offsetHeight;
        if (window.scrollY >= top && window.scrollY < top + height) {
          currentId = section.getAttribute("id");
        }
      });

      navLinks.forEach(function (link) {
        link.classList.remove("is-active");
        if (link.getAttribute("href") === "#" + currentId) {
          link.classList.add("is-active");
        }
      });
    }

    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink();
  }

  function initExternalLinkGuard() {
    const links = document.querySelectorAll("a[href]");
    links.forEach(function (link) {
      const href = link.getAttribute("href");
      if (!href) return;
      if (
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      ) {
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
      }
    });
  }

  function initPage() {
    initBackTop();
    initFAQ();
    smoothAnchorOffset();
    activeNavHighlight();
    initExternalLinkGuard();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPage);
  } else {
    initPage();
  }

  window.SiteUtils = {
    qs(selector, scope = document) {
      return scope.querySelector(selector);
    },
    qsa(selector, scope = document) {
      return Array.from(scope.querySelectorAll(selector));
    },
    setActive(buttons, currentValue, key = "value") {
      buttons.forEach(function (btn) {
        btn.classList.toggle("active", btn.dataset[key] === currentValue);
      });
    }
  };
})();
