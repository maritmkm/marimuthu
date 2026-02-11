document.addEventListener('DOMContentLoaded', () => {
    initSkillsFilter();
    generateBackgroundDots();

    // Optional: Add parallax effect to circles on mouse move
    // Smooth Parallax for Orbital Rings
    const rings = [
        { el: document.querySelector('.ring-1'), factor: 0.04 }, // Inner - moves most
        { el: document.querySelector('.ring-2'), factor: 0.03 },
        { el: document.querySelector('.ring-3'), factor: 0.02 },
        { el: document.querySelector('.ring-4'), factor: 0.01 }  // Outer - moves least
    ];

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = 0;
    let currentY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateParallax() {
        // Calculate distance from center
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        // Target offset based on mouse position (Follows mouse)
        const targetX = (mouseX - centerX);
        const targetY = (mouseY - centerY);

        // Lerp for smoothness (0.05 is the easing factor)
        // We track a global 'current' offset and apply factors per ring
        // Actually, strictly correct lerp targets per ring, but we can simplify:
        // Use one lerped vector for the 'mouse influence'

        // We'll just define the lerp loop to run constantly

        rings.forEach(ring => {
            if (ring.el) {
                // We store current positions on the element or calculate fresh?
                // Easiest is to just calculate the target based on *current filtered mouse*?
                // No, standard lerp is: prop += (target - prop) * speed;

                if (!ring.currentX) ring.currentX = 0;
                if (!ring.currentY) ring.currentY = 0;

                const ringTargetX = targetX * ring.factor;
                const ringTargetY = targetY * ring.factor;

                ring.currentX += (ringTargetX - ring.currentX) * 0.05;
                ring.currentY += (ringTargetY - ring.currentY) * 0.05;

                ring.el.style.marginLeft = `${ring.currentX}px`;
                ring.el.style.marginTop = `${ring.currentY}px`;
            }
        });

        requestAnimationFrame(animateParallax);
    }

    animateParallax();

    // Navbar Scroll Behavior (Hide Down, Show Up)
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;

        // Toggle background on scroll
        if (scrollTop > 10) {
            navbar.classList.add('nav-scrolled');
        } else {
            navbar.classList.remove('nav-scrolled');
        }

        if (scrollTop > lastScrollTop && scrollTop > 50) {
            // Scrolling Down
            navbar.classList.add('nav-hidden');
        } else {
            // Scrolling Up
            navbar.classList.remove('nav-hidden');
        }
        lastScrollTop = scrollTop;
    });
});

function initSkillsFilter() {
    const tabs = document.querySelectorAll('.skill-tab');
    const cards = document.querySelectorAll('.skill-card');

    if (!tabs.length || !cards.length) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');

            const filter = tab.getAttribute('data-filter');

            cards.forEach(card => {
                const category = card.getAttribute('data-category');

                // If filter is 'all' (if we had one) or matches category
                // For now, prompt implies distinct tabs, so we just match category
                // Or if we want a tab to show all, we'd handle that. 
                // But prompt: "Frontend, Backend, Tools". So strict filter is likely intended.
                // However, user might expect to see some cross-over? No, let's Stick to strictly matching data-category

                if (category === filter || filter === 'all') {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.classList.remove('hidden');
                    }, 10);
                } else {
                    card.classList.add('hidden');
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300); // Wait for transition
                }
            });
        });
    });

    // Trigger first tab to ensure correct initial state if needed
    // Actually HTML has .active on frontend and correct cards, but let's hide others just in case css didn't
    const activeTab = document.querySelector('.skill-tab.active');
    if (activeTab) {
        const filter = activeTab.getAttribute('data-filter');
        cards.forEach(card => {
            if (card.getAttribute('data-category') !== filter) {
                card.style.display = 'none';
                card.classList.add('hidden');
            }
        });
    }
}

function generateBackgroundDots() {
    const defaultTransform = 'translate(-50%, -50%)';
    const circles = [
        { radius: 225, count: 3 }, // Radius is half of width defined in CSS
        { radius: 425, count: 5 },
        { radius: 625, count: 8 },
        { radius: 825, count: 10 }
    ];

    const container = document.getElementById('dots');

    if (!container) return; // Exit if container doesn't exist

    circles.forEach((circle, index) => {
        for (let i = 0; i < circle.count; i++) {
            const dot = document.createElement('div');
            dot.classList.add('orbit-dot');

            // Random angle
            const angle = Math.random() * Math.PI * 2;

            // Calculate position relative to center
            // CSS expects translate from center-center
            const x = Math.cos(angle) * circle.radius;
            const y = Math.sin(angle) * circle.radius;

            // We use transform directly to position them relative to the center of the container
            // The container is fixed at screen center
            dot.style.transform = `${defaultTransform} translate(${x}px, ${y}px)`;

            // Vary opacity slightly for texture
            dot.style.opacity = 0.3 + Math.random() * 0.5;

            // Vary size slightly
            const size = 2 + Math.random() * 3;
            dot.style.width = `${size}px`;
            dot.style.height = `${size}px`;

            container.appendChild(dot);
        }
    });
}
