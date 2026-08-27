/* =========================================================
   HEMANTH PORTFOLIO
   PREMIUM PROFESSIONAL JAVASCRIPT
   ========================================================= */

"use strict";

/* =========================================================
   01. DOM READY
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initIntroScreen();
  initNavigation();
  initScrollReveal();
  initProjectModal();
  initSmoothNavigation();
  initActiveNavigation();
  initYear();
  initKeyboardAccessibility();
  initExternalLinks();
});

/* =========================================================
   02. GLOBAL HELPERS
   ========================================================= */

const $ = (selector, parent = document) => parent.querySelector(selector);

const $$ = (selector, parent = document) => [
  ...parent.querySelectorAll(selector),
];

/* =========================================================
   03. INTRO SCREEN
   ========================================================= */

function initIntroScreen() {
  const introScreen = $("#introScreen");
  const enterBtn = $("#enterBtn");

  if (!introScreen || !enterBtn) return;

  const INTRO_KEY = "hemanthPortfolioVisited";

  /*
   * If the visitor has already entered the portfolio,
   * keep the intro experience short.
   */
  const hasVisited = sessionStorage.getItem(INTRO_KEY) === "true";

  if (hasVisited) {
    introScreen.classList.add("hidden");
    document.body.classList.remove("intro-active");
  } else {
    document.body.classList.add("intro-active");
  }

  enterBtn.addEventListener("click", () => {
    enterPortfolio();
  });

  function enterPortfolio() {
    if (introScreen.classList.contains("hidden")) return;

    sessionStorage.setItem(INTRO_KEY, "true");

    introScreen.classList.add("hidden");

    document.body.classList.remove("intro-active");

    /*
     * Start page animations after intro.
     */
    setTimeout(() => {
      window.dispatchEvent(new Event("portfolioEntered"));
    }, 500);
  }

  /*
   * Allow Enter / Space to enter.
   */
  document.addEventListener("keydown", (event) => {
    if (
      !introScreen.classList.contains("hidden") &&
      (event.key === "Enter" || event.key === " ")
    ) {
      event.preventDefault();
      enterPortfolio();
    }
  });
}

/* =========================================================
   04. NAVIGATION
   ========================================================= */

function initNavigation() {
  const menuBtn = $("#menuBtn");
  const navLinks = $("#navLinks");

  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    navLinks.classList.toggle("open", isOpen);

    menuBtn.setAttribute("aria-expanded", String(isOpen));

    menuBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );

    document.body.classList.toggle("menu-open", isOpen);
  });

  /*
   * Close mobile navigation when clicking a link.
   */
  $$("#navLinks a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileMenu();
    });
  });

  /*
   * Close when clicking outside.
   */
  document.addEventListener("click", (event) => {
    if (!navLinks.contains(event.target) && !menuBtn.contains(event.target)) {
      closeMobileMenu();
    }
  });

  /*
   * Close with Escape.
   */
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });

  function closeMobileMenu() {
    navLinks.classList.remove("active", "open");

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.setAttribute("aria-label", "Open navigation menu");

    document.body.classList.remove("menu-open");
  }
}

/* =========================================================
   05. SCROLL REVEAL
   ========================================================= */

function initScrollReveal() {
  const elements = $$(".reveal");

  if (!elements.length) return;

  /*
   * Respect reduced-motion accessibility.
   */
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reducedMotion) {
    elements.forEach((element) => {
      element.classList.add("show");
    });

    return;
  }

  /*
   * Initial hidden state.
   */
  elements.forEach((element) => {
    element.classList.add("hidden");
  });

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.remove("hidden");

        entry.target.classList.add("show");

        observerInstance.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -60px 0px",
    },
  );

  elements.forEach((element) => {
    observer.observe(element);
  });
}

/* =========================================================
   06. SMOOTH NAVIGATION
   ========================================================= */

function initSmoothNavigation() {
  const links = $$('a[href^="#"]:not([href="#"])');

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId) return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      const header = $(".site-header");

      const headerHeight = header ? header.offsetHeight : 0;

      const targetPosition =
        target.getBoundingClientRect().top + window.scrollY - headerHeight - 15;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });

      /*
       * Update URL without jumping.
       */
      history.pushState(null, "", targetId);
    });
  });
}

/* =========================================================
   07. ACTIVE NAVIGATION
   ========================================================= */

function initActiveNavigation() {
  const sections = $$("main section[id]");

  const navLinks = $$("#navLinks a");

  if (!sections.length || !navLinks.length) {
    return;
  }

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const id = entry.target.getAttribute("id");

        navLinks.forEach((link) => {
          link.classList.remove("active");

          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px",
    },
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });
}

/* =========================================================
   08. PROJECT MODALS
   ========================================================= */

