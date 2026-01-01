// Mobile Navigation Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const sideNav = document.querySelector('.side-nav');
const navLinks = document.querySelectorAll('.nav-link');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        sideNav.classList.toggle('active');
        document.body.style.overflow = sideNav.classList.contains('active') ? 'hidden' : 'auto';
    });
}

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (mobileMenuBtn) {
            mobileMenuBtn.classList.remove('active');
            sideNav.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});

// Active navigation link highlighting
const sections = document.querySelectorAll('.section, .hero-section');

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.3
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            
            // Remove active class from all links
            navLinks.forEach(link => {
                link.style.color = 'var(--slate)';
            });
            
            // Add active class to current link
            const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
            if (activeLink) {
                activeLink.style.color = 'var(--green)';
            }
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// Smooth scroll reveal animation
const revealElements = document.querySelectorAll('.about-content, .motivation-content, .experience-item, .vision-card, .personality-card');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const revealPoint = 100;
    
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        
        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('reveal', 'active');
        }
    });
};

// Initialize reveal elements
revealElements.forEach(element => {
    element.classList.add('reveal');
});

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Parallax effect for cursor (optional enhancement)
let mouseX = 0;
let mouseY = 0;
let currentX = 0;
let currentY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animate() {
    const diffX = mouseX - currentX;
    const diffY = mouseY - currentY;
    
    currentX += diffX * 0.1;
    currentY += diffY * 0.1;
    
    requestAnimationFrame(animate);
}

animate();

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sideNav.classList.contains('active')) {
        mobileMenuBtn.classList.remove('active');
        sideNav.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Fade in animation for hero section
const heroContent = document.querySelector('.hero-content');
if (heroContent) {
    setTimeout(() => {
        heroContent.style.opacity = '1';
    }, 100);
}

// Debounce function for performance
function debounce(func, wait = 10, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Apply debounce to scroll-heavy functions
const debouncedReveal = debounce(revealOnScroll);
window.addEventListener('scroll', debouncedReveal);

// Add focus visible polyfill for better accessibility
const handleFirstTab = (e) => {
    if (e.keyCode === 9) {
        document.body.classList.add('user-is-tabbing');
        window.removeEventListener('keydown', handleFirstTab);
        window.addEventListener('mousedown', handleMouseDownOnce);
    }
};

const handleMouseDownOnce = () => {
    document.body.classList.remove('user-is-tabbing');
    window.removeEventListener('mousedown', handleMouseDownOnce);
    window.addEventListener('keydown', handleFirstTab);
};

window.addEventListener('keydown', handleFirstTab);

// Prefers reduced motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    // Disable animations for users who prefer reduced motion
    document.querySelectorAll('.reveal').forEach(el => {
        el.style.transition = 'none';
        el.classList.add('active');
    });
}

// Console message for developers
console.log('%c안녕하세요! 👋', 'font-size: 20px; font-weight: bold; color: #64ffda; background: #0a192f; padding: 10px;');
console.log('%c제 포트폴리오를 봐주셔서 감사합니다!', 'font-size: 14px; color: #8892b0; background: #0a192f; padding: 5px;');
console.log('%c- 김민수', 'font-size: 14px; font-style: italic; color: #8892b0; background: #0a192f; padding: 5px;');

// Easter egg: Secret code
let secretCode = [];
const secretSequence = ['KeyG', 'KeyO', 'KeyO', 'KeyD'];

document.addEventListener('keydown', (e) => {
    secretCode.push(e.code);
    secretCode = secretCode.slice(-4);
    
    if (secretCode.join('') === secretSequence.join('')) {
        // Create sparkle effect
        for (let i = 0; i < 50; i++) {
            createSparkle();
        }
        console.log('%c🎉 히든 기능 발견! 개발자의 열정을 찾으셨습니다!', 'font-size: 16px; color: #64ffda; background: #0a192f; padding: 10px;');
    }
});

function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'fixed';
    sparkle.style.width = '10px';
    sparkle.style.height = '10px';
    sparkle.style.backgroundColor = '#64ffda';
    sparkle.style.borderRadius = '50%';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '9999';
    sparkle.style.left = Math.random() * window.innerWidth + 'px';
    sparkle.style.top = Math.random() * window.innerHeight + 'px';
    sparkle.style.animation = 'sparkle 1s ease-out forwards';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

// Add sparkle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkle {
        0% {
            opacity: 1;
            transform: scale(0) rotate(0deg);
        }
        50% {
            opacity: 1;
            transform: scale(1) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: scale(0) rotate(360deg);
        }
    }
    
    .user-is-tabbing *:focus {
        outline: 2px dashed #64ffda !important;
        outline-offset: 3px !important;
    }
`;
document.head.appendChild(style);

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (sideNav.classList.contains('active') && 
        !sideNav.contains(e.target) && 
        !mobileMenuBtn.contains(e.target)) {
        mobileMenuBtn.classList.remove('active');
        sideNav.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Performance: Lazy load sections
if ('IntersectionObserver' in window) {
    const lazyLoadObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
                lazyLoadObserver.unobserve(entry.target);
            }
        });
    });
    
    document.querySelectorAll('.section').forEach(section => {
        lazyLoadObserver.observe(section);
    });
}

// Add smooth scroll behavior for older browsers
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Track scroll direction
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop) {
        // Scrolling down
        document.body.classList.add('scroll-down');
        document.body.classList.remove('scroll-up');
    } else {
        // Scrolling up
        document.body.classList.add('scroll-up');
        document.body.classList.remove('scroll-down');
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, false);
