(function () {
  "use strict";

  // Hamburger toggle
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("is-open");
      navLinks.classList.toggle("is-open");
      const expanded = hamburger.classList.contains("is-open");
      hamburger.setAttribute("aria-expanded", expanded);
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        hamburger.classList.remove("is-open");
        navLinks.classList.remove("is-open");
      });
    });
  }

  // Active link based on current page
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === path || (path === "" && href === "index.html")) {
      a.classList.add("active");
    }
  });

  // Back-to-top
  const backTop = document.querySelector(".back-to-top");
  if (backTop) {
    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY > 400) backTop.classList.add("is-visible");
        else backTop.classList.remove("is-visible");
      },
      { passive: true },
    );
    backTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Print
  document.querySelectorAll(".print-button").forEach((b) => {
    b.addEventListener("click", () => window.print());
  });

  // Citation tooltips: populate data-ref-text from a small reference DB
  const refs = window.PORTFOLIO_REFS || {};
  document.querySelectorAll(".cite").forEach((c) => {
    const key = c.getAttribute("data-ref");
    if (key && refs[key]) c.setAttribute("data-ref-text", refs[key]);
  });
})();

// Reading progress bar — opt-in: pages include a .reading-progress element
(function () {
  const bar = document.querySelector(".reading-progress__fill");
  if (!bar) return;
  const update = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = pct + "%";
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
