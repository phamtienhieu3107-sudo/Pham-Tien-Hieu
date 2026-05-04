// ============================================
// SCROLL ANIMATIONS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initCardInteractions();
    initParallaxEffect();
    initScrollIndicator();
});

// ============================================
// INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll('.info-card');
    cards.forEach(card => {
        observer.observe(card);
    });
}

// ============================================
// CARD HOVER INTERACTIONS
// ============================================

function initCardInteractions() {
    const cards = document.querySelectorAll('.info-card');

    cards.forEach((card, index) => {
        card.addEventListener('mouseenter', () => {
            // Add glow effect
            card.style.boxShadow = '0 15px 40px rgba(52, 152, 219, 0.25)';

            // Animate icon
            const icon = card.querySelector('.info-icon');
            icon.style.animation = 'none';
            setTimeout(() => {
                icon.style.animation = '';
            }, 10);
        });

        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        });

        // Staggered animation on page load
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease-out';
        card.style.transitionDelay = `${0.2 + index * 0.1}s`;

        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 10);
    });
}

// ============================================
// PARALLAX EFFECT
// ============================================

function initParallaxEffect() {
    // Parallax effect disabled for cleaner look
}

// ============================================
// SCROLL INDICATOR ANIMATION
// ============================================

function initScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '0.6';
            scrollIndicator.style.pointerEvents = 'auto';
        }
    });
}

// ============================================
// SMOOTH ANIMATIONS ON LOAD
// ============================================

window.addEventListener('load', () => {
    console.log('Introduction page loaded successfully!');
    
    // Add a subtle fade-in to the entire page
    const container = document.querySelector('.container');
    if (container) {
        container.style.animation = 'fadeIn 0.5s ease-out';
    }
});

// ============================================
// KEYBOARD NAVIGATION
// ============================================

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
        window.scrollBy(0, 100);
    } else if (e.key === 'ArrowUp') {
        window.scrollBy(0, -100);
    }
});

// ============================================
// MOBILE OPTIMIZATIONS
// ============================================

function isMobileDevice() {
    return window.innerWidth <= 768;
}

if (isMobileDevice()) {
    // Disable parallax on mobile for better performance
    document.removeEventListener('mousemove', initParallaxEffect);
}

window.addEventListener('resize', () => {
    if (isMobileDevice()) {
        const imageWrapper = document.querySelector('.image-wrapper');
        if (imageWrapper) {
            imageWrapper.style.transform = 'none';
        }
    }
});

// ============================================
// SCROLL PERFORMANCE OPTIMIZATION
// ============================================

let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            updateScrollPosition();
            ticking = false;
        });
        ticking = true;
    }
});

function updateScrollPosition() {
    const scrolled = window.scrollY;
    const parallaxElements = document.querySelectorAll('.float-element');

    parallaxElements.forEach((el, index) => {
        el.style.transform = `translateY(${scrolled * (0.1 + index * 0.05)}px)`;
    });
}
