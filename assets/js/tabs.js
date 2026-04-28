(function () {
  "use strict";

  document.querySelectorAll(".tabs").forEach((tabs) => {
    const buttons = tabs.querySelectorAll(".tab-button");
    const panels = tabs.querySelectorAll(".tab-panel");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        buttons.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-selected", b === btn);
        });
        panels.forEach((p) => {
          const active = p.getAttribute("data-tab") === target;
          if (active) {
            p.style.display = "block";
            requestAnimationFrame(() => p.classList.add("is-active"));
          } else {
            p.classList.remove("is-active");
            setTimeout(() => {
              p.style.display = "none";
            }, 250);
          }
        });
      });
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const idx = Array.from(buttons).indexOf(btn);
          const dir = e.key === "ArrowRight" ? 1 : -1;
          const next = buttons[(idx + dir + buttons.length) % buttons.length];
          next.focus();
          next.click();
        }
      });
    });

    if (buttons.length && !tabs.querySelector(".tab-button.is-active")) {
      buttons[0].click();
    }
  });
})();
