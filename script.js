/**
 * JOHNSON ALAO PORTFOLIO WORKFLOW LOGIC
 */

document.addEventListener('DOMContentLoaded', () => {
    initializeSkillFilters();
    initializeScrollIndicator();
    initializeActiveNavbarTracking();
});

/**
 * 1. Skill Matrix Category Filtering Engine
 */
function initializeSkillFilters() {
    const tabs = document.querySelectorAll('.skill-tab');
    const cards = document.querySelectorAll('.skill-card');

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            // Remove active style from all sibling filter buttons
            tabs.forEach(t => t.classList.remove('active'));
            // Add active focus state back to current target
            e.currentTarget.classList.add('active');

            const completeCategory = e.currentTarget.getAttribute('data-filter');

            // Iterate across each layout element card
            cards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (completeCategory === 'all' || cardCategory === completeCategory) {
                    card.style.display = 'flex';
                    // Trigger fading transition entry styles
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    card.style.display = 'none';
                }
            });
        });
    });
}

/**
 * 2. Top Real-Time Scroll Indicator Progression Bar
 */
function initializeScrollIndicator() {
    const progressBar = document.getElementById('scroll-progress');
    
    window.addEventListener('scroll', () => {
        const windowScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercentage = (windowScroll / totalHeight) * 100;
        
        if (progressBar) {
            progressBar.style.width = scrollPercentage + '%';
        }
    });
}

/**
 * 3. Spy Scroll Tracker for Navbar State Focus
 */
function initializeActiveNavbarTracking() {
    const sections = document.querySelectorAll('header, section, footer');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // Catch active viewport index
            if (pageYOffset >= (sectionTop - 120)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-purple-700', 'font-bold');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('text-purple-700', 'font-bold');
            }
        });
    });
}