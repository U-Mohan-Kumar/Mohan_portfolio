
/* ======================================
   1. MOBILE NAVIGATION
====================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    navLinks.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


/* ======================================
   2. COPYRIGHT YEAR
====================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* ======================================
   3. ELECTRONICS & NETWORK BACKGROUND
====================================== */

(() => {

    const canvas = document.getElementById("network-bg");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;

    let nodes = [];
    let mapDots = [];

    let frame = 0;
    let animationId = null;

    const mobile = window.innerWidth < 600;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* CONTINENT SHAPES */

    const continents = [

        [
            [0.06,0.22],[0.12,0.12],[0.21,0.12],
            [0.25,0.20],[0.22,0.29],[0.17,0.34],
            [0.15,0.46],[0.11,0.43],[0.08,0.33]
        ],

        [
            [0.20,0.48],[0.25,0.46],[0.28,0.55],
            [0.26,0.68],[0.23,0.82],[0.20,0.72],
            [0.19,0.60]
        ],

        [
            [0.40,0.20],[0.47,0.14],[0.55,0.16],
            [0.59,0.25],[0.55,0.31],[0.52,0.38],
            [0.48,0.34],[0.44,0.29]
        ],

        [
            [0.47,0.37],[0.54,0.34],[0.59,0.44],
            [0.57,0.60],[0.53,0.77],[0.49,0.66],
            [0.46,0.51]
        ],

        [
            [0.57,0.18],[0.69,0.12],[0.84,0.17],
            [0.91,0.26],[0.85,0.36],[0.76,0.34],
            [0.70,0.43],[0.62,0.34]
        ],

        [
            [0.80,0.55],[0.87,0.53],[0.90,0.62],
            [0.85,0.69],[0.81,0.64]
        ]

    ];


    /* CHECK MAP DOT POSITION */

    function insidePolygon(x, y, polygon) {

        let inside = false;

        for (
            let i = 0, j = polygon.length - 1;
            i < polygon.length;
            j = i++
        ) {

            const xi = polygon[i][0];
            const yi = polygon[i][1];

            const xj = polygon[j][0];
            const yj = polygon[j][1];

            const intersect =
                ((yi > y) !== (yj > y)) &&
                (
                    x <
                    ((xj - xi) * (y - yi)) /
                    ((yj - yi) || 0.00001) + xi
                );

            if (intersect) {
                inside = !inside;
            }

        }

        return inside;

    }


    /* CREATE MAP DOTS */

    function createMap() {

        mapDots = [];

        const step = width < 600 ? 0.035 : 0.020;

        for (let x = 0; x < 1; x += step) {

            for (let y = 0.08; y < 0.88; y += step) {

                if (continents.some(polygon =>
                    insidePolygon(x, y, polygon)
                )) {

                    mapDots.push({

                        x: x * width,
                        y: y * height,
                        pulse: Math.random() * Math.PI * 2

                    });

                }

            }

        }

    }


    /* RESIZE CANVAS */

    function resize() {

        const dpr = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);

        canvas.style.width = width + "px";
        canvas.style.height = height + "px";

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const nodeCount = width < 600 ? 22 : 55;

        nodes = Array.from(
            { length: nodeCount },
            () => ({

                x: Math.random() * width,
                y: Math.random() * height,
                phase: Math.random() * Math.PI * 2

            })
        );

        createMap();

    }


    /* DRAW GLOWING MAP */

    function drawMap() {

        mapDots.forEach(dot => {

            const glow =
                0.25 +
                Math.abs(
                    Math.sin(frame * 0.015 + dot.pulse)
                ) * 0.45;

            ctx.beginPath();

            ctx.arc(
                dot.x,
                dot.y,
                1.1,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                `rgba(0, 145, 255, ${glow})`;

            ctx.fill();

        });

    }


    /* DRAW NETWORK CONNECTIONS */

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
                        `rgba(0, 145, 255, ${
                            0.16 * (1 - distance / 145)
                        })`;

                    ctx.lineWidth = 0.8;

                    ctx.stroke();


                    /* MOVING DATA PACKET */

                    const progress =
                        (frame * 0.006 + i * 0.13) % 1;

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


            /* GLOWING NETWORK NODES */

            const pulse =
                3 + Math.sin(frame * 0.035 + node.phase) * 1.3;

            ctx.beginPath();

            ctx.arc(
                node.x,
                node.y,
                pulse,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = "#00c8ff";

            ctx.shadowBlur = 12;
            ctx.shadowColor = "#008cff";

            ctx.fill();

            ctx.shadowBlur = 0;

        });

    }


    /* WIRELESS SIGNAL WAVES */

    function drawWirelessSignals() {

        const hubs = [

            { x: width * 0.18, y: height * 0.42 },
            { x: width * 0.50, y: height * 0.30 },
            { x: width * 0.82, y: height * 0.43 }

        ];

        hubs.forEach(hub => {

            for (let i = 0; i < 3; i++) {

                const radius =
                    (frame * 0.8 + i * 35) % 100;

                ctx.beginPath();

                ctx.arc(
                    hub.x,
                    hub.y,
                    radius,
                    0,
                    Math.PI * 2
                );

                ctx.strokeStyle =
                    `rgba(0, 190, 255, ${
                        1 - radius / 100
                    })`;

                ctx.lineWidth = 1;

                ctx.stroke();

            }

            ctx.beginPath();

            ctx.arc(
                hub.x,
                hub.y,
                4,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = "#55eaff";

            ctx.fill();

        });

    }


    /* ANIMATION LOOP */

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


    /* START BACKGROUND */

    resize();

    animate();


    /* HANDLE WINDOW RESIZE */

    let resizeTimeout;

    window.addEventListener("resize", () => {

        clearTimeout(resizeTimeout);

        resizeTimeout = setTimeout(() => {

            if (animationId !== null) {
                cancelAnimationFrame(animationId);
            }

            resize();

            animate();

        }, 150);

    });


    /* PAUSE WHEN PAGE IS HIDDEN */

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {

            if (animationId !== null) {
                cancelAnimationFrame(animationId);
                animationId = null;
            }

        } else if (!reducedMotion && animationId === null) {

            animate();

        }

    });

})();