function initProjectModal() {
  /*
   * =======================================================
   * RICE CLASSIFICATION MODAL
   * =======================================================
   */

  const riceModal = $("#projectModal");

  /*
   * =======================================================
   * CREDIT SCORE MODAL
   * =======================================================
   */

  const creditModal = $("#creditProjectModal");

  /*
   * =======================================================
   * PROJECT DETAILS BUTTONS
   * =======================================================
   */

  const detailButtons = $$(".project-details-btn");

  if (!detailButtons.length) {
    console.warn("No .project-details-btn elements found.");
    return;
  }

  /*
   * =======================================================
   * BUTTON CLICK
   * =======================================================
   */

  detailButtons.forEach((button, index) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();

      /*
       * If data-modal exists, use it.
       */

      const modalId = button.getAttribute("data-modal");

      if (modalId) {
        const selectedModal = document.getElementById(modalId);

        if (selectedModal) {
          openModal(selectedModal, button);
          return;
        }
      }

      /*
       * FALLBACK
       *
       * If data-modal is NOT present:
       *
       * First project button = Rice
       * Second project button = Credit Score
       */

      if (index === 0 && riceModal) {
        openModal(riceModal, button);
        return;
      }

      if (index === 1 && creditModal) {
        openModal(creditModal, button);
        return;
      }

      console.warn("No modal found for project button:", button);
    });
  });

  /*
   * =======================================================
   * INITIALIZE RICE MODAL
   * =======================================================
   */

  if (riceModal) {
    setupModal(riceModal);
  }

  /*
   * =======================================================
   * INITIALIZE CREDIT SCORE MODAL
   * =======================================================
   */

  if (creditModal) {
    setupModal(creditModal);
  }

  /*
   * =======================================================
   * MODAL SETUP
   * =======================================================
   */

  function setupModal(modal) {
    const closeTop = modal.querySelector(".project-modal-close");

    const closeBottom = modal.querySelector(".modal-close-btn");

    const backdrop = modal.querySelector(".project-modal-backdrop");

    /*
     * Top X button
     */

    closeTop?.addEventListener("click", () => {
      closeModal(modal);
    });

    /*
     * Bottom Close button
     */

    closeBottom?.addEventListener("click", () => {
      closeModal(modal);
    });

    /*
     * Backdrop
     */

    backdrop?.addEventListener("click", () => {
      closeModal(modal);
    });

    /*
     * Prevent modal content click from closing it.
     */

    const content = modal.querySelector(".project-modal-content");

    content?.addEventListener("click", (event) => {
      event.stopPropagation();
    });

    /*
     * Keyboard focus trap
     */

    modal.addEventListener("keydown", (event) => {
      if (event.key === "Tab") {
        trapFocus(event, modal);
      }
    });
  }

  /*
   * =======================================================
   * OPEN MODAL
   * =======================================================
   */

  function openModal(modal, trigger) {
    /*
     * Close all other project modals first.
     */

    $$(".project-modal").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-hidden", "true");
    });

    /*
     * Save button that opened the modal.
     */

    modal._previousFocus = trigger || document.activeElement;

    /*
     * Open selected modal.
     */

    modal.classList.add("active");

    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    document.documentElement.classList.add("modal-is-open");

    /*
     * Start modal content from top.
     */

    const content = modal.querySelector(".project-modal-content");

    if (content) {
      content.scrollTop = 0;
    }

    /*
     * Focus close button.
     */

    const closeButton = modal.querySelector(".project-modal-close");

    setTimeout(() => {
      closeButton?.focus();
    }, 100);
  }

  /*
   * =======================================================
   * CLOSE MODAL
   * =======================================================
   */

  function closeModal(modal) {
    modal.classList.remove("active");

    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");

    document.documentElement.classList.remove("modal-is-open");

    /*
     * Return focus to Details button.
     */

    if (
      modal._previousFocus &&
      typeof modal._previousFocus.focus === "function"
    ) {
      setTimeout(() => {
        modal._previousFocus.focus();
      }, 50);
    }

    modal._previousFocus = null;
  }

  /*
   * =======================================================
   * ESCAPE KEY
   * =======================================================
   */

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }

    const openModalElement = $(
      '.project-modal.active, .project-modal[aria-hidden="false"]',
    );

    if (openModalElement) {
      closeModal(openModalElement);
    }
  });

  /*
   * =======================================================
   * FOCUS TRAP
   * =======================================================
   */

  function trapFocus(event, modal) {
    if (!modal.classList.contains("active")) {
      return;
    }

    const focusable = $$(
      `
        button:not([disabled]),
        a[href],
        input:not([disabled]),
        select:not([disabled]),
        textarea:not([disabled]),
        [tabindex]:not([tabindex="-1"])
      `,
      modal,
    );

    if (!focusable.length) {
      return;
    }

    const first = focusable[0];

    const last = focusable[focusable.length - 1];

    /*
     * Shift + Tab from first
     */

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();

      last.focus();

      return;
    }

    /*
     * Tab from last
     */

    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();

      first.focus();
    }
  }
}
/* =========================================================
   09. HEADER SCROLL EFFECT
   ========================================================= */

(function initHeaderScroll() {
  const header = $(".site-header");

  if (!header) return;

  let ticking = false;

  function updateHeader() {
    const scrolled = window.scrollY > 30;

    header.classList.toggle("scrolled", scrolled);

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);

        ticking = true;
      }
    },
    { passive: true },
  );
})();

