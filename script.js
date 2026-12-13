
/* =========================================
   MOHAN KUMAR PORTFOLIO JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* =====================================
     1. MOBILE NAVIGATION
  ===================================== */

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  function openMenu() {

    if (!menuToggle || !navLinks) return;

    navLinks.classList.add("open");
    menuToggle.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");

  }

  function closeMenu() {

    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

  }

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function (event) {

      event.stopPropagation();

      const isOpen = navLinks.classList.contains("open");

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }

    });

    /* Close after clicking any navigation link */

    navLinks.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", closeMenu);

    });

    /* Close when clicking outside */

    document.addEventListener("click", function (event) {

      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }

    });

    /* Close with Escape key */

    document.addEventListener("keydown", function (event) {

      if (event.key === "Escape") {
        closeMenu();
      }

    });

    /* Reset navigation on desktop */

    window.addEventListener("resize", function () {

      if (window.innerWidth > 900) {
        closeMenu();
      }

    });

  }


  /* =====================================
     2. AUTOMATIC COPYRIGHT YEAR
  ===================================== */

  const yearElement = document.getElementById("year");

  if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

  }


  /* =====================================
     3. SMOOTH SECTION NAVIGATION
  ===================================== */

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

        history.replaceState(null, "", targetId);

      }

    });

  });


  /* =====================================
     4. IMAGE FALLBACK
  ===================================== */

  const profileImage = document.querySelector(".profile-image-wrap img");

  if (profileImage) {

    profileImage.addEventListener("error", function () {

      console.error("Profile photo not found. Check portfolio.png");

    });

  }

});
