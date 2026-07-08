/* ==========================================================================
   SCRIPT.JS - VOLLEDIG GEOPTIMALISEERD & PAGINA-ONAFHANKELIJK
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
/* --- 1. MOBILE NAVIGATION --- */
const hamburgerBtn = document.getElementById('hamburger-btn');
const navMenu = document.getElementById('nav-menu'); // Dit is je <ul> met class .nav-links
const navLinks = document.querySelectorAll('.nav-link');
if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('open');
            navMenu.classList.toggle('open');
        });
// Sluit menu bij klikken op een link
navLinks.forEach(link => {
link.addEventListener('click', () => {
hamburgerBtn.classList.remove('open');
navMenu.classList.remove('open');
            });
        });
    }

/* --- 2. SERVICES ACCORDEON + IMG SWITCH --- */
const serviceCategories = document.querySelectorAll('.service-category');
const servicesVisualImg = document.getElementById('services-visual-img');

if (serviceCategories.length > 0) {
    serviceCategories.forEach(category => {
        const header = category.querySelector('.service-header');
        if (header) {
            header.addEventListener('click', () => {
                const isAlreadyActive = category.classList.contains('active');

                // Sluit alles
                serviceCategories.forEach(item => item.classList.remove('active'));

                // Toggle huidige
                if (!isAlreadyActive) category.classList.add('active');

                // Wissel de afbeelding op basis van data-img attribuut
                const newImg = category.getAttribute('data-img');
                if (newImg && servicesVisualImg) {
                    servicesVisualImg.style.opacity = '0';
                    setTimeout(() => {
                        servicesVisualImg.src = newImg;
                        servicesVisualImg.style.opacity = '1';
                    }, 200);
                }
            });
        }
    });
}

/* --- 3. QUOTES CAROUSEL --- */
const slides = document.querySelectorAll('.quote-slide');
const dots = document.querySelectorAll('#carousel-dots .dot');
const prevBtn = document.getElementById('prev-quote');
const nextBtn = document.getElementById('next-quote');
let currentSlide = 0;
if (slides.length > 0) {
function showSlide(index) {
if (index >= slides.length) currentSlide = 0;
else if (index < 0) currentSlide = slides.length - 1;
else currentSlide = index;
slides.forEach(slide => slide.classList.remove('active'));
slides[currentSlide].classList.add('active');
dots.forEach((dot, idx) => {
dot.classList.toggle('active', idx === currentSlide);
            });
        }
if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
dots.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index)));
    }
/* --- 4. PHONE SIMULATOR --- */
const phoneScreen = document.getElementById('phone-screen');
const brightTrigger = document.getElementById('bright-trigger');
const phoneButtons = document.querySelectorAll('.phone-btn');
if (phoneButtons.length > 0) {
phoneButtons.forEach(btn => {
btn.addEventListener('click', (e) => {
if (btn.getAttribute('href') === '#') e.preventDefault();
if (phoneScreen) phoneScreen.classList.add('bright');
            });
        });
    }
if (brightTrigger && phoneScreen) {
brightTrigger.addEventListener('click', (e) => {
e.preventDefault();
phoneScreen.classList.toggle('bright');
        });
    }
/* --- 5. SCROLL TO TOP --- */
const scrollToTopBtn = document.getElementById('scroll-to-top');
if (scrollToTopBtn) {
scrollToTopBtn.addEventListener('click', () => {
window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});

// ===== NAVIGATIE – ACTIVE STATE =====
(function setActiveNavLink() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref) {
            const linkFile = linkHref.split('/').pop();
            if (linkFile === currentPath) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        }
    });
})();