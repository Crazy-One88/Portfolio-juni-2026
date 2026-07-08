/* ============================================================
   MAIN.JS - ALLE INTERACTIE (HOME)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ============================================================
    // 1. HERO BANNER – dynamisch (6 items, twee‑laags fade)
    // ============================================================

    const heroData = [
        {
            chinese: '創意開發',
            role: 'All rounder_',
            desc: 'Ik fuseer brute functionaliteit met compromisloze esthetiek tot gedenkwaardige digitale interacties.',
            gradient: 'radial-gradient(circle at 30% 40%, #8e44ad 0%, #0d0d0d 80%)',
            image: '/imgs/portfolio-header-img-1.png'
        },
        {
            chinese: '圖形設計',
            role: 'Graphic Designer_',
            desc: 'Ik ontwerp visuele systemen die merkidentiteiten laten schitteren met typografische precisie.',
            gradient: 'radial-gradient(circle at 70% 60%, #e74c3c 0%, #0d0d0d 80%)',
            image: '/imgs/portfolio-header-img-2.png'
        },
        {
            chinese: '用戶體驗',
            role: 'UI/UX Designer_',
            desc: 'Ik creëer intuïtieve, pixel‑perfecte interfaces die gebruikers verleiden en begeleiden.',
            gradient: 'radial-gradient(circle at 50% 20%, #e67e22 0%, #0d0d0d 80%)',
            image: '/imgs/portfolio-header-img-3.png'
        },
        {
            chinese: '3D 藝術',
            role: '3D Artist_',
            desc: 'Ik bouw immersieve 3D‑werelden met rijke belichting en levensechte materialen.',
            gradient: 'radial-gradient(circle at 40% 70%, #C9972B 0%, #0d0d0d 80%)',
            image: '/imgs/portfolio-header-img-4.png'
        },
        {
            chinese: '動態設計',
            role: 'Motion Designer_',
            desc: 'Ik geef beelden leven met vloeiende animaties en cinematografische storytelling.',
            gradient: 'radial-gradient(circle at 60% 50%, #2ecc71 0%, #0d0d0d 80%)',
            image: '/imgs/portfolio-header-img-5.png'
        },
        {
            chinese: '品牌策略',
            role: 'Brand Strategist_',
            desc: 'Ik ontwikkel merkverhalen die resoneren en een blijvende indruk achterlaten.',
            gradient: 'radial-gradient(circle at 30% 80%, #3498db 0%, #0d0d0d 80%)',
            image: '/imgs/portfolio-header-img-6.png'
        }
    ];

    // ----- DOM REFS (met twee lagen) -----
    const heroBgCurrent = document.getElementById('heroBgCurrent');
    const heroBgNext = document.getElementById('heroBgNext');
    const heroRole = document.getElementById('heroRole');
    const heroDesc = document.getElementById('heroDescription');
    const heroChinese = document.getElementById('heroChineseTag');
    const heroImage = document.getElementById('heroImage');
    const cloudContainer = document.getElementById('cloudContainer');
    const heroBanner = document.getElementById('heroBanner');

    // ----- STATE -----
    let currentIndex = 0;
    let imageIndex = 0;
    let bgActive = 'current'; // 'current' of 'next'
    const CYCLE_DELAY = 5000;      // 5 sec voor tekst/bg
    const IMAGE_DELAY = 5000;      // 5 sec voor afbeelding
    let textFadeTimeout = null;

    // ----- TEKST EN BG WISSELEN (elke 5 sec, met fade) -----
    function cycleHeroContent() {
        currentIndex = (currentIndex + 1) % heroData.length;
        const data = heroData[currentIndex];

        // Achtergrondgradiënt wisselen met fade (twee lagen)
        if (bgActive === 'current') {
            heroBgNext.style.background = data.gradient;
            heroBgNext.classList.add('active');
            heroBgCurrent.classList.remove('active');
            bgActive = 'next';
        } else {
            heroBgCurrent.style.background = data.gradient;
            heroBgCurrent.classList.add('active');
            heroBgNext.classList.remove('active');
            bgActive = 'current';
        }

        // Chinese tag direct vervangen
        heroChinese.textContent = data.chinese;

        // Role en beschrijving met fade
        heroRole.style.opacity = '0';
        heroDesc.style.opacity = '0';

        if (textFadeTimeout) clearTimeout(textFadeTimeout);
        textFadeTimeout = setTimeout(() => {
            heroRole.textContent = data.role;
            heroDesc.textContent = data.desc;
            heroRole.style.opacity = '1';
            heroDesc.style.opacity = '1';
            textFadeTimeout = null;
        }, 500);
    }

    // ----- AFBEELDING WISSELEN (elke 5 sec) -----
    function cycleHeroImage() {
        imageIndex = (imageIndex + 1) % heroData.length;
        const newSrc = heroData[imageIndex].image;
        heroImage.style.opacity = '0';
        setTimeout(() => {
            heroImage.src = newSrc;
            heroImage.style.opacity = '1';
        }, 300);
    }

    // ----- WOLKEN GENEREREN (bewegend met translateX) -----
    function createClouds() {
        const cloudImages = [];
        for (let i = 1; i <= 5; i++) {
            cloudImages.push(`/imgs/portfolio-cloud-${i}.png`);
        }

        const numClouds = Math.floor(Math.random() * 10) + 10;
        const containerWidth = cloudContainer.offsetWidth || window.innerWidth;

        for (let i = 0; i < numClouds; i++) {
            const cloud = document.createElement('div');
            cloud.className = 'cloud';
            const img = cloudImages[Math.floor(Math.random() * cloudImages.length)];
            cloud.style.backgroundImage = `url(${img})`;
            const size = Math.random() * 300 + 200;
            cloud.style.width = size + 'px';
            cloud.style.height = 'auto';
            cloud.style.aspectRatio = '3/2';
            cloud.style.position = 'absolute';
            cloud.style.top = (Math.random() * 100) + '%';
            const startX = (Math.random() * (containerWidth + 600)) - 300;
            cloud.style.transform = `translateX(${startX}px)`;
            cloud.style.opacity = Math.random() * 0.3 + 0.1;
            cloud.style.filter = `blur(${Math.random() * 4 + 2}px)`;
            cloud.dataset.speed = (Math.random() * 0.3 + 0.05);
            cloud.dataset.direction = Math.random() > 0.4 ? 1 : -1;
            cloud.dataset.x = startX;
            cloud.style.transition = 'opacity 2s ease';
            cloudContainer.appendChild(cloud);
        }
    }

    // ----- WOLKEN ANIMEREN (langzaam, fade aan randen) -----
    let cloudAnimationId = null;
    function animateClouds() {
        const clouds = document.querySelectorAll('.cloud');
        const containerWidth = cloudContainer.offsetWidth || window.innerWidth;

        clouds.forEach(cloud => {
            let x = parseFloat(cloud.dataset.x) || 0;
            const speed = parseFloat(cloud.dataset.speed) || 0.1;
            const dir = parseFloat(cloud.dataset.direction) || 1;
            const cloudWidth = parseFloat(cloud.style.width) || 200;

            x += speed * dir;

            const leftEdge = -cloudWidth * 0.8;
            const rightEdge = containerWidth + cloudWidth * 0.2;

            if (x < leftEdge) {
                x = rightEdge + Math.random() * 100;
                cloud.style.top = (Math.random() * 100) + '%';
                cloud.style.opacity = Math.random() * 0.3 + 0.1;
                cloud.dataset.direction = Math.random() > 0.4 ? 1 : -1;
                cloud.dataset.speed = (Math.random() * 0.3 + 0.05);
            } else if (x > rightEdge) {
                x = leftEdge - Math.random() * 100;
                cloud.style.top = (Math.random() * 100) + '%';
                cloud.style.opacity = Math.random() * 0.3 + 0.1;
                cloud.dataset.direction = Math.random() > 0.4 ? 1 : -1;
                cloud.dataset.speed = (Math.random() * 0.3 + 0.05);
            }

            // Vervagen bij randen
            const center = containerWidth / 2;
            const cloudCenter = x + cloudWidth / 2;
            const distanceFromCenter = Math.abs(cloudCenter - center);
            const maxDist = containerWidth / 2 + cloudWidth;
            const factor = 1 - (distanceFromCenter / maxDist);
            const baseOpacity = parseFloat(cloud.dataset.baseOpacity) || 0.25;
            let newOpacity = Math.max(0.05, baseOpacity * factor);
            cloud.style.opacity = newOpacity;

            cloud.dataset.x = x;
            cloud.style.transform = `translateX(${x}px)`;
        });

        cloudAnimationId = requestAnimationFrame(animateClouds);
    }

    // ----- SCROLL EFFECT (75% donker, blijft zichtbaar) -----
    function handleHeroScroll() {
        const scrollY = window.scrollY;
        const maxScroll = window.innerHeight * 0.8;
        const progress = Math.min(scrollY / maxScroll, 1);

        const opacity = 1 - progress * 0.75;
        const blur = progress * 10;
        const brightness = 1 - progress * 0.5;

        heroBanner.style.opacity = opacity;
        heroBanner.style.filter = `blur(${blur}px) brightness(${brightness})`;
    }

    // ----- INIT HERO -----
    function initHero() {
        if (!heroBgCurrent || !heroBgNext || !heroRole || !heroDesc || !heroChinese || !heroImage || !cloudContainer || !heroBanner) return;

        // Eerste data laden
        const first = heroData[0];
        heroBgCurrent.style.background = first.gradient;
        heroBgCurrent.classList.add('active');
        heroRole.textContent = first.role;
        heroRole.style.opacity = '1';
        heroDesc.textContent = first.desc;
        heroDesc.style.opacity = '1';
        heroChinese.textContent = first.chinese;
        heroImage.src = first.image;

        // Start cycli
        setInterval(cycleHeroContent, CYCLE_DELAY);
        setInterval(cycleHeroImage, IMAGE_DELAY);

        // Wolken
        createClouds();
        animateClouds();

        // Scroll effect
        window.addEventListener('scroll', handleHeroScroll, { passive: true });

        // Scroll-down knop
        document.getElementById('heroScrollDown')?.addEventListener('click', () => {
            const target = document.querySelector('#work');
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    }

    initHero();

    // ============================================================
    // 2. MOBILE NAVIGATION
    // ============================================================
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');

    function toggleMenu() {
        if (hamburgerBtn && navMenu) {
            hamburgerBtn.classList.toggle('open');
            navMenu.classList.toggle('open');
        }
    }

    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', toggleMenu);
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu && navMenu.classList.contains('open')) toggleMenu();
        });
    });

    // ============================================================
    // 3. QUOTES CAROUSEL
    // ============================================================
    const slides = document.querySelectorAll('.quote-slide');
    const dots = document.querySelectorAll('#carousel-dots .dot');
    const prevBtn = document.getElementById('prev-quote');
    const nextBtn = document.getElementById('next-quote');
    let currentSlide = 0;

    function showSlide(index) {
        if (!slides.length) return;
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        slides.forEach(slide => slide.classList.remove('active'));
        slides[currentSlide].classList.add('active');

        dots.forEach(dot => dot.classList.remove('active'));
        if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    }

    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showSlide(index));
    });

    // ============================================================
    // 4. PHONE SIMULATOR
    // ============================================================
    const phoneScreen = document.getElementById('phone-screen');
    const brightTrigger = document.getElementById('bright-trigger');

    if (brightTrigger && phoneScreen) {
        brightTrigger.addEventListener('click', (e) => {
            e.preventDefault();
            phoneScreen.classList.toggle('bright');

            if (phoneScreen.classList.contains('bright')) {
                brightTrigger.innerHTML = `
                    <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="4.22" x2="19.78" y2="5.64"></line></svg>
                    Dim Scherm
                `;
            } else {
                brightTrigger.innerHTML = `
                    <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="4.22" x2="19.78" y2="5.64"></line></svg>
                    Licht Scherm Aan
                `;
            }
        });
    }

    // ============================================================
    // 5. RESET / SCROLL TO TOP
    // ============================================================
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============================================================
    // 6. SERVICES (met titel, thumbnails uncolored)
    // ============================================================
    (function initServices() {
        const BASE_PATH = '/imgs/';
        const categories = [
            {
                id: 1,
                name: 'Branding',
                image: 'Portfolio-Services-img-1.png',
                subs: [
                    { name: 'Logo', image: 'portfolio-skill-cards-1-colored.png' },
                    { name: 'Identity', image: 'portfolio-skill-cards-2-colored.png' },
                    { name: 'Style Guide', image: 'portfolio-skill-cards-3-colored.png' },
                ]
            },
            {
                id: 2,
                name: 'UI/UX',
                image: 'Portfolio-Services-img-2.png',
                subs: [
                    { name: 'Wireframes', image: 'portfolio-skill-cards-4-colored.png' },
                    { name: 'Prototyping', image: 'portfolio-skill-cards-5-colored.png' },
                ]
            },
            {
                id: 3,
                name: '3D & Motion',
                image: 'Portfolio-Services-img-3.png',
                subs: [
                    { name: 'Modeling', image: 'portfolio-skill-cards-6-colored.png' },
                    { name: 'Animation', image: 'portfolio-skill-cards-7-colored.png' },
                    { name: 'Rendering', image: 'portfolio-skill-cards-8-colored.png' },
                ]
            },
            {
                id: 4,
                name: 'Development',
                image: 'Portfolio-Services-img-4.png',
                subs: [
                    { name: 'Frontend', image: 'portfolio-skill-cards-9-colored.png' },
                    { name: 'Backend', image: 'portfolio-skill-cards-10-colored.png' },
                ]
            },
            {
                id: 5,
                name: 'Content',
                image: 'Portfolio-Services-img-5.png',
                subs: [
                    { name: 'Copywriting', image: 'portfolio-skill-cards-11-colored.png' },
                    { name: 'Strategy', image: 'portfolio-skill-cards-12-colored.png' },
                ]
            }
        ];

        const menu = document.getElementById('servicesMenu');
        const img = document.getElementById('serviceImage');
        const dotsContainer = document.getElementById('indicatorDots');
        const servicesDetail = document.getElementById('servicesDetail');
        const thumbContainer = document.getElementById('servicesThumbnails');
        const titleEl = document.getElementById('serviceImageTitle');
        const titleCategory = titleEl.querySelector('.category');
        const titleSub = titleEl.querySelector('.sub');

        if (!menu || !img || !dotsContainer || !servicesDetail || !thumbContainer || !titleEl) return;

        let activeCategoryId = 1;
        let selectedSubIndex = -1;
        let autoScrollInterval = null;
        const AUTO_DELAY = 5000;

        // --- Helpers ---
        function getCategoryById(id) {
            return categories.find(c => c.id === id);
        }

        function setImage(src) {
            img.classList.add('fade-out');
            setTimeout(() => {
                img.src = BASE_PATH + src;
                img.classList.remove('fade-out');
            }, 200);
        }

        // --- Update de titel ---
        function updateTitle(categoryName, subName = null) {
            titleCategory.textContent = categoryName;
            if (subName) {
                titleSub.textContent = ' — ' + subName;
            } else {
                titleSub.textContent = '';
            }
        }

        // --- Render thumbnails ---
        function renderServiceDetail(categoryId) {
            const cat = getCategoryById(categoryId);
            if (!cat) return;

            // Reset sub selectie
            selectedSubIndex = -1;
            updateTitle(cat.name, null);

            thumbContainer.innerHTML = '';
            cat.subs.forEach((sub, index) => {
                const thumb = document.createElement('div');
                thumb.className = 'services-thumbnail';

                const imgEl = document.createElement('img');
                imgEl.src = BASE_PATH + sub.image;
                imgEl.alt = sub.name;
                thumb.appendChild(imgEl);

                thumb.addEventListener('click', () => {
                    // Deselecteer oude
                    document.querySelectorAll('.services-thumbnail').forEach(el => el.classList.remove('selected'));
                    thumb.classList.add('selected');
                    selectedSubIndex = index;
                    // Update main image
                    setImage(sub.image);
                    // Update titel met subnaam
                    updateTitle(cat.name, sub.name);
                });

                thumbContainer.appendChild(thumb);
            });

            servicesDetail.classList.add('active');
        }

        // --- Set active category ---
        function setActiveCategory(categoryId) {
            const cat = getCategoryById(categoryId);
            if (!cat) return;

            activeCategoryId = categoryId;

            setImage(cat.image);

            document.querySelectorAll('.service-category').forEach(el => {
                el.classList.toggle('active', +el.dataset.id === categoryId);
            });

            updateIndicators(categoryId);
            renderServiceDetail(categoryId);
        }

        // --- Auto-scroll ---
        function startAutoScroll() {
            if (autoScrollInterval) clearInterval(autoScrollInterval);
            autoScrollInterval = setInterval(() => {
                const currentIndex = categories.findIndex(c => c.id === activeCategoryId);
                const nextIndex = (currentIndex + 1) % categories.length;
                setActiveCategory(categories[nextIndex].id);
            }, AUTO_DELAY);
        }

        function stopAutoScroll() {
            if (autoScrollInterval) {
                clearInterval(autoScrollInterval);
                autoScrollInterval = null;
            }
        }

        // --- Indicators ---
        function buildIndicators() {
            dotsContainer.innerHTML = '';
            categories.forEach((cat) => {
                const dot = document.createElement('span');
                dot.dataset.id = cat.id;
                dotsContainer.appendChild(dot);
            });
        }

        function updateIndicators(activeId) {
            dotsContainer.querySelectorAll('span').forEach(dot => {
                dot.classList.toggle('active', +dot.dataset.id === activeId);
            });
        }

        // --- Build menu ---
        function buildMenu() {
            menu.innerHTML = '';
            categories.forEach(cat => {
                const li = document.createElement('li');
                li.className = 'service-category';
                li.dataset.id = cat.id;

                const header = document.createElement('div');
                header.className = 'service-header';
                header.innerHTML = `
                    ${cat.name}
                    <span class="arrow">▼</span>
                `;

                li.appendChild(header);
                menu.appendChild(li);

                header.addEventListener('click', (e) => {
                    e.stopPropagation();
                    setActiveCategory(cat.id);
                    stopAutoScroll();
                    startAutoScroll();
                });
            });
        }

        // --- Init ---
        function init() {
            buildMenu();
            buildIndicators();
            setActiveCategory(categories[0].id);
            startAutoScroll();
        }

        init();
    })();

    // ============================================================
    // 7. EXPERTISE ICONS – HOVER & RIPPLE EFFECT (crossfade)
    // ============================================================
    (function initExpertise() {
        const medalItems = document.querySelectorAll('.medal-item');
        let rippleTimeout = null;
        let rippleInterval = null;
        let goldTimeouts = [];
        let isRippling = false;
        let ripplePaused = false;

        // --- Bouw voor elk item een wrapper met twee afbeeldingen ---
        medalItems.forEach(item => {
            const originalImg = item.querySelector('img');
            if (!originalImg) return;

            const outlineSrc = originalImg.dataset.outline || originalImg.src;
            const goldSrc = originalImg.dataset.gold;

            // Maak wrapper
            const wrapper = document.createElement('div');
            wrapper.className = 'medal-icon-wrapper';

            // Outline img
            const outlineImg = document.createElement('img');
            outlineImg.className = 'medal-icon outline';
            outlineImg.src = outlineSrc;
            outlineImg.alt = originalImg.alt;

            // Gold img
            const goldImg = document.createElement('img');
            goldImg.className = 'medal-icon gold';
            goldImg.src = goldSrc || outlineSrc;
            goldImg.alt = originalImg.alt + ' gold';

            wrapper.appendChild(outlineImg);
            wrapper.appendChild(goldImg);

            // Vervang de originele img door de wrapper
            originalImg.replaceWith(wrapper);

            // Sla referenties op
            item._outlineImg = outlineImg;
            item._goldImg = goldImg;
        });

        // --- Helpers ---
        function setGold(item) {
            item.classList.add('gold');
        }

        function setOutline(item) {
            item.classList.remove('gold');
        }

        function resetAll() {
            medalItems.forEach(item => setOutline(item));
            goldTimeouts.forEach(t => clearTimeout(t));
            goldTimeouts = [];
        }

        function stopRipple() {
            if (rippleInterval) {
                clearInterval(rippleInterval);
                rippleInterval = null;
            }
            if (rippleTimeout) {
                clearTimeout(rippleTimeout);
                rippleTimeout = null;
            }
            isRippling = false;
            goldTimeouts.forEach(t => clearTimeout(t));
            goldTimeouts = [];
        }

        function startRipple() {
            if (isRippling || ripplePaused) return;
            stopRipple();
            resetAll();
            isRippling = true;
            let index = 0;
            const total = medalItems.length;

            rippleInterval = setInterval(() => {
                if (index >= total) {
                    clearInterval(rippleInterval);
                    rippleInterval = null;
                    isRippling = false;
                    rippleTimeout = setTimeout(() => {
                        if (!ripplePaused) {
                            startRipple();
                        }
                    }, 4000);
                    return;
                }
                const item = medalItems[index];
                setGold(item);
                const timeoutId = setTimeout(() => {
                    if (!item.matches(':hover') && !ripplePaused) {
                        setOutline(item);
                    }
                }, 200);
                goldTimeouts.push(timeoutId);
                index++;
            }, 100);
        }

        // --- Hover events ---
        medalItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                ripplePaused = true;
                stopRipple();
                resetAll();
                setGold(item);
            });

            item.addEventListener('mouseleave', () => {
                setOutline(item);
                ripplePaused = false;
                clearTimeout(rippleTimeout);
                rippleTimeout = setTimeout(() => {
                    if (!ripplePaused) {
                        startRipple();
                    }
                }, 1000);
            });
        });

        // --- Start na 4s bij laden ---
        setTimeout(() => {
            if (!ripplePaused) {
                startRipple();
            }
        }, 4000);

        // --- Cleanup ---
        window.addEventListener('beforeunload', () => {
            stopRipple();
        });
    })();

});

// ============================================================
// 8. PROCESS – HOVER & AUTOPLAY (actief item)
// ============================================================
(function initProcess() {
    const steps = document.querySelectorAll('.process-step');
    if (!steps.length) return;

    let activeIndex = 0;
    let autoplayTimer = null;
    let idleTimer = null;
    let isHovering = false;

    // --- Zet actieve stap ---
    function setActive(index) {
        steps.forEach((step, i) => {
            step.classList.toggle('active', i === index);
        });
        activeIndex = index;
    }

    // --- Reset de idle timer (bij interactie) ---
    function resetIdleTimer() {
        clearTimeout(idleTimer);
        // Na 2 seconden geen interactie start autoplay
        idleTimer = setTimeout(() => {
            startAutoplay();
        }, 2000);
    }

    // --- Start autoplay ---
    function startAutoplay() {
        stopAutoplay();
        if (isHovering) return; // niet starten als er gehoverd wordt
        autoplayTimer = setInterval(() => {
            const next = (activeIndex + 1) % steps.length;
            setActive(next);
        }, 3000);
    }

    function stopAutoplay() {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
    }

    // --- Hover events ---
    steps.forEach((step, index) => {
        step.addEventListener('mouseenter', () => {
            isHovering = true;
            stopAutoplay();
            clearTimeout(idleTimer);
            setActive(index);
        });

        step.addEventListener('mouseleave', () => {
            isHovering = false;
            // Start idle timer (na 2s start autoplay)
            resetIdleTimer();
        });
    });

    // --- Init: eerste actief, start idle timer ---
    setActive(0);
    resetIdleTimer();

    // --- Cleanup ---
    window.addEventListener('beforeunload', () => {
        stopAutoplay();
        clearTimeout(idleTimer);
    });
})();