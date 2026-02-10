document.addEventListener('DOMContentLoaded', () => {
    initSkillsFilter();
    generateBackgroundDots();

    // Optional: Add parallax effect to circles on mouse move
    const container = document.querySelector('.background-container');
    if (container) {
        document.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.clientX) / 50;
            const y = (window.innerHeight / 2 - e.clientY) / 50;

            container.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
        });
    }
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
