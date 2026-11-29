// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Automatically update the copyright year
document.getElementById("year").textContent = new Date().getFullYear();

/*
  OPTIONAL: Add YouTube demonstration videos.
  1. Open your YouTube video.
  2. Copy the video ID from its URL.
     Example: https://www.youtube.com/watch?v=ABC123xyz
     Video ID = ABC123xyz
  3. Replace the placeholder inside the matching .video-placeholder with:
     <iframe src="https://www.youtube-nocookie.com/embed/ABC123xyz"
       title="Project demonstration" allowfullscreen loading="lazy"></iframe>
  Keep your video public or unlisted so visitors can view it.
*/

/* ======================================
   GLOBAL ELECTRONICS & NETWORK ANIMATION
   ====================================== */

(() => {
    const canvas = document.getElementById("network-bg");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let width, height, nodes = [], mapDots = [];
    let animationId;
    let frame = 0;

    const reducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const continents = [
        [[0.06,0.22],[0.12,0.12],[0.21,0.12],[0.25,0.20],
         [0.22,0.29],[0.17,0.34],[0.15,0.46],[0.11,0.43],[0.08,0.33]],
        [[0.20,0.48],[0.25,0.46],[0.28,0.55],[0.26,0.68],
         [0.23,0.82],[0.20,0.72],[0.19,0.60]],
        [[0.40,0.20],[0.47,0.14],[0.55,0.16],[0.59,0.25],
         [0.55,0.31],[0.52,0.38],[0.48,0.34],[0.44,0.29]],
        [[0.47,0.37],[0.54,0.34],[0.59,0.44],[0.57,0.60],
         [0.53,0.77],[0.49,0.66],[0.46,0.51]],
        [[0.57,0.18],[0.69,0.12],[0.84,0.17],[0.91,0.26],
         [0.85,0.36],[0.76,0.34],[0.70,0.43],[0.62,0.34]],
        [[0.80,0.55],[0.87,0.53],[0.90,0.62],[0.85,0.69],
         [0.81,0.64]]
    ];

    function insidePolygon(x, y, polygon) {
        let inside = false;

        for (let i = 0, j = polygon.length - 1;
             i < polygon.length; j = i++) {
            const xi = polygon[i][0], yi = polygon[i][1];
            const xj = polygon[j][0], yj = polygon[j][1];

            const intersect =
                ((yi > y) !== (yj > y)) &&
                (x < (xj - xi) * (y - yi) /
                ((yj - yi) || 0.00001) + xi);

            if (intersect) inside = !inside;
        }

        return inside;
    }

    function createMap() {
        mapDots = [];

        const step = width < 600 ? 0.025 : 0.016;

        for (let x = 0; x < 1; x += step) {
            for (let y = 0.08; y < 0.88; y += step) {
                if (continents.some(p => insidePolygon(x, y, p))) {
                    mapDots.push({
                        x: x * width,
                        y: y * height,
                        pulse: Math.random() * Math.PI * 2
                    });
                }
            }
        }
    }

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        canvas.style.width = width + "px";
        canvas.style.height = height + "px";

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        nodes = Array.from(
            { length: width < 600 ? 28 : 65 },
            () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                phase: Math.random() * Math.PI * 2
            })
        );

        createMap();
    }

    function drawMap() {
        mapDots.forEach(dot => {
            const glow = 0.25 +
                Math.abs(Math.sin(frame * 0.015 + dot.pulse)) * 0.45;

            ctx.beginPath();
            ctx.arc(dot.x, dot.y, 1.1, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 145, 255, ${glow})`;
            ctx.fill();
        });
    }

    function drawConnections() {
        nodes.forEach((node, i) => {
            for (let j = i + 1; j < nodes.length; j++) {
                const other = nodes[j];

                const dx = other.x - node.x;
                const dy = other.y - node.y;
                const distance = Math.hypot(dx, dy);

                if (distance < 145) {
                    ctx.beginPath();
                    ctx.moveTo(node.x, node.y);
                    ctx.lineTo(other.x, other.y);

                    ctx.strokeStyle =
                        `rgba(0, 145, 255, ${0.16 * (1-distance/145)})`;

                    ctx.lineWidth = 0.8;
                    ctx.stroke();

                    // Moving data packet
                    const progress = (frame * 0.006 + i * 0.13) % 1;

                    const px = node.x + dx * progress;
                    const py = node.y + dy * progress;

                    ctx.beginPath();
                    ctx.arc(px, py, 2, 0, Math.PI * 2);
                    ctx.fillStyle = "#35dfff";
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = "#00aaff";
                    ctx.fill();
                    ctx.shadowBlur = 0;
                }
            }

            // Glowing network nodes
            const pulse = 3 + Math.sin(frame * 0.035 + node.phase) * 1.3;

            ctx.beginPath();
            ctx.arc(node.x, node.y, pulse, 0, Math.PI * 2);
            ctx.fillStyle = "#00c8ff";
            ctx.shadowBlur = 12;
            ctx.shadowColor = "#008cff";
            ctx.fill();
            ctx.shadowBlur = 0;
        });
    }

    function drawWirelessSignals() {
        const hubs = [
            { x: width * 0.18, y: height * 0.42 },
            { x: width * 0.50, y: height * 0.30 },
            { x: width * 0.82, y: height * 0.43 }
        ];

        hubs.forEach(hub => {
            for (let i = 0; i < 3; i++) {
                const radius = ((frame * 0.8 + i * 35) % 100);

                ctx.beginPath();
                ctx.arc(hub.x, hub.y, radius, 0, Math.PI * 2);
                ctx.strokeStyle =
                    `rgba(0, 190, 255, ${1 - radius / 100})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            }

            ctx.beginPath();
            ctx.arc(hub.x, hub.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = "#55eaff";
            ctx.fill();
        });
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        drawMap();
        drawConnections();
        drawWirelessSignals();

        frame++;

        if (!reducedMotion) {
            animationId = requestAnimationFrame(animate);
        }
    }

    resize();
    animate();

    window.addEventListener("resize", () => {
        cancelAnimationFrame(animationId);
        resize();
        animate();
    });
})();

