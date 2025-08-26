
document.addEventListener('DOMContentLoaded', function () {
    console.log('Legacy Trails Website Loading...');

    // Initialize all components
    initializeNavigation();
    initializeHeroAnimations();
    initializeGallery();
    initializeVideos();
    initializeFacultyMessages();
    initializeScrollAnimations();
    initializeModals();
    initializeBackToTop();
    initializeResponsive();

    console.log('Legacy Trails Website Fully Loaded!');
});

// Navigation Functions
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.querySelector('.navbar');

    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function () {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
    }

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }

            // Close mobile menu
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });

    // CTA button scroll
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function () {
            const aboutSection = document.querySelector('#about');
            if (aboutSection) {
                const offsetTop = aboutSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }

    // Navbar scroll effects
    let lastScrollTop = 0;
    let ticking = false;

    function updateNavbar() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Background opacity
        if (scrollTop > 50) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }

        // Active link highlighting
        const sections = document.querySelectorAll('section[id]');
        let currentSection = '';

        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 120 && rect.bottom >= 120) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });

        lastScrollTop = scrollTop;
        ticking = false;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    });
}

// Hero Section Animations
function initializeHeroAnimations() {
    // GSAP SplitText word-by-word stagger animation for hero-title
    if (window.SplitText) {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            // Split into words
            const split = new SplitText(heroTitle, { type: 'words' });
            gsap.from(split.words, {
                opacity: 0,
                y: 40,
                stagger: 0.15,
                duration: 1,
                ease: 'power2.out'
            });
        }
    }
}

// Gallery Functions
function initializeGallery() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const category = this.getAttribute('data-category');

            // Update active tab
            tabBtns.forEach(tab => tab.classList.remove('active'));
            this.classList.add('active');

            // Show/hide gallery items
            galleryItems.forEach(item => {
                item.classList.remove('active');
                if (item.classList.contains(category)) {
                    setTimeout(() => {
                        item.classList.add('active');
                    }, 100);
                }
            });
        });
    });

    // Photo frame hover effects
    const photoFrames = document.querySelectorAll('.photo-frame');
    photoFrames.forEach(frame => {
        frame.addEventListener('click', function () {
            const info = this.querySelector('.photo-info');
            if (info) {
                openLightbox(info.querySelector('h4').textContent, info.querySelector('p').textContent);
            }
        });

        // Add hover sound effect (visual feedback)
        frame.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-8px) rotate(' + (Math.random() * 4 - 2) + 'deg)';
        });

        frame.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) rotate(0deg)';
        });
    });
}

// Video Functions
function initializeVideos() {
    const playOverlays = document.querySelectorAll('.play-overlay');

    playOverlays.forEach(overlay => {
        overlay.addEventListener('click', function () {
            const videoId = this.getAttribute('data-video');
            openVideoModal(videoId);
        });
    });

    // Video card hover effects
    const videoCards = document.querySelectorAll('.video-card');
    videoCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            const playBtn = this.querySelector('.play-btn');
            if (playBtn) {
                playBtn.style.transform = 'scale(1.1)';
                playBtn.style.background = 'var(--legacy-gold-secondary)';
            }
        });

        card.addEventListener('mouseleave', function () {
            const playBtn = this.querySelector('.play-btn');
            if (playBtn) {
                playBtn.style.transform = 'scale(1)';
                playBtn.style.background = 'var(--legacy-gold-primary)';
            }
        });
    });
}

// Faculty Messages Functions
function initializeFacultyMessages() {
    const messageCards = document.querySelectorAll('.message-card');

    messageCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(30, 58, 138, 0.15)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        });
    });
}

// Modal Functions
function initializeModals() {
    // Close modal when clicking outside
    document.addEventListener('click', function (e) {
        const lightbox = document.getElementById('lightbox');
        const videoModal = document.getElementById('video-modal');

        if (e.target === lightbox) {
            // closeLightbox();
        }

        if (e.target === videoModal) {
            closeVideoModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            // closeLightbox();
            closeVideoModal();
        }
    });

    // Close buttons
    const lightboxClose = document.querySelector('.lightbox-close');
    const videoClose = document.querySelector('.video-close');

    // if (lightboxClose) {
    //     lightboxClose.addEventListener('click', closeLightbox);
    // }

    if (videoClose) {
        videoClose.addEventListener('click', () => {
            console.log("video closed")
            closeVideoModal()
        });
    }
}

// function openLightbox(title, description) {
//     const lightbox = document.getElementById('lightbox');
//     const lightboxTitle = lightbox.querySelector('.lightbox-info h3');
//     const lightboxDesc = lightbox.querySelector('.lightbox-info p');

//     if (lightboxTitle) lightboxTitle.textContent = title;
//     if (lightboxDesc) lightboxDesc.textContent = description;

//     lightbox.classList.remove('hidden');
//     lightbox.classList.add('active');
//     document.body.style.overflow = 'hidden';
// }

// function closeLightbox() {
//     const lightbox = document.getElementById('lightbox');
//     lightbox.classList.remove('active');

//     setTimeout(() => {
//         lightbox.classList.add('hidden');
//         document.body.style.overflow = '';
//     }, 300);
// }

function openVideoModal(videoId) {
    const videoModal = document.getElementById('video-modal');
    const videoContainer = videoModal.querySelector('.video-player-container');

    // Update video content based on videoId
    videoContainer.innerHTML = `
        <video src=${getVideoTitle(videoId)} class="w-full h-full shadow-2xl" controls ></video>
    `

    videoModal.classList.remove('hidden');
    videoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
    const videoModal = document.getElementById('video-modal');
    videoModal.classList.remove('active');

    setTimeout(() => {
        videoModal.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}

function getVideoTitle(videoId) {
    const titles = {
        'sports-day': './video/2.mp4',
        'Old memories': './video/old.mp4',
        'Batch': './video/batch.mp4',
        'tech-fest': './assets/videos/video4.mp4'
    };
    return titles[videoId] || 'Video Content';
}

// Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-on-scroll');

                // Special animations for specific elements
                if (entry.target.classList.contains('achievement-card')) {
                    animateAchievementCard(entry.target);
                }

                if (entry.target.classList.contains('contribution-card')) {
                    animateContributionCard(entry.target);
                }

                if (entry.target.classList.contains('message-card')) {
                    animateMessageCard(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe all animatable elements
    const animatableElements = document.querySelectorAll(`
        .about-card, .photo-frame, .video-card, .timeline-item, 
        .contribution-card, .message-card, .achievement-card,
        .memory-item, .team-member, .mentor-card
    `);

    animatableElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        observer.observe(element);
    });
}

function animateAchievementCard(card) {
    const icon = card.querySelector('.achievement-icon');
    if (icon) {
        setTimeout(() => {
            icon.style.animation = 'bounce 1s ease-in-out';
        }, 300);
    }
}

function animateContributionCard(card) {
    card.style.transform = 'translateY(0) rotate(' + (Math.random() * 2 - 1) + 'deg)';
}

function animateMessageCard(card) {
    card.style.transform = 'translateY(0) scale(1)';
    card.style.boxShadow = '0 10px 25px rgba(30, 58, 138, 0.1)';
}

// Back to Top Button
function initializeBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        window.addEventListener('scroll', function () {
            if (window.pageYOffset > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });
    }
}

// Responsive Functions
function initializeResponsive() {
    // Handle window resize
    window.addEventListener('resize', function () {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');

        if (window.innerWidth > 768) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });

    // Touch events for mobile
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');

        // Add touch feedback
        const touchElements = document.querySelectorAll('button, .photo-frame, .video-card, .contribution-card');
        touchElements.forEach(element => {
            element.addEventListener('touchstart', function () {
                this.style.opacity = '0.8';
            });

            element.addEventListener('touchend', function () {
                this.style.opacity = '1';
            });
        });
    }
}

// Utility Functions
function createConfetti() {
    const confettiColors = ['#f59e0b', '#1e3a8a', '#3b82f6', '#d97706'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${confettiColors[Math.floor(Math.random() * confettiColors.length)]};
            top: -10px;
            left: ${Math.random() * 100}vw;
            animation: confettiFall ${Math.random() * 2 + 2}s linear forwards;
            z-index: 10000;
        `;

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 4000);
    }
}

// Add confetti animation to CSS
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(360deg);
        }
    }
    
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
        40% { transform: translateY(-10px); }
        60% { transform: translateY(-5px); }
    }
    
    .menu-open {
        overflow: hidden;
    }
    
    .touch-device button:hover {
        transform: none !important;
    }
    
    .expanded .contribution-text {
        max-height: none !important;
        overflow: visible !important;
    }
    
    .quiz-option.selected {
        background: var(--legacy-blue-light) !important;
        border-color: var(--legacy-blue-primary) !important;
        font-weight: 600;
    }
    
    .timeline-notification {
        font-family: 'Inter', sans-serif;
        font-size: 14px;
    }
`;

document.head.appendChild(confettiStyle);

// Initialize lazy loading for better performance
function initializeLazyLoading() {
    const lazyElements = document.querySelectorAll('[data-lazy]');
    const lazyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const src = element.getAttribute('data-lazy');
                element.setAttribute('src', src);
                element.removeAttribute('data-lazy');
                lazyObserver.unobserve(element);
            }
        });
    });

    lazyElements.forEach(element => {
        lazyObserver.observe(element);
    });
}

// Performance optimization
function optimizePerformance() {
    // Debounce scroll events
    let scrollTimer = null;
    const originalScrollHandler = window.onscroll;

    window.onscroll = function () {
        if (scrollTimer !== null) {
            clearTimeout(scrollTimer);
        }
        scrollTimer = setTimeout(function () {
            if (originalScrollHandler) {
                originalScrollHandler();
            }
        }, 10);
    };

    // Preload critical resources
    const criticalImages = document.querySelectorAll('img[data-critical]');
    criticalImages.forEach(img => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = img.src;
        link.as = 'image';
        document.head.appendChild(link);
    });
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', function () {
    initializeLazyLoading();
    optimizePerformance();
});

// Export functions for potential external use
window.LegacyTrails = {
    openVideoModal,
    closeVideoModal,
    createConfetti
};

gsap.from(".about-card", {
    y: 100,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "power2.inOut",
    scrollTrigger: {
        trigger: ".about-section",
        start: "top 50%",
        end: "top top"
    }
})

const progressCircle = document.querySelector(".autoplay-progress svg");
const progressContent = document.querySelector(".autoplay-progress span");
var swiper = new Swiper(".mySwiper", {
    spaceBetween: 30,
    centeredSlides: true,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
    }
});
var swiper = new Swiper(".poemSwiper", {
    spaceBetween: 30,
    centeredSlides: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    }
});
var swiper = new Swiper(".quoteSwiper", {
    spaceBetween: 30,
    centeredSlides: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    }
});