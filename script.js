// ===== Navbar Scroll Effect =====
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 35, 66, 0.98)';
        navbar.style.padding = '0.75rem 5%';
    } else {
        navbar.style.background = 'rgba(10, 35, 66, 0.95)';
        navbar.style.padding = '1rem 5%';
    }
});

// ===== Smooth Scroll for Navigation =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ===== Intersection Observer for Animations =====
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe wildlife cards
document.querySelectorAll('.wildlife-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// Add animation class styles
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// Stagger animations for cards
document.querySelectorAll('.wildlife-card').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.15}s`;
});

// ===== Fun Easter Egg: Konami Code =====
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateEasterEgg() {
    // Rain of tortoises! 🐢
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const tortoise = document.createElement('div');
            tortoise.textContent = '🐢';
            tortoise.style.cssText = `
                position: fixed;
                top: -50px;
                left: ${Math.random() * 100}vw;
                font-size: ${30 + Math.random() * 30}px;
                z-index: 9999;
                pointer-events: none;
                animation: fall ${3 + Math.random() * 2}s linear forwards;
            `;
            document.body.appendChild(tortoise);
            
            setTimeout(() => tortoise.remove(), 5000);
        }, i * 100);
    }
    
    // Add falling animation if not exists
    if (!document.querySelector('#easter-egg-style')) {
        const easterStyle = document.createElement('style');
        easterStyle.id = 'easter-egg-style';
        easterStyle.textContent = `
            @keyframes fall {
                to {
                    transform: translateY(110vh) rotate(360deg);
                }
            }
        `;
        document.head.appendChild(easterStyle);
    }
}

// ===== Parallax Effect on Hero =====
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-content');
    if (hero) {
        const scrolled = window.scrollY;
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = 1 - (scrolled / 600);
    }
});

// ===== Console Welcome Message =====
console.log('%c🐢 Welcome to the Galápagos! 🌴', 'font-size: 24px; color: #1c5d99;');
console.log('%cTry the Konami code for a surprise! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️🅱️🅰️', 'font-size: 12px; color: #2d6a4f;');
