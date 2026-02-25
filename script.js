/* ============================================================
   8-BIT MARIO PORTFOLIO — SCRIPT.JS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ── Mobile Nav Toggle ──
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            navToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                navToggle.textContent = '☰';
            });
        });
    }

    // ── Coin Counter Animation ──
    const coinCountEl = document.getElementById('coinCount');
    let coinTarget = 99;
    let currentCoin = 0;

    function animateCoins() {
        if (currentCoin < coinTarget) {
            currentCoin++;
            if (coinCountEl) {
                coinCountEl.textContent = currentCoin.toString().padStart(2, '0');
            }
            setTimeout(animateCoins, 30);
        }
    }

    // Start coin animation when hero is visible
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCoins();
                heroObserver.disconnect();
            }
        });
    }, { threshold: 0.5 });

    const heroSection = document.getElementById('hero');
    if (heroSection) heroObserver.observe(heroSection);

    // ── Scroll Reveal Animation ──
    const revealElements = document.querySelectorAll(
        '.dialog-box, .skill-item, .trophy-card, .edu-card, .info-item, .contact-link, .about-photo-wrapper'
    );

    revealElements.forEach(el => {
        el.classList.add('reveal');
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ── Navbar Scroll Effect ──
    const nav = document.getElementById('game-nav');
    let lastScrollY = 0;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.4)';
        } else {
            nav.style.boxShadow = 'none';
        }

        lastScrollY = currentScrollY;
    });

    // ── Parallax for Clouds ──
    const clouds = document.querySelectorAll('.cloud');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        clouds.forEach((cloud, i) => {
            const speed = 0.1 + (i * 0.05);
            cloud.style.transform = `translateY(${scrollY * speed}px)`;
        });
    });

    // ── Active Nav Link Highlighting ──
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navAnchors.forEach(a => {
            a.style.color = '';
            a.style.borderColor = 'transparent';
            if (a.getAttribute('href') === '#' + current) {
                a.style.color = '#FFD700';
                a.style.borderColor = '#FFD700';
            }
        });
    });

    // ── Skill Items Hover Sound (CSS handles animation, this adds interaction feel) ──
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transition = 'all 0.15s';
        });
    });

    // ── Trophy Shimmer on Scroll ──
    const trophyCards = document.querySelectorAll('.trophy-card');
    const trophyObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animationDelay = `${index * 0.15}s`;
                    entry.target.classList.add('visible');
                }, index * 150);
            }
        });
    }, { threshold: 0.2 });

    trophyCards.forEach(card => trophyObserver.observe(card));

    // ── Typing effect for hero subtitle ──
    const subtitle = document.querySelector('.hero-subtitle');
    if (subtitle) {
        const fullText = subtitle.textContent;
        subtitle.textContent = '';
        subtitle.style.opacity = '1';
        let charIndex = 0;

        function typeChar() {
            if (charIndex < fullText.length) {
                subtitle.textContent += fullText[charIndex];
                charIndex++;
                setTimeout(typeChar, 80);
            }
        }

        // Start typing after a brief delay
        setTimeout(typeChar, 800);
    }

    // ── Question block "bump" on click ──
    const questionBlocks = document.querySelectorAll('.question-block');
    questionBlocks.forEach(block => {
        block.style.cursor = 'pointer';
        block.addEventListener('click', () => {
            block.style.animation = 'none';
            block.offsetHeight; // trigger reflow
            block.style.animation = 'bump 0.3s ease';
            
            // Create a floating coin effect
            const coin = document.createElement('span');
            coin.textContent = '🪙';
            coin.style.cssText = `
                position: absolute;
                font-size: 20px;
                pointer-events: none;
                animation: coinPop 0.6s ease forwards;
                z-index: 100;
            `;
            block.style.position = 'relative';
            block.appendChild(coin);
            setTimeout(() => coin.remove(), 700);
        });
    });

    // Add bump and coinPop keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes bump {
            0% { transform: translateY(0); }
            30% { transform: translateY(-16px); }
            60% { transform: translateY(-4px); }
            100% { transform: translateY(0); }
        }
        @keyframes coinPop {
            0% { transform: translateY(0); opacity: 1; }
            100% { transform: translateY(-50px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    // ── Smooth scroll offset for fixed nav ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 70;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ── Console Easter Egg ──
    console.log('%c🍄 SUPER ALLIQA PORTFOLIO 🍄', 'font-size: 24px; color: #E52521; font-weight: bold; text-shadow: 2px 2px #FFD700;');
    console.log('%cBuilt with ❤️ by Google Antigravity', 'font-size: 12px; color: #43B047;');
    console.log('%c🪙 You found a secret coin! +100 points!', 'font-size: 10px; color: #FFD700;');
});
