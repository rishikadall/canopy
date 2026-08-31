/* ==========================================================================
   main.js — small, dependency-free enhancements. The page is fully
   readable and usable with this file blocked or failing to load.
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const THEME_KEY = "console-theme";

  /* ---------- 1. dark / light theme switch ---------- */
  function initThemeSwitch() {
    const input = document.querySelector("[data-theme-switch]");
    if (!input) return;

    // Sync the checkbox to whatever the pre-paint inline script already
    // applied (see the <script> in <head>), so it never fights itself.
    const current = document.documentElement.getAttribute("data-theme");
    input.checked = current === "light";

    input.addEventListener("change", () => {
      const next = input.checked ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {
        /* localStorage unavailable — theme just won't persist */
      }
    });
  }

  /* ---------- 2. reveal-on-scroll ---------- */
  function initScrollReveal() {
    const targets = document.querySelectorAll("[data-reveal], .case-card");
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

  /* ---------- 3. marquee: duplicate content for a seamless loop ---------- */
  function initMarquee() {
    const track = document.querySelector("[data-marquee-track]");
    if (!track) return;
    track.insertAdjacentHTML("beforeend", track.innerHTML);
  }

  /* ---------- 4. sticky nav state + mobile toggle ---------- */
  function initNav() {
    const header = document.querySelector("[data-site-header]");
    const toggle = document.querySelector("[data-nav-toggle]");
    const mobileNav = document.querySelector("[data-mobile-nav]");

    if (header) {
      const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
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

  /* ---------- 5. active section highlight in nav ---------- */
  function initActiveSection() {
    const links = document.querySelectorAll('.nav-links a[href^="#"], .mobile-nav a[href^="#"]');
    if (!links.length || !("IntersectionObserver" in window)) return;

    const byId = new Map();
    links.forEach((link) => {
      const id = link.getAttribute("href").slice(1);
      if (!byId.has(id)) byId.set(id, []);
      byId.get(id).push(link);
    });

    const sections = Array.from(byId.keys())
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const matchingLinks = byId.get(entry.target.id) || [];
          links.forEach((l) => l.classList.remove("is-active"));
          matchingLinks.forEach((l) => l.classList.add("is-active"));
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
  }

  /* ---------- 6. current year in footer ---------- */
  function setYear() {
    const el = document.querySelector("[data-year]");
    if (el) el.textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initThemeSwitch();
    initScrollReveal();
    initMarquee();
    initNav();
    initActiveSection();
    setYear();
  });
})();
