
/* =========================================
   PORTFOLIO JAVASCRIPT
   U MOHAN KUMAR
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =====================================
     1. MOBILE NAVIGATION
  ===================================== */

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  function closeMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute(
      "aria-label",
      "Open navigation menu"
    );
  }

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

      const isOpen = navLinks.classList.toggle("open");

      menuToggle.classList.toggle("active", isOpen);

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuToggle.setAttribute(
        "aria-label",
        isOpen
          ? "Close navigation menu"
          : "Open navigation menu"
      );

    });

    // Close menu after clicking a navigation link
    navLinks.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", closeMenu);

    });

    // Close menu when clicking outside
    document.addEventListener("click", event => {

      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }

    });

    // Close mobile menu on desktop screen size
    window.addEventListener("resize", () => {

      if (window.innerWidth > 760) {
        closeMenu();
      }

    });

  }


  /* =====================================
     2. AUTOMATIC COPYRIGHT YEAR
  ===================================== */

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  /* =====================================
     3. WELCOME INTRO ANIMATION
  ===================================== */

  const intro = document.getElementById("introScreen");

  const greeting = document.getElementById("introGreeting");
  const title = document.getElementById("introTitle");
  const subtitle = document.getElementById("introSubtitle");
  const role = document.getElementById("introRole");

  const progress = document.getElementById("introProgress");
  const skip = document.getElementById("skipIntro");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (intro) {

    // Detect local time
    const hour = new Date().getHours();

    if (greeting) {

      greeting.textContent =
        hour < 12
          ? "GOOD MORNING"
          : hour < 17
            ? "GOOD AFTERNOON"
            : "GOOD EVENING";

    }

    let introTimer;
    let progressTimer;

    const duration = reducedMotion ? 500 : 5200;

    const startTime = performance.now();

    // Finish intro
    function finishIntro() {

      if (introTimer) {
        clearTimeout(introTimer);
      }

      if (progressTimer) {
        cancelAnimationFrame(progressTimer);
      }

      intro.classList.add("hide");

    }

    // Progress bar animation
    function animateProgress(now) {

      if (!progress || intro.classList.contains("hide")) {
        return;
      }

      const ratio = Math.min(
        (now - startTime) / duration,
        1
      );

      progress.style.width = `${ratio * 100}%`;

      if (ratio < 1) {
        progressTimer = requestAnimationFrame(animateProgress);
      }

    }

    if (reducedMotion) {

      finishIntro();

    } else {

      requestAnimationFrame(animateProgress);

      // Intro text sequence
      const steps = [

        {
          at: 0,
          title: "Welcome to My Profile",
          subtitle: "I'm U Mohan Kumar",
          role: "Aspiring Network Engineer"
        },

        {
          at: 1700,
          title: "I'm U Mohan Kumar",
          subtitle: "Electronics & Communication Engineering",
          role: "Technology • Networking • Cybersecurity"
        },

        {
          at: 3400,
          title: "Aspiring Network Engineer",
          subtitle: "Welcome to my professional portfolio",
          role: "Explore my skills, projects and experience"
        }

      ];

      steps.forEach(step => {

        setTimeout(() => {

          if (intro.classList.contains("hide")) {
            return;
          }

          if (title) {
            title.textContent = step.title;
          }

          if (subtitle) {
            subtitle.textContent = step.subtitle;
          }

          if (role) {
            role.textContent = step.role;
          }

          // Text animation
          [title, subtitle, role].forEach(element => {

            if (element) {

              element.animate(
                [
                  {
                    opacity: 0,
                    transform: "translateY(10px)"
                  },
                  {
                    opacity: 1,
                    transform: "translateY(0)"
                  }
                ],
                {
                  duration: 450,
                  easing: "ease-out"
                }
              );

            }

          });

        }, step.at);

      });

      introTimer = setTimeout(finishIntro, duration);

    }

    // Skip intro button
    if (skip) {
      skip.addEventListener("click", finishIntro);
    }

  }


  /* =====================================
     4. SCROLL REVEAL ANIMATIONS
  ===================================== */

  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

      (entries, currentObserver) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            currentObserver.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.12
      }

    );

    revealItems.forEach(item => {
      observer.observe(item);
    });

  } else {

    revealItems.forEach(item => {
      item.classList.add("visible");
    });

  }


  /* =====================================
     5. ANIMATED NETWORK BACKGROUND
  ===================================== */

  const canvas = document.getElementById("network-bg");

  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (!ctx) return;

  const motionOff = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let width = 0;
  let height = 0;

  let nodes = [];

  let animationFrame = null;


  // Canvas size adjustment
  function resizeCanvas() {

    const ratio = Math.min(
      window.devicePixelRatio || 1,
      2
    );

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);

    ctx.setTransform(
      ratio,
      0,
      0,
      ratio,
      0,
      0
    );

    const count = Math.min(
      75,
      Math.max(
        25,
        Math.floor(width * height / 18000)
      )
    );

    // Create network nodes
    nodes = Array.from(
      { length: count },
      () => ({

        x: Math.random() * width,
        y: Math.random() * height,

        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,

        radius: Math.random() * 1.5 + 1

      })
    );

  }


  // Draw network connections
  function drawNetwork() {

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i++) {

      const node = nodes[i];

      // Move nodes
      if (!motionOff) {

        node.x += node.vx;
        node.y += node.vy;

        // Bounce from screen edges
        if (node.x < 0 || node.x > width) {
          node.vx *= -1;
        }

        if (node.y < 0 || node.y > height) {
          node.vy *= -1;
        }

      }


      // Connect nearby nodes
      for (let j = i + 1; j < nodes.length; j++) {

        const other = nodes[j];

        const dx = node.x - other.x;
        const dy = node.y - other.y;

        const distance = Math.sqrt(
          dx * dx + dy * dy
        );

        if (distance < 145) {

          ctx.beginPath();

          ctx.moveTo(node.x, node.y);
          ctx.lineTo(other.x, other.y);

          ctx.strokeStyle =
            `rgba(94, 170, 235, ${0.16 * (1 - distance / 145)})`;

          ctx.lineWidth = 0.7;

          ctx.stroke();

        }

      }


      // Draw glowing network nodes
      ctx.beginPath();

      ctx.arc(
        node.x,
        node.y,
        node.radius,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = "rgba(103, 203, 239, 0.7)";

      ctx.shadowBlur = 10;

      ctx.shadowColor = "rgba(69, 224, 232, 0.6)";

      ctx.fill();

      ctx.shadowBlur = 0;

    }

    // Continue animation
    if (!motionOff) {

      animationFrame = requestAnimationFrame(drawNetwork);

    }

  }


  // Start network background
  resizeCanvas();

  drawNetwork();


  // Update background on window resize
  window.addEventListener("resize", resizeCanvas);


  // Stop animation when reduced motion is enabled
  if (motionOff && animationFrame) {

    cancelAnimationFrame(animationFrame);

  }

});
