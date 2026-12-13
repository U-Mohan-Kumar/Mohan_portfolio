
document.addEventListener("DOMContentLoaded", () => {

  /* 1. MOBILE NAVIGATION */

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

      const isOpen = navLinks.classList.toggle("open");

      menuToggle.classList.toggle("active", isOpen);

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    });

    navLinks.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");

      });

    });

    document.addEventListener("click", event => {

      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      }

    });

    window.addEventListener("resize", () => {

      if (window.innerWidth > 760) {

        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");

      }

    });

  }


  /* 2. COPYRIGHT YEAR */

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  /* 3. AUTOMATIC WELCOME INTRO */

  const intro = document.getElementById("introScreen");

  if (intro) {

    const greeting = document.getElementById("introGreeting");
    const title = document.getElementById("introTitle");
    const subtitle = document.getElementById("introSubtitle");
    const role = document.getElementById("introRole");
    const progress = document.getElementById("introProgress");

    const hour = new Date().getHours();

    if (greeting) {
      greeting.textContent =
        hour < 12 ? "GOOD MORNING" :
        hour < 17 ? "GOOD AFTERNOON" :
        "GOOD EVENING";
    }

    const steps = [
      {
        at: 0,
        title: "Welcome to My Profile",
        subtitle: "I'm U Mohan Kumar",
        role: "Aspiring Network Engineer"
      },
      {
        at: 1000,
        title: "Electronics & Communication Engineering",
        subtitle: "Technology Engineering",
        role: "Electronics • Networking • Cybersecurity"
      },
      {
        at: 2100,
        title: "Aspiring Network Engineer",
        subtitle: "Welcome to my professional portfolio",
        role: "Explore my skills, projects and experience"
      }
    ];

    const duration = 3500;
    const startTime = performance.now();

    let animationFrame;

    function animateProgress(now) {

      if (intro.classList.contains("hide")) return;

      const ratio = Math.min(
        (now - startTime) / duration,
        1
      );

      if (progress) {
        progress.style.width = `${ratio * 100}%`;
      }

      if (ratio < 1) {
        animationFrame = requestAnimationFrame(animateProgress);
      }

    }

    steps.forEach(step => {

      setTimeout(() => {

        if (intro.classList.contains("hide")) return;

        if (title) title.textContent = step.title;
        if (subtitle) subtitle.textContent = step.subtitle;
        if (role) role.textContent = step.role;

        [title, subtitle, role].forEach(element => {

          if (element) {

            element.animate(
              [
                { opacity: 0, transform: "translateY(12px)" },
                { opacity: 1, transform: "translateY(0)" }
              ],
              {
                duration: 400,
                easing: "ease-out"
              }
            );

          }

        });

      }, step.at);

    });

    requestAnimationFrame(animateProgress);

    setTimeout(() => {

      intro.classList.add("hide");

      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }

    }, duration);

  }


  /* 4. SCROLL REVEAL */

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
      { threshold: 0.12 }
    );

    revealItems.forEach(item => observer.observe(item));

  } else {

    revealItems.forEach(item => item.classList.add("visible"));

  }


  /* 5. ANIMATED NETWORK BACKGROUND */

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

  function resizeCanvas() {

    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = Math.min(
      75,
      Math.max(25, Math.floor(width * height / 18000))
    );

    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.5 + 1
    }));

    drawNetwork();

  }

  function drawNetwork() {

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i++) {

      const node = nodes[i];

      if (!motionOff) {

        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

      }

      for (let j = i + 1; j < nodes.length; j++) {

        const other = nodes[j];

        const dx = node.x - other.x;
        const dy = node.y - other.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 145) {

          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(other.x, other.y);

          ctx.strokeStyle =
            `rgba(94,170,235,${0.16 * (1 - distance / 145)})`;

          ctx.lineWidth = 0.7;
          ctx.stroke();

        }

      }

      ctx.beginPath();

      ctx.arc(
        node.x,
        node.y,
        node.radius,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = "rgba(103,203,239,0.7)";
      ctx.shadowBlur = 10;
      ctx.shadowColor = "rgba(69,224,232,0.6)";
      ctx.fill();
      ctx.shadowBlur = 0;

    }

  }

  function animateNetwork() {

    drawNetwork();

    if (!motionOff) {
      requestAnimationFrame(animateNetwork);
    }

  }

  resizeCanvas();

  if (!motionOff) {
    requestAnimationFrame(animateNetwork);
  }

  window.addEventListener("resize", resizeCanvas);

});
