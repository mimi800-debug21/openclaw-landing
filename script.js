// ==========================================
// OpenClaw Landing Page - JavaScript
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollAnimations();
    initCounterAnimations();
    initTypingAnimation();
    initParallax();
    initSmoothScroll();
});

// ==========================================
// Navigation
// ==========================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    
    // Scroll effect for navbar
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// ==========================================
// Scroll Animations (Framer-style)
// ==========================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                // Optionally unobserve after animation
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => observer.observe(el));
    
    // Initial check for elements already in view
    setTimeout(() => {
        animatedElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                el.classList.add('animate-in');
            }
        });
    }, 100);
}

// ==========================================
// Counter Animations
// ==========================================
function initCounterAnimations() {
    const counters = document.querySelectorAll('[data-count]');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseFloat(element.dataset.count);
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();
    
    const isDecimal = target % 1 !== 0;
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (ease-out cubic)
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        
        const current = start + (target - start) * easeProgress;
        
        if (isDecimal) {
            element.textContent = current.toFixed(1);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// ==========================================
// Typing Animation (Chat Preview)
// ==========================================
function initTypingAnimation() {
    const typingIndicator = document.querySelector('.typing-indicator');
    if (!typingIndicator) return;
    
    const messages = [
        "Na klar! Ich erstelle dir eine moderne, animierte Landing Page im Framer-Style...",
        "Das wird ein echter Hingucker mit Glassmorphism-Effekten...",
        "Fertig! Die Seite ist live. 🎉"
    ];
    
    let messageIndex = 0;
    
    // Simulate typing completion after delay
    setInterval(() => {
        if (typingIndicator.closest('.message')) {
            const bubble = typingIndicator.parentElement;
            const parent = bubble.closest('.message');
            
            // Remove typing indicator
            bubble.innerHTML = `<p>${messages[messageIndex]}</p>`;
            parent.classList.remove('typing');
            
            // Cycle to next message
            setTimeout(() => {
                messageIndex = (messageIndex + 1) % messages.length;
                bubble.innerHTML = `<div class="typing-indicator"><span></span><span></span><span></span></div>`;
                parent.classList.add('typing');
            }, 4000);
        }
    }, 5000);
}

// ==========================================
// Parallax Effects
// ==========================================
function initParallax() {
    const orbs = document.querySelectorAll('.gradient-orb');
    
    let ticking = false;
    
    window.addEventListener('mousemove', (e) => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const x = (e.clientX / window.innerWidth - 0.5) * 20;
                const y = (e.clientY / window.innerHeight - 0.5) * 20;
                
                orbs.forEach((orb, index) => {
                    const factor = (index + 1) * 0.3;
                    orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
                });
                
                ticking = false;
            });
            
            ticking = true;
        }
    });
}

// ==========================================
// Smooth Scroll
// ==========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const navHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = target.offsetTop - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==========================================
// Feature Card Hover Effects
// ==========================================
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ==========================================
// Magnetic Button Effect
// ==========================================
document.querySelectorAll('.btn-glow, .btn-primary').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
    });
});

// ==========================================
// Code Window Line Highlight Effect
// ==========================================
const codeWindow = document.querySelector('.code-window');
if (codeWindow) {
    const lines = codeWindow.querySelectorAll('.code-content pre code');
    
    // Add subtle glow animation to code window
    setInterval(() => {
        codeWindow.style.boxShadow = `0 16px 64px rgba(0, 0, 0, 0.5), 0 0 ${30 + Math.random() * 20}px rgba(99, 102, 241, ${0.1 + Math.random() * 0.1})`;
    }, 2000);
}

// ==========================================
// Scroll Progress Indicator
// ==========================================
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(135deg, #6366f1, #ec4899);
        z-index: 9999;
        transition: width 0.1s ease;
        width: 0%;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        progressBar.style.width = `${progress}%`;
    });
}

createScrollProgress();

// ==========================================
// Cursor Glow Effect (Optional Enhancement)
// ==========================================
function createCursorGlow() {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    glow.style.cssText = `
        position: fixed;
        width: 400px;
        height: 400px;
        background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 0;
        transform: translate(-50%, -50%);
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    document.body.appendChild(glow);
    
    let cursorTicking = false;
    
    document.addEventListener('mousemove', (e) => {
        if (!cursorTicking) {
            requestAnimationFrame(() => {
                glow.style.left = e.clientX + 'px';
                glow.style.top = e.clientY + 'px';
                glow.style.opacity = '1';
                cursorTicking = false;
            });
            cursorTicking = true;
        }
    });
    
    document.addEventListener('mouseleave', () => {
        glow.style.opacity = '0';
    });
}

createCursorGlow();

// ==========================================
// Intersection Observer for Reveal Animations
// ==========================================
const revealElements = document.querySelectorAll('.feature-card, .capability-item, .testimonial-card, .vision-feature');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
});

// ==========================================
// Dynamic Year in Footer
// ==========================================
const yearElement = document.querySelector('.footer-bottom p');
if (yearElement) {
    const currentYear = new Date().getFullYear();
    yearElement.innerHTML = yearElement.innerHTML.replace('2025', currentYear);
}

// ==========================================
// Performance: Reduce animations on low-end devices
// ==========================================
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--transition-base', '0s');
    document.documentElement.style.setProperty('--transition-slow', '0s');
    
    // Remove orbit animations
    document.querySelectorAll('.orbit').forEach(orbit => {
        orbit.style.animation = 'none';
    });
    
    document.querySelectorAll('.orbit-item').forEach(item => {
        item.style.animation = 'none';
    });
}

// ==========================================
// Console Easter Egg
// ==========================================
console.log('%c⚡ OpenClaw', 'font-size: 24px; font-weight: bold; color: #6366f1;');
console.log('%cDer KI-Agent, der mitdenkt.', 'font-size: 14px; color: #8b949e;');
console.log('%cInteresse? Schau vorbei: https://github.com/openclaw/openclaw', 'font-size: 12px; color: #22d3ee;');