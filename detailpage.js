/* ============================================================
   NAV — mobiel menu
   ============================================================ */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
});

/* ============================================================
   BANNER — juiste afbeelding per project (dynamisch)
   ============================================================ */

// --- Mapping van pagina → banner-afbeelding ---
const pageBannerMap = {
    'detail-page-rccyles.html':      '/imgs/portfolio-work-banner-1.png',
    'detail-page-car-model.html':    '/imgs/portfolio-work-banner-4.png',
    'detail-page-typografie.html':   '/imgs/portfolio-work-banner-2.png',
    'detail-page-plastic-soup.html': '/imgs/portfolio-work-banner-3.png',
    'detail-page-packages.html':     '/imgs/portfolio-work-banner-6.png',
    'detail-page-survival101.html':  '/imgs/portfolio-work-banner-5.png'
};

const currentPage = window.location.pathname.split('/').pop();
const bannerImage = pageBannerMap[currentPage] || '/imgs/portfolio-work-banner-1.png';
const bannerImages = [bannerImage, bannerImage];

let bannerIndex = 0;
const bannerImg = document.getElementById('bannerImage');
const dots = document.querySelectorAll('.dot');

function switchBanner(index) {
    bannerImg.classList.add('hidden');
    setTimeout(() => {
        bannerImg.src = bannerImages[index];
        bannerImg.classList.remove('hidden');
        dots.forEach((d, i) => d.classList.toggle('active', i === index));
    }, 300);
}

setInterval(() => {
    bannerIndex = (bannerIndex + 1) % bannerImages.length;
    switchBanner(bannerIndex);
}, 8000);

dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
        bannerIndex = i;
        switchBanner(bannerIndex);
    });
});
switchBanner(0);

/* ============================================================
   SCROLL DOWN
   ============================================================ */
document.getElementById('scrollDownBtn').addEventListener('click', () => {
    const target = document.querySelector('.main-content');
    if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    }
});

/* ============================================================
   SCROLL EFFECT op banner
   ============================================================ */
const banner = document.getElementById('workBanner');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const maxScroll = window.innerHeight * 0.8 * 1.2;
    const progress = Math.min(scrollY / maxScroll, 1);
    const blur = Math.min(progress * 8, 8);
    const brightness = Math.max(1 - progress * 0.6, 0.4);
    const scale = 1 + progress * 0.08;
    banner.style.filter = `blur(${blur}px) brightness(${brightness})`;
    banner.style.transform = `scale(${scale})`;
}, { passive: true });

/* ============================================================
   CHAPTERS — dynamisch, scroll-to-top
   ============================================================ */
const chaptersTrack = document.getElementById('chaptersTrack');
const panels = chaptersTrack.querySelectorAll('.chapter-panel');
const totalPanels = panels.length;

const tabsInner = document.getElementById('tabsInner');
const progressBar = document.getElementById('progressBar');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const nextChapterBtn = document.getElementById('nextChapterBtn');

let activeIndex = 0;
const AUTOPLAY_DURATION = 20000;
let autoplayStart = null;
let autoplayRAF = null;

panels.forEach((panel, i) => {
    const heading = panel.querySelector('.chapter-heading');
    const label = heading ? heading.textContent.replace(/^\d+\s*—\s*/, '') : `Chapter ${i + 1}`;
    const tabBtn = document.createElement('button');
    tabBtn.className = 'ch-tab-btn' + (i === 0 ? ' active' : '');
    tabBtn.textContent = label;
    tabBtn.dataset.index = i;
    tabBtn.addEventListener('click', () => goToChapter(i, true));
    tabsInner.appendChild(tabBtn);
});

document.getElementById('tabScrollLeft').addEventListener('click', () => tabsInner.scrollBy({ left: -180, behavior: 'smooth' }));
document.getElementById('tabScrollRight').addEventListener('click', () => tabsInner.scrollBy({ left: 180, behavior: 'smooth' }));

