/* ============================================================
   SHOZIE* — script.js
   Author: Kashif
   ============================================================ */

/* ─── 1. MOBILE MENU TOGGLE ───────────────────────────────── */
(function initMobileMenu() {
  const hamburger = document.querySelector(".hamburger");
  const mobileMenu = document.querySelector(".mobile-navlist");
  const icon = hamburger?.querySelector("i");

  if (!hamburger || !mobileMenu || !icon) return;

  const openMenu = () => {
    mobileMenu.classList.add("active");
    mobileMenu.setAttribute("aria-hidden", "false");
    hamburger.setAttribute("aria-expanded", "true");
    icon.classList.replace("fa-bars", "fa-xmark");
  };

  const closeMenu = () => {
    mobileMenu.classList.remove("active");
    mobileMenu.setAttribute("aria-hidden", "true");
    hamburger.setAttribute("aria-expanded", "false");
    icon.classList.replace("fa-xmark", "fa-bars");
  };

  hamburger.addEventListener("click", (e) => {
    e.stopPropagation();
    mobileMenu.classList.contains("active") ? closeMenu() : openMenu();
  });

  // Close when a nav link is clicked
  mobileMenu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (!mobileMenu.contains(e.target) && e.target !== hamburger) {
      closeMenu();
    }
  });

  // Close on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
})();

/* ─── 2. STICKY HEADER SHADOW ─────────────────────────────── */
(function initHeaderScroll() {
  const header = document.querySelector(".header");
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 10) {
      header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.25)";
    } else {
      header.style.boxShadow = "none";
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
})();

/* ─── 3. SCROLL-REVEAL (Intersection Observer) ────────────── */
(function initScrollReveal() {
  const targets = document.querySelectorAll(
    ".product-card, .category-row, .statement__text, .buy-section__headline, .proof-bar",
  );

  if (!targets.length || !("IntersectionObserver" in window)) return;

  // Apply initial hidden state via JS (not CSS) so no-JS users aren't affected
  targets.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(28px)";
    el.style.transition = "opacity 0.55s ease, transform 0.55s ease";
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target); // animate once
        }
      });
    },
    { threshold: 0.12 },
  );

  targets.forEach((el) => observer.observe(el));
})();

/* ─── 4. PRODUCT CARD — ADD TO CART FEEDBACK ─────────────── */
(function initCartButtons() {
  const cartBtns = document.querySelectorAll(".btn-cart");
  if (!cartBtns.length) return;

  cartBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const originalText = this.textContent;

      this.textContent = "✓ ADDED!";
      this.style.backgroundColor = "#22c55e";
      this.style.color = "#fff";
      this.disabled = true;

      setTimeout(() => {
        this.textContent = originalText;
        this.style.backgroundColor = "";
        this.style.color = "";
        this.disabled = false;
      }, 1800);
    });
  });
})();

/* ─── 5. MARQUEE — PAUSE ON HOVER ─────────────────────────── */
(function initMarqueePause() {
  const track = document.querySelector(".marquee-track");
  if (!track) return;

  track.addEventListener("mouseenter", () => {
    track.style.animationPlayState = "paused";
  });

  track.addEventListener("mouseleave", () => {
    track.style.animationPlayState = "running";
  });
})();

/* ─── 6. PHILOSOPHY VIDEO BUTTON (placeholder) ────────────── */
(function initWatchBtn() {
  const watchBtn = document.querySelector(".philosophy__watch-btn");
  if (!watchBtn) return;

  watchBtn.addEventListener("click", () => {
    // Replace this alert with your actual video modal / YouTube embed
    alert("Video player coming soon! 🎬");
  });
})();
