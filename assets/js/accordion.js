(function () {
  "use strict";

  document.querySelectorAll(".accordion").forEach((acc) => {
    const items = acc.querySelectorAll(".accordion-item");

    items.forEach((item, idx) => {
      const trigger = item.querySelector(".accordion-trigger");
      const content = item.querySelector(".accordion-content");
      if (!trigger || !content) return;

      trigger.setAttribute("aria-expanded", "false");
      trigger.setAttribute("aria-controls", `acc-panel-${idx}`);
      content.setAttribute("id", `acc-panel-${idx}`);
      content.setAttribute("role", "region");

      const toggle = () => {
        const isOpen = item.classList.contains("is-open");
        items.forEach((other) => {
          other.classList.remove("is-open");
          const c = other.querySelector(".accordion-content");
          const t = other.querySelector(".accordion-trigger");
          if (c) c.style.maxHeight = "0";
          if (t) t.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("is-open");
          content.style.maxHeight = content.scrollHeight + "px";
          trigger.setAttribute("aria-expanded", "true");
        }
      };

      trigger.addEventListener("click", toggle);
      trigger.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          const all = Array.from(acc.querySelectorAll(".accordion-trigger"));
          const i = all.indexOf(trigger);
          const dir = e.key === "ArrowDown" ? 1 : -1;
          all[(i + dir + all.length) % all.length].focus();
        }
      });
    });
  });
})();