function goToChapter(index, userTriggered = false) {
    activeIndex = (index + totalPanels) % totalPanels;
    chaptersTrack.style.transform = `translateX(-${activeIndex * 100}%)`;

    document.querySelectorAll('.ch-tab-btn').forEach((btn, i) => {
        btn.classList.toggle('active', i === activeIndex);
    });

    const isLast = activeIndex === totalPanels - 1;
    nextChapterBtn.style.display = isLast ? 'none' : 'inline-flex';
    if (isLast) {
        nextChapterBtn.textContent = 'Laatste hoofdstuk';
    } else {
        const nextLabel = panels[activeIndex + 1].querySelector('.chapter-heading').textContent.replace(/^\d+\s*—\s*/, '');
        nextChapterBtn.textContent = `Volgende: ${nextLabel} →`;
    }

    if (userTriggered) {
        const target = document.getElementById('chapters');
        const offset = 100;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    }

    restartAutoplayTimer();
}

function restartAutoplayTimer() {
    cancelAnimationFrame(autoplayRAF);
    autoplayStart = performance.now();
    progressBar.style.width = '0%';
    tickAutoplay();
}

function tickAutoplay() {
    autoplayRAF = requestAnimationFrame(tickAutoplay);
    const elapsed = performance.now() - autoplayStart;
    const pct = Math.min(elapsed / AUTOPLAY_DURATION, 1);
    progressBar.style.width = (pct * 100) + '%';
    if (pct >= 1) {
        if (activeIndex < totalPanels - 1) {
            goToChapter(activeIndex + 1, false);
        } else {
            restartAutoplayTimer();
        }
    }
}

prevBtn.addEventListener('click', () => goToChapter(activeIndex - 1, true));
nextBtn.addEventListener('click', () => goToChapter(activeIndex + 1, true));
nextChapterBtn.addEventListener('click', () => goToChapter(activeIndex + 1, true));

goToChapter(0, false);

/* ============================================================
   SHOWCASE SLIDER
   ============================================================ */
const showcaseSlides = document.getElementById('showcaseSlides');
const showcaseDots = document.querySelectorAll('.showcase-dot');
const showcasePrev = document.getElementById('showcasePrev');
const showcaseNext = document.getElementById('showcaseNext');
let showcaseIndex = 0;
const showcaseTotal = showcaseDots.length;

function goToShowcase(index) {
    showcaseIndex = (index + showcaseTotal) % showcaseTotal;
    showcaseSlides.style.transform = `translateX(-${showcaseIndex * 100}%)`;
    showcaseDots.forEach((d, i) => d.classList.toggle('active', i === showcaseIndex));
}

showcasePrev.addEventListener('click', () => goToShowcase(showcaseIndex - 1));
showcaseNext.addEventListener('click', () => goToShowcase(showcaseIndex + 1));
showcaseDots.forEach((dot, i) => {
    dot.addEventListener('click', () => goToShowcase(i));
});
goToShowcase(0);

/* ============================================================
   AANBEVOLEN PROJECTEN — highlights‑stijl (geen pijltjes)
   ============================================================ */

// --- Data: 6 projecten met thumbnail en link ---
const recommendedProjects = [
    {
        title: "RC-CYCLES",
        tag: "Web UI Design",
        year: "2025",
        thumbnail: "/imgs/Portfolio-thumbnail - 15.png",
        link: "detail-page-rccyles.html"
    },
    {
        title: "CAR ANIMATION",
        tag: "3D Animation",
        year: "2026",
        thumbnail: "/imgs/Portfolio-thumbnail - 6.png",
        link: "detail-page-car-model.html"
    },
    {
        title: "TYPOGRAPHY FONTS",
        tag: "Typography",
        year: "2026",
        thumbnail: "/imgs/Portfolio-thumbnail - 12.png",
        link: "detail-page-typografie.html"
    },
    {
        title: "PLASTIC SOUP",
        tag: "AI Design",
        year: "2025",
        thumbnail: "/imgs/Portfolio-thumbnail - 9.png",
        link: "detail-page-plastic-soup.html"
    },
    {
        title: "PACKAGE ARRIVAL",
        tag: "UI/UX",
        year: "2025",
        thumbnail: "/imgs/Portfolio-thumbnail - 13.png",
        link: "detail-page-packages.html"
    },
    {
        title: "SURVIVAL 101",
        tag: "Visual",
        year: "2024",
        thumbnail: "/imgs/Portfolio-thumbnail - 3.png",
        link: "detail-page-survival101.html"
    }
];

