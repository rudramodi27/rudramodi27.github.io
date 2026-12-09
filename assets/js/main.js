/**
 * Rudra Modi Portfolio — Core Client Behavior
 * Lightweight, accessible, zero external runtime dependencies.
 */

(function () {
  "use strict";

  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const siteHeader = document.querySelector(".site-header");

  function setMenuOpen(isOpen) {
    if (!navToggle || !navMenu) return;
    navMenu.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const currentlyOpen = navMenu.classList.contains("is-open");
      setMenuOpen(!currentlyOpen);
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 768) {
          setMenuOpen(false);
        }
      });
    });

    document.addEventListener("click", (event) => {
      if (
        navMenu.classList.contains("is-open") &&
        siteHeader &&
        !siteHeader.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768 && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  // Project category filter tabs
  const filterButtons = document.querySelectorAll("[data-filter]");
  const projectCards = document.querySelectorAll("[data-category]");

  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.getAttribute("data-filter");

        filterButtons.forEach((btn) => {
          btn.setAttribute("aria-pressed", String(btn === button));
        });

        projectCards.forEach((card) => {
          const categories = (card.getAttribute("data-category") || "").split(" ");
          const shouldShow = selected === "all" || categories.includes(selected);
          card.hidden = !shouldShow;
        });
      });
    });
  }

  // Copy verified email address
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-email");
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        const original = copyEmailBtn.textContent;
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = original;
        }, 2000);
      } catch (_) {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Print-ready summary view
  const printBtn = document.getElementById("print-resume-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }

  // Dynamic footer year safety
  const yearTarget = document.getElementById("current-year");
  if (yearTarget) {
    yearTarget.textContent = String(new Date().getFullYear());
  }
})();
