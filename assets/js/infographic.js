(function () {
  "use strict";

  // Eco infographic node interactions (homepage)
  document.querySelectorAll(".eco-node").forEach((node, i) => {
    node.style.animationDelay = `${i * 0.6}s`;
    node.addEventListener("click", () => {
      const href = node.getAttribute("data-href");
      if (href) {
        const ripple = document.createElement("span");
        ripple.className = "ripple-effect";
        node.appendChild(ripple);
        setTimeout(() => {
          window.location.href = href;
        }, 280);
      }
    });
    node.addEventListener("mouseenter", () => {
      const tooltipId = node.getAttribute("data-tooltip");
      const tooltip = document.getElementById(tooltipId);
      if (tooltip) tooltip.classList.add("is-visible");
    });
    node.addEventListener("mouseleave", () => {
      const tooltipId = node.getAttribute("data-tooltip");
      const tooltip = document.getElementById(tooltipId);
      if (tooltip) tooltip.classList.remove("is-visible");
    });
  });

  // Animate SVG line draw on intersect for ecology svg
  const ecoSvg = document.querySelector(".eco-svg");
  if (ecoSvg) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            ecoSvg.querySelectorAll(".eco-line").forEach((line, i) => {
              line.style.animationDelay = `${i * 0.18}s`;
              line.classList.add("animate");
            });
            obs.unobserve(ecoSvg);
          }
        });
      },
      { threshold: 0.2 },
    );
    obs.observe(ecoSvg);
  }
})();