const recTrack = document.getElementById('recTrack');

function renderRecommended() {
    recTrack.innerHTML = '';
    recommendedProjects.forEach(proj => {
        const card = document.createElement('a');
        card.className = 'rec-card';
        card.href = proj.link;

        const img = document.createElement('img');
        img.src = proj.thumbnail;
        img.alt = proj.title;
        card.appendChild(img);

        const yearSpan = document.createElement('span');
        yearSpan.className = 'rec-year';
        yearSpan.textContent = proj.year;
        card.appendChild(yearSpan);

        const overlay = document.createElement('div');
        overlay.className = 'rec-overlay';
        const tagP = document.createElement('p');
        tagP.textContent = proj.tag;
        const titleH3 = document.createElement('h3');
        titleH3.textContent = proj.title;
        overlay.appendChild(tagP);
        overlay.appendChild(titleH3);
        card.appendChild(overlay);

        recTrack.appendChild(card);
    });
}

renderRecommended();

// (Optioneel) pijltjes voor horizontaal scrollen – blijven werken
document.getElementById('recPrev')?.addEventListener('click', () => {
    recTrack.scrollBy({ left: -300, behavior: 'smooth' });
});
document.getElementById('recNext')?.addEventListener('click', () => {
    recTrack.scrollBy({ left: 300, behavior: 'smooth' });
});

/* ============================================================
   LIGHTBOX
   ============================================================ */
const lightbox = document.getElementById("lightbox");
const lbImage = document.getElementById("lbImage");
const lbCaption = document.getElementById("lbCaption");
const lbDots = document.getElementById("lbDots");
const lbThumbs = document.getElementById("lbThumbs");
const lbClose = document.getElementById("lbClose");
const lbPrev = document.getElementById("lbPrev");
const lbNext = document.getElementById("lbNext");

let lbImages = [];
let lbIndex = 0;

function collectChapterImages(panel) {
    return Array.from(panel.querySelectorAll(".block-img img, .b-showcase img")).map(img => ({
        src: img.src,
        caption: img.closest(".b-showcase") ? img.closest(".b-showcase").querySelector(".b-showcase-caption").textContent : ""
    }));
}

function openLightbox(panel, clickedImg) {
    lbImages = collectChapterImages(panel);
    lbIndex = lbImages.findIndex(i => i.src === clickedImg.src);
    if (lbIndex < 0) lbIndex = 0;
    renderLightbox();
    lightbox.classList.add("open");
}

function renderLightbox() {
    const current = lbImages[lbIndex];
    lbImage.src = current.src;
    lbCaption.textContent = current.caption || "";
    lbDots.innerHTML = lbImages.map((_, i) =>
        `<span class="lb-dot ${i === lbIndex ? "active" : ""}" data-i="${i}"></span>`
    ).join("");
    lbThumbs.innerHTML = lbImages.map((im, i) =>
        `<img src="${im.src}" class="${i === lbIndex ? "active" : ""}" data-i="${i}">`
    ).join("");
    lbDots.querySelectorAll(".lb-dot").forEach(d => d.addEventListener("click", () => {
        lbIndex = parseInt(d.dataset.i);
        renderLightbox();
    }));
    lbThumbs.querySelectorAll("img").forEach(t => t.addEventListener("click", () => {
        lbIndex = parseInt(t.dataset.i);
        renderLightbox();
    }));
}

document.querySelectorAll(".block-img img, .b-showcase img").forEach(img => {
    img.addEventListener("click", () => {
        const panel = img.closest(".chapter-panel");
        openLightbox(panel, img);
    });
});

lbClose.addEventListener("click", () => lightbox.classList.remove("open"));
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("open");
});
lbPrev.addEventListener("click", () => {
    lbIndex = (lbIndex - 1 + lbImages.length) % lbImages.length;
    renderLightbox();
});
lbNext.addEventListener("click", () => {
    lbIndex = (lbIndex + 1) % lbImages.length;
    renderLightbox();
});
document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") lightbox.classList.remove("open");
    if (e.key === "ArrowLeft") lbPrev.click();
    if (e.key === "ArrowRight") lbNext.click();
});