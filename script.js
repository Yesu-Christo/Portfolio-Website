/**
 * ==========================================================================
 * PORTFOLIO INTERACTIVITY & SCRIPTING
 * Tor-Wor Nana Sieh K. Eugene — Computer Scientist | Photographer | Instrumentalist
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    initYear();
    initMobileNav();
    initTabFilter();
    initPhotoLightbox();
    initContactForm();
    initScrollAnimations();
});

/**
 * Automatically update footer copyright year
 */
function initYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

/**
 * Mobile Navigation Menu Toggle
 */
function initMobileNav() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('active')) {
                    icon.className = 'fa-solid fa-xmark';
                } else {
                    icon.className = 'fa-solid fa-bars';
                }
            }
        });

        // Close nav when clicking a link on mobile
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) icon.className = 'fa-solid fa-bars';
            });
        });
    }
}

/**
 * Multi-Discipline Tab Filtering (All / CS / Photo / Music)
 */
function initTabFilter() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const showcaseItems = document.querySelectorAll('.showcase-item');

    if (!tabButtons.length || !showcaseItems.length) return;

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update Active Tab Styling
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            showcaseItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');

                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.style.display = 'flex';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(15px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

/**
 * Lightbox Modal Preview for Photography Items
 */
function initPhotoLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const photoItems = document.querySelectorAll('.photo-item');

    if (!lightbox || !lightboxImg) return;

    photoItems.forEach(item => {
        item.addEventListener('click', () => {
            const fullImg = item.getAttribute('data-fullimg');
            const caption = item.getAttribute('data-caption') || 'Photo by Eugene Nana Sieh';

            if (fullImg) {
                lightboxImg.src = fullImg;
                if (lightboxCaption) lightboxCaption.textContent = caption;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            lightboxImg.src = '';
        }, 300);
    };

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    // Close when clicking backdrop
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}

/**
 * Contact Form Validation & Real-time Feedback
 */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const clearBtn = document.getElementById('clearBtn');
    const formMsg = document.getElementById('formMsg');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');

        const nameVal = nameInput ? nameInput.value.trim() : '';
        const emailVal = emailInput ? emailInput.value.trim() : '';
        const messageVal = messageInput ? messageInput.value.trim() : '';

        // Basic validation
        if (!nameVal || !emailVal || !messageVal) {
            showFormMessage('Please fill in all required fields.', 'error');
            return;
        }

        if (!isValidEmail(emailVal)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return;
        }

        // Success Simulation
        showFormMessage('Thank you! Your message has been sent successfully. Eugene will get back to you soon.', 'success');
        form.reset();

        setTimeout(() => {
            if (formMsg) formMsg.style.display = 'none';
        }, 6000);
    });

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            form.reset();
            if (formMsg) formMsg.style.display = 'none';
        });
    }

    function showFormMessage(msg, type) {
        if (!formMsg) return;
        formMsg.textContent = msg;
        formMsg.className = `form-message ${type}`;
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
}

/**
 * Smooth entrance animation using Intersection Observer
 */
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

    const animatedElements = document.querySelectorAll('.card, .skill-category-card, .music-banner, .contact-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        observer.observe(el);
    });
}