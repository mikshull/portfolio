// Coordinate the mobile menu, section navigation, project list, and contact actions.
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuToggle && navigation) {
  // Keep the menu's visible state and accessibility labels synchronized.
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Avaa valikko" : "Sulje valikko");
    navigation.classList.toggle("open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Avaa valikko");
      navigation.classList.remove("open");
    }
  });
}

const siteHeader = document.querySelector(".site-header");
const navLinks = [...document.querySelectorAll(".nav-link")];
const navSections = navLinks
  .map((link) => document.getElementById(link.hash.slice(1)))
  .filter(Boolean);

if (siteHeader && navLinks.length > 0 && navSections.length > 0) {
  // Select the last section that crosses the activation line below the sticky header.
  const updateActiveNav = () => {
    const headerHeight = siteHeader.getBoundingClientRect().height;
    const activationLine = Math.max(
      headerHeight + 1,
      window.innerHeight * 0.3,
    );
    let activeSection = navSections[0];

    navSections.forEach((section) => {
      if (section.getBoundingClientRect().top <= activationLine) {
        activeSection = section;
      }
    });

    setActiveNav(activeSection);
  };

  const setActiveNav = (activeSection) => {
    navLinks.forEach((link) => {
      const isActive = link.hash === `#${activeSection.id}`;
      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  let pendingNavigation = false;
  let scrollFrame;

  // Respect each section's scroll margin so the sticky header does not cover it.
  const scrollToSection = (section) => {
    if (scrollFrame !== undefined) {
      window.cancelAnimationFrame(scrollFrame);
    }

    pendingNavigation = true;
    setActiveNav(section);

    const scrollMargin = parseFloat(
      getComputedStyle(section).scrollMarginTop,
    ) || 0;
    const targetY = Math.max(
      0,
      Math.min(
        window.scrollY +
          section.getBoundingClientRect().top -
          scrollMargin,
        document.documentElement.scrollHeight - window.innerHeight,
      ),
    );
    const startY = window.scrollY;
    const distance = targetY - startY;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      Math.abs(distance) < 1
    ) {
      window.scrollTo({ top: targetY, behavior: "instant" });
      pendingNavigation = false;
      updateActiveNav();
      return;
    }

    const startTime = performance.now();
    const duration = Math.min(900, Math.max(300, Math.abs(distance) * 0.5));

    const animateScroll = (time) => {
      const progress = Math.min((time - startTime) / duration, 1);
      const easedProgress = 1 - (1 - progress) ** 3;

      window.scrollTo({
        top: startY + distance * easedProgress,
        behavior: "instant",
      });

      if (progress < 1) {
        scrollFrame = window.requestAnimationFrame(animateScroll);
      } else {
        scrollFrame = undefined;
        pendingNavigation = false;
        updateActiveNav();
      }
    };

    scrollFrame = window.requestAnimationFrame(animateScroll);
  };

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    const targetSection = navSections.find(
      (section) => link?.hash === `#${section.id}`,
    );

    if (!link || !targetSection) {
      return;
    }

    event.preventDefault();

    if (window.location.hash !== link.hash) {
      window.history.pushState(null, "", link.hash);
    }

    scrollToSection(targetSection);
  });

  window.addEventListener("hashchange", () => {
    const targetSection = navSections.find(
      (section) => window.location.hash === `#${section.id}`,
    );

    if (targetSection) {
      scrollToSection(targetSection);
    }
  });

  window.addEventListener("scroll", () => {
    if (!pendingNavigation) {
      updateActiveNav();
    }
  }, { passive: true });
  window.addEventListener(
    "wheel",
    (event) => {
      if (pendingNavigation) {
        event.preventDefault();
      }
    },
    { passive: false },
  );
  window.addEventListener("resize", updateActiveNav);
  updateActiveNav();
}

const projectsToggle = document.querySelector(".projects-toggle");
const projectsSection = projectsToggle?.closest(".projects");
const hiddenProjects = document.querySelectorAll(".project-card[hidden]");
const projectCards = [...(projectsSection?.querySelectorAll(".project-card") || [])];

if (projectsToggle && projectsSection && hiddenProjects.length > 0) {
  let isCollapsing = false;

  const setToggleState = (isExpanded) => {
    projectsToggle.setAttribute("aria-expanded", String(isExpanded));
    projectsToggle.textContent = isExpanded
      ? "Näytä vähemmän"
      : "Näytä kaikki projektit";
  };

  const finishCollapse = (cardsToHide) => {
    hiddenProjects.forEach((project) => {
      project.hidden = true;
    });
    cardsToHide.forEach((project) => {
      project.classList.remove("project-card--hiding");
    });

    projectsSection.classList.remove("expanded");
    isCollapsing = false;
    setToggleState(false);
  };

  projectsToggle.addEventListener("click", () => {
    if (isCollapsing) {
      return;
    }

    const showAll = projectsToggle.getAttribute("aria-expanded") !== "true";

    if (showAll) {
      hiddenProjects.forEach((project) => {
        project.hidden = false;
      });
      projectsSection.classList.add("expanded");
      setToggleState(true);
      return;
    }

    const visibleCardCount = window.matchMedia("(max-width: 680px)").matches
      ? 1
      : window.matchMedia("(max-width: 1100px)").matches
        ? 2
        : 3;
    const cardsToHide = projectCards.slice(visibleCardCount);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      finishCollapse(cardsToHide);
      return;
    }

    isCollapsing = true;
    cardsToHide.forEach((project) => {
      project.classList.add("project-card--hiding");
    });
    window.setTimeout(() => finishCollapse(cardsToHide), 300);
  });
}

const contactActions = document.querySelectorAll(".contact-action");
const contactFeedback = document.querySelector(".contact-feedback");
const mobileContactQuery = window.matchMedia("(max-width: 680px)");

contactActions.forEach((action) => {
  action.addEventListener("click", async (event) => {
    // Let phones open their native calling or email app; copy the value on desktop.
    if (mobileContactQuery.matches) {
      return;
    }

    event.preventDefault();

    if (!navigator.clipboard) {
      contactFeedback.textContent = "Kopiointi ei ole käytettävissä tässä selaimessa.";
      return;
    }

    try {
      await navigator.clipboard.writeText(action.dataset.copy);
      contactFeedback.textContent = `${action.dataset.copyLabel} kopioitu.`;
    } catch (error) {
      contactFeedback.textContent = "Kopiointi epäonnistui. Yritä uudelleen.";
    }
  });
});