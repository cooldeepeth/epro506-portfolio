(function () {
  "use strict";

  // IntersectionObserver for .animate-on-scroll
  const animObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          animObs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -50px 0px" },
  );

  document
    .querySelectorAll(".animate-on-scroll")
    .forEach((el) => animObs.observe(el));

  // CountUp animation
  function animateCount(
    el,
    target,
    duration = 2000,
    suffix = "",
    prefix = "",
    decimals = 0,
  ) {
    const start = performance.now();
    const update = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const raw = eased * target;
      const value =
        decimals > 0 ? raw.toFixed(decimals) : Math.round(raw).toLocaleString();
      el.textContent = prefix + value + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  const countObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const el = e.target;
          const target = parseFloat(el.getAttribute("data-count"));
          const suffix = el.getAttribute("data-suffix") || "";
          const prefix = el.getAttribute("data-prefix") || "";
          const dur = parseInt(el.getAttribute("data-duration") || "2000", 10);
          const decimals = parseInt(
            el.getAttribute("data-decimals") || "0",
            10,
          );
          if (!isNaN(target))
            animateCount(el, target, dur, suffix, prefix, decimals);
          countObs.unobserve(el);
        }
      });
    },
    { threshold: 0.4 },
  );

  document
    .querySelectorAll("[data-count]")
    .forEach((el) => countObs.observe(el));

  // Bar fills
  const barObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          barObs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.3 },
  );
  document.querySelectorAll(".bar-fill").forEach((b) => barObs.observe(b));

  // SVG line draw animation
  const svgObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.animation = "drawLine 1.5s ease forwards";
          svgObs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.2 },
  );
  document.querySelectorAll(".draw-line").forEach((p) => svgObs.observe(p));

  // GSAP hero parallax (if available)
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    const hero = document.querySelector(".hero");
    if (hero) {
      gsap.from(".hero-content > *", {
        y: 40,
        opacity: 0,
        stagger: 0.18,
        duration: 1.1,
        ease: "power3.out",
        delay: 0.3,
      });
      gsap.to(".hero-content", {
        y: -80,
        opacity: 0.6,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }
    const pageHero = document.querySelector(".page-hero");
    if (pageHero) {
      gsap.from(".page-hero-content > *", {
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 1.0,
        ease: "power2.out",
      });
    }
  }

  // Donut animation for SVG donuts
  const donutObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.querySelectorAll("circle.donut-segment").forEach((c) => {
            c.style.strokeDasharray = c.getAttribute("data-dasharray");
            c.style.strokeDashoffset = c.getAttribute("data-offset");
            c.style.transition =
              "stroke-dasharray 1.4s ease, stroke-dashoffset 1.4s ease";
          });
          donutObs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.3 },
  );
  document.querySelectorAll(".donut-svg").forEach((d) => donutObs.observe(d));
})();
