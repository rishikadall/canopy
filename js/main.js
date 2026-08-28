/* ==========================================================================
   main.js — small, dependency-free enhancements.
   Everything here is progressive: the page is fully readable and usable
   with this file blocked or failing to load.
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---------- 1. fireflies ---------- */
  // Generates randomized, organic drift/flicker for each .firefly element
  // so no two look the same. Purely additive: markup already has a few
  // static fireflies as a no-JS fallback.
  function seedFireflies() {
    const field = document.querySelector("[data-firefly-field]");
    if (!field) return;

    if (prefersReducedMotion) return; // CSS already freezes them softly

    const fireflies = field.querySelectorAll(".firefly");
    fireflies.forEach((fly) => {
      const size = 4 + Math.random() * 5;
      const x = Math.random() * 100;
      const y = 10 + Math.random() * 75;
      const driftDur = 14 + Math.random() * 14;
      const flickerDur = 3 + Math.random() * 4;
      const delay = Math.random() * -20;

      fly.style.setProperty("--size", `${size}px`);
      fly.style.setProperty("--x", `${x}%`);
      fly.style.setProperty("--y", `${y}%`);
      fly.style.setProperty("--drift-dur", `${driftDur}s`);
      fly.style.setProperty("--flicker-dur", `${flickerDur}s`);
      fly.style.setProperty("--delay", `${delay}s`);
      fly.style.setProperty("--dx1", `${rand(-40, 40)}px`);
      fly.style.setProperty("--dy1", `${rand(-50, -10)}px`);
      fly.style.setProperty("--dx2", `${rand(-40, 40)}px`);
      fly.style.setProperty("--dy2", `${rand(-20, 20)}px`);
      fly.style.setProperty("--dx3", `${rand(-40, 40)}px`);
      fly.style.setProperty("--dy3", `${rand(10, 50)}px`);
    });
  }

  function rand(min, max) {
    return Math.round(min + Math.random() * (max - min));
  }

  /* ---------- 1b. birds (day mode's counterpart to fireflies) ---------- */
  function seedBirds() {
    const field = document.querySelector("[data-bird-field]");
    if (!field) return;
    if (prefersReducedMotion) return; // hidden entirely by CSS in that case

    const birds = field.querySelectorAll(".bird");
    birds.forEach((bird) => {
      const size = 18 + Math.random() * 14;
      const y = 8 + Math.random() * 55;
      const flyDur = 16 + Math.random() * 16;
      const delay = Math.random() * -30;
      const bob = rand(-50, 10);

      bird.style.setProperty("--size", `${size}px`);
      bird.style.setProperty("--y", `${y}%`);
      bird.style.setProperty("--fly-dur", `${flyDur}s`);
      bird.style.setProperty("--delay", `${delay}s`);
      bird.style.setProperty("--bob", `${bob}px`);
    });
  }

  /* ---------- 1c. day / night theme toggle ---------- */
  const THEME_KEY = "canopy-theme";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const toggle = document.querySelector("[data-theme-toggle]");
    if (toggle) {
      const isDay = theme === "day";
      toggle.setAttribute("aria-pressed", String(isDay));
      toggle.setAttribute(
        "aria-label",
        isDay ? "Switch to night view" : "Switch to day view"
      );
    }
  }

  function initThemeToggle() {
    // The inline snippet in <head> already applied the stored theme before
    // paint, to avoid a flash — this just wires up the button and syncs
    // its label/aria-pressed to whatever theme is currently active.
    const current = document.documentElement.getAttribute("data-theme") || "night";
    applyTheme(current);

    const toggle = document.querySelector("[data-theme-toggle]");
    if (!toggle) return;

    toggle.addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "day"
          ? "night"
          : "day";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {
        /* localStorage unavailable — theme just won't persist, which is fine */
      }
    });
  }

  /* ---------- 2. hero headline stagger ---------- */
  // Adds an incremental --reveal-delay to each <span> inside .hero h1 .line
  // so the rise-in animation cascades word by word.
  function staggerHeadline() {
    const words = document.querySelectorAll(".hero h1 .line span");
    words.forEach((word, i) => {
      word.style.setProperty("--reveal-delay", `${i * 90}ms`);
    });
  }

  /* ---------- 3. reveal-on-scroll ---------- */
  function initScrollReveal() {
    const targets = document.querySelectorAll(
      "[data-reveal], .case-card"
    );
    if (!targets.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ---------- 4. marquee: duplicate content for a seamless loop ---------- */
  function initMarquee() {
    const track = document.querySelector("[data-marquee-track]");
    if (!track) return;
    // Duplicate children once so the -50% translateX loop is seamless.
    const clone = track.innerHTML;
    track.insertAdjacentHTML("beforeend", clone);
  }

  /* ---------- 5. sticky nav state + mobile toggle ---------- */
  function initNav() {
    const header = document.querySelector("[data-site-header]");
    const toggle = document.querySelector("[data-nav-toggle]");
    const mobileNav = document.querySelector("[data-mobile-nav]");

    if (header) {
      const onScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    if (toggle && mobileNav) {
      toggle.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileNav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  /* ---------- 6. active section highlight in nav ---------- */
  function initActiveSection() {
    const links = document.querySelectorAll('.nav-links a[href^="#"]');
    if (!links.length || !("IntersectionObserver" in window)) return;

    const sections = Array.from(links)
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if (!sections.length) return;

    const byId = new Map(
      Array.from(links).map((link) => [
        link.getAttribute("href").slice(1),
        link,
      ])
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = byId.get(entry.target.id);
          if (!link) return;
          if (entry.isIntersecting) {
            links.forEach((l) => l.classList.remove("is-active"));
            link.classList.add("is-active");
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
  }

  /* ---------- 7. current year in footer ---------- */
  function setYear() {
    const el = document.querySelector("[data-year]");
    if (el) el.textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    seedFireflies();
    seedBirds();
    staggerHeadline();
    initScrollReveal();
    initMarquee();
    initNav();
    initActiveSection();
    setYear();
  });
})();