/* =========================================================
   10. MAGNETIC BUTTON EFFECT
   ========================================================= */

function initMagneticButtons() {
  const buttons = $$(".btn-primary, .enter-btn");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reducedMotion) return;

  /*
   * Only enable on devices with hover.
   */
  if (!window.matchMedia("(hover: hover)").matches) {
    return;
  }

  buttons.forEach((button) => {
    button.addEventListener("mousemove", (event) => {
      const rect = button.getBoundingClientRect();

      const x = event.clientX - rect.left - rect.width / 2;

      const y = event.clientY - rect.top - rect.height / 2;

      button.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
    });

    button.addEventListener("mouseleave", () => {
      button.style.transform = "";
    });
  });
}

initMagneticButtons();

/* =========================================================
   11. PROJECT CARD TILT
   ========================================================= */

function initProjectTilt() {
  const cards = $$(".project-card");

  if (!window.matchMedia("(hover: hover)").matches) {
    return;
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reducedMotion) return;

  cards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;

      const y = event.clientY - rect.top;

      const rotateX = (y / rect.height - 0.5) * -4;

      const rotateY = (x / rect.width - 0.5) * 4;

      card.style.transform = `
          perspective(1000px)
          translateY(-8px)
          rotateX(${rotateX}deg)
          rotateY(${rotateY}deg)
          `;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

initProjectTilt();

/* =========================================================
   12. PARALLAX ORBS
   ========================================================= */

function initParallax() {
  const orbs = $$(".intro-bg-orb");

  if (!orbs.length) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reducedMotion) return;

  if (!window.matchMedia("(hover: hover)").matches) {
    return;
  }

  window.addEventListener(
    "mousemove",
    (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 30;

      const y = (event.clientY / window.innerHeight - 0.5) * 30;

      orbs.forEach((orb, index) => {
        const multiplier = index % 2 === 0 ? 1 : -1;

        orb.style.transform = `translate(${x * multiplier}px, ${y * multiplier}px)`;
      });
    },
    { passive: true },
  );
}

initParallax();

/* =========================================================
   13. EXTERNAL LINK SAFETY
   ========================================================= */

function initExternalLinks() {
  $$('a[target="_blank"]').forEach((link) => {
    link.setAttribute("rel", "noopener noreferrer");
  });
}

/* =========================================================
   14. CURRENT YEAR
   ========================================================= */

function initYear() {
  const year = $("#year");

  if (!year) return;

  year.textContent = new Date().getFullYear();
}

/* =========================================================
   15. KEYBOARD ACCESSIBILITY
   ========================================================= */

function initKeyboardAccessibility() {
  /*
   * Escape closes menus/modals.
   */
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }

    document.body.classList.remove("menu-open");
  });
}

/* =========================================================
   16. IMAGE LOADING
   ========================================================= */

function initImageLoading() {
  const images = $$("img");

  images.forEach((image) => {
    if (image.complete) {
      image.classList.add("loaded");

      return;
    }

    image.addEventListener(
      "load",
      () => {
        image.classList.add("loaded");
      },
      { once: true },
    );

    image.addEventListener(
      "error",
      () => {
        image.classList.add("image-error");
      },
      { once: true },
    );
  });
}

initImageLoading();

/* =========================================================
   17. RESIZE HANDLING
   ========================================================= */

(function initResizeHandler() {
  let resizeTimer;

  window.addEventListener(
    "resize",
    () => {
      clearTimeout(resizeTimer);

      resizeTimer = setTimeout(() => {
        /*
         * Close mobile menu when switching
         * to desktop layout.
         */
        if (window.innerWidth > 760) {
          const nav = $("#navLinks");

          const menu = $("#menuBtn");

          nav?.classList.remove("active", "open");

          menu?.setAttribute("aria-expanded", "false");

          document.body.classList.remove("menu-open");
        }
      }, 150);
    },
    { passive: true },
  );
})();

/* =========================================================
   18. PERFORMANCE — LAZY OBSERVER
   ========================================================= */

function initLazyEffects() {
  /*
   * Add a subtle loaded class to sections
   * as they enter the viewport.
   */
  const sections = $$("section");

  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("section-visible");
        }
      });
    },
    {
      threshold: 0.05,
    },
  );

  sections.forEach((section) => {
    observer.observe(section);
  });
}

initLazyEffects();

/* =========================================================
   19. CONSOLE BRANDING
   ========================================================= */

console.log(
  "%c HEMANTH.DEV ",
  `
  background: linear-gradient(135deg,#7c5cff,#00d4ff);
  color: white;
  padding: 8px 14px;
  border-radius: 8px;
  font-weight: 800;
  `,
);

console.log(
  "%c Java Full Stack Developer • AI & Data Science ",
  "color:#9aa5bb;font-size:12px;",
);

/* =========================================================
   20. FINAL PORTFOLIO INITIALIZATION
   ========================================================= */

window.addEventListener("portfolioEntered", () => {
  document.body.classList.add("portfolio-ready");

  /*
   * Give reveal observer a chance
   * to calculate positions after intro.
   */
  window.dispatchEvent(new Event("resize"));
});
