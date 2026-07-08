/* ================= DATA ================= */
const banners = [
    {
        id: 1,
        label: "Featured //",
        title: "RC-Cycles <br> Digitale ervaringen Me",
        tags: ["2025", "Web Design"],
        cta: "detailpages/detail-page-rccyles.html",
        bannerImage: "/imgs/portfolio-work-banner-1.png",
        thumbnail: "/imgs/Portfolio-thumbnail - 15.png"
    },
    {
        id: 2,
        label: "Project //",
        title: "GT86 <br> 3D Animation",
        tags: ["2026", "3D Animation"],
        cta: "detailpages/detail-page-car-model.html",
        bannerImage: "/imgs/portfolio-work-banner-4.png",
        thumbnail: "/imgs/Portfolio-thumbnail - 6.png"
    },
    {
        id: 3,
        label: "Case //",
        title: "Typography <br> Identity",
        tags: ["2026", "Branding"],
        cta: "detailpages/detail-page-plastic-soup.html",
        bannerImage: "/imgs/portfolio-work-banner-3.png",
        thumbnail: "/imgs/Portfolio-thumbnail - 9.png"
    },
    {
        id: 4,
        label: "Project //",
        title: "Plastic Soup <br> AI Design",
        tags: ["2025", "AI Design"],
        cta: "detailpages/detail-page-typografie.html",
        bannerImage: "/imgs/portfolio-work-banner-2.png",
        thumbnail: "/imgs/Portfolio-thumbnail - 12.png"
    },
    {
        id: 5,
        label: "Case //",
        title: "Package Arrival <br> UX/UI",
        tags: ["2025", "UI/UX"],
        cta: "detailpages/detail-page-packages.html",
        bannerImage: "/imgs/portfolio-work-banner-6.png",
        thumbnail: "/imgs/Portfolio-thumbnail - 13.png"
    },
    {
        id: 6,
        label: "Project //",
        title: "Survival 101 <br> Visual Guide",
        tags: ["2024", "Visual"],
        cta: "detailpages/detail-page-survival101.html",
        bannerImage: "/imgs/portfolio-work-banner-5.png",
        thumbnail: "/imgs/Portfolio-thumbnail - 3.png"
    }
];

const projects = [
    {
        id: 1,
        title: "GT86 Animation",
        category: "3d",
        year: 2026,
        thumbnail: "/imgs/Portfolio-thumbnail - 6.png",
        description: "Een realistische 3D-animatie van de Toyota GT86 met focus op belichting en compositie.",
        link: "detailpages/detail-page-car-model.html",
        tag: "3D Animation"
    },
    {
        id: 2,
        title: "Typography Identity",
        category: "branding",
        year: 2026,
        thumbnail: "/imgs/Portfolio-thumbnail - 12.png",
        description: "Een typografische identiteit voor een creatief bureau.",
        link: "detailpages/detail-page-typografie.html",
        tag: "Designing"
    },
    {
        id: 3,
        title: "Plastic Soup",
        category: "ai-design",
        year: 2025,
        thumbnail: "/imgs/Portfolio-thumbnail - 9.png",
        description: "AI-generated design over plastic vervuiling in de oceanen.",
        link: "detailpages/detail-page-plastic-soup.html",
        tag: "AI Design"
    },
    {
        id: 4,
        title: "RCCYCLES",
        category: "web",
        year: 2025,
        thumbnail: "/imgs/Portfolio-thumbnail - 15.png",
        description: "Een web UI design voor een duurzaamheidsplatform.",
        link: "detailpages/detail-page-rccyles.html",
        tag: "Web UI Design"
    },
    {
        id: 5,
        title: "PACKAGE ARRIVAL",
        category: "ux",
        year: 2025,
        thumbnail: "/imgs/Portfolio-thumbnail - 13.png",
        description: "UX/UI design voor een pakketbezorgingsapp.",
        link: "detailpages/detail-page-packages.html",
        tag: "UI/UX"
    },
    {
        id: 6,
        title: "SURVIVAL 101 GUIDE",
        category: "visual",
        year: 2024,
        thumbnail: "/imgs/Portfolio-thumbnail - 3.png",
        description: "Een visuele gids voor survivaltechnieken.",
        link: "detailpages/detail-page-survival101.html",
        tag: "Visual"
    }
];

/* ================= STATE ================= */
const state = {
    bannerIndex: 0,
    expanded: false,
    progressStart: null,
    progressRAF: null
};

const BANNER_DURATION = 8000;

/* ================= BANNER SLIDER ================= */
const wbBg = document.getElementById('wbBg');
const wbLabel = document.getElementById('wbLabel');
const wbTitle = document.getElementById('wbTitle');
const wbMeta = document.getElementById('wbMeta');
const wbIndicators = document.getElementById('wbIndicators');
const wbProgressBar = document.getElementById('wbProgressBar');
const workBanner = document.getElementById('workBanner');
const wbExpandRow = document.getElementById('wbExpandRow');
const wbCtaBtn = document.getElementById('wbCtaBtn');
const wbRecRow = document.getElementById('wbRecRow');

function initBannerImages() {
    banners.forEach((b, i) => {
        const img = document.createElement('img');
        img.src = b.bannerImage;
        img.className = 'wb-bg-img' + (i === 0 ? ' active' : '');
        img.dataset.index = i;
        img.alt = '';
        wbBg.appendChild(img);
    });
}

function renderBannerIndicators() {
    wbIndicators.innerHTML = '';
    banners.forEach((b, i) => {
        const dot = document.createElement('button');
        dot.className = 'wb-dot' + (i === state.bannerIndex ? ' active' : '');
        dot.addEventListener('click', () => goToBanner(i));
        wbIndicators.appendChild(dot);
    });
}

function renderBannerContent() {
    const b = banners[state.bannerIndex];
    wbLabel.textContent = b.label;
    wbTitle.innerHTML = b.title;
    wbMeta.innerHTML = '';
    b.tags.forEach(t => {
        const span = document.createElement('span');
        span.textContent = t;
        wbMeta.appendChild(span);
    });

    // --- CTA KNOP: klik-event in plaats van href ---
    wbCtaBtn.onclick = function(e) {
        e.preventDefault();
        console.log('CTA geklikt → ga naar:', b.cta);
        window.location.href = b.cta;
    };
    // Optioneel: de href nog steeds zetten voor als de gebruiker met rechtermuisklik opent
    wbCtaBtn.href = b.cta;

    document.querySelectorAll('.wb-bg-img').forEach(img => {
        img.classList.toggle('active', Number(img.dataset.index) === state.bannerIndex);
    });
    renderBannerIndicators();
    renderExpandRow();
    updateRecommendedSelection();
}

function goToBanner(i) {
    state.bannerIndex = (i + banners.length) % banners.length;
    renderBannerContent();
    restartProgress();
}

function nextBanner() { goToBanner(state.bannerIndex + 1); }
function prevBanner() { goToBanner(state.bannerIndex - 1); }

function restartProgress() {
    if (state.progressRAF) cancelAnimationFrame(state.progressRAF);
    state.progressStart = performance.now();
    wbProgressBar.style.width = '0%';
    const tick = (now) => {
        const elapsed = now - state.progressStart;
        const pct = Math.min(100, (elapsed / BANNER_DURATION) * 100);
        wbProgressBar.style.width = pct + '%';
        if (pct < 100 && !state.expanded) {
            state.progressRAF = requestAnimationFrame(tick);
        } else if (pct >= 100 && !state.expanded) {
            nextBanner();
        }
    };
    state.progressRAF = requestAnimationFrame(tick);
}

function renderExpandRow() {
    wbExpandRow.innerHTML = '';
    banners.forEach((b, i) => {
        const thumb = document.createElement('div');
        thumb.className = 'wb-expand-thumb' + (i === state.bannerIndex ? ' selected' : '');
        const img = document.createElement('img');
        img.src = b.thumbnail;
        img.alt = '';
        const label = document.createElement('div');
        label.className = 'wb-expand-thumb-label';
        label.textContent = b.label + ' ' + b.title.replace('<br>', ' ');
        thumb.appendChild(img);
        thumb.appendChild(label);
        thumb.addEventListener('click', () => {
            window.location.href = b.cta;
        });
        wbExpandRow.appendChild(thumb);
    });
}

function openExpand() {
    state.expanded = true;
    workBanner.classList.add('expanded');
    if (state.progressRAF) cancelAnimationFrame(state.progressRAF);
}

function closeExpand() {
    state.expanded = false;
    workBanner.classList.remove('expanded');
    restartProgress();
}

document.getElementById('wbNext').addEventListener('click', nextBanner);
document.getElementById('wbPrev').addEventListener('click', prevBanner);
document.getElementById('wbExpandBtn').addEventListener('click', () => {
    if (state.expanded) closeExpand();
    else openExpand();
});

/* ================= AANBEVOLEN ================= */
function renderRecommended() {
    wbRecRow.innerHTML = '';
    banners.forEach((b, idx) => {
        const item = document.createElement('div');
        item.className = 'wb-rec-item';
        if (idx === state.bannerIndex) item.classList.add('selected');
        item.dataset.index = idx;
        const img = document.createElement('img');
        img.src = b.thumbnail;
        img.alt = b.title;
        item.appendChild(img);
        item.addEventListener('click', () => {
            window.location.href = b.cta;
        });
        wbRecRow.appendChild(item);
    });
}

function updateRecommendedSelection() {
    const items = wbRecRow.querySelectorAll('.wb-rec-item');
    items.forEach((item, idx) => {
        item.classList.toggle('selected', idx === state.bannerIndex);
    });
}

/* ================= SCROLL EFFECT ================= */
function handleScroll() {
    const rect = workBanner.getBoundingClientRect();
    const offset = Math.max(0, -rect.top);
    const maxOffset = rect.height * 0.6;
    const progress = Math.min(1, offset / maxOffset);

    const scale = 1 + progress * 0.3;
    const blur = progress * 20;
    const imgOpacity = 1 - progress * 1.2;

    if (progress > 0.8) {
        workBanner.style.zIndex = -1;
    } else {
        workBanner.style.zIndex = 1;
    }

    const activeImg = wbBg.querySelector('.wb-bg-img.active');
    if (activeImg) {
        activeImg.style.transform = `scale(${scale})`;
        activeImg.style.filter = `blur(${blur}px) grayscale(30%) contrast(110%) brightness(${0.55 - progress * 0.4})`;
        activeImg.style.opacity = Math.max(0, imgOpacity);
    }
}

window.addEventListener('scroll', handleScroll);

/* ================= TOGGLE GALERIJ ================= */
const galleryToggleBtn = document.getElementById('galleryToggleBtn');
const galleryWrapper = document.getElementById('workGalleryWrapper');

galleryToggleBtn.addEventListener('click', () => {
    galleryWrapper.classList.toggle('open');
    galleryToggleBtn.textContent = galleryWrapper.classList.contains('open') 
        ? 'Verberg projecten ▲' 
        : 'Bekijk alle projecten ▼';
});

/* ================= GALLERY ================= */
function renderGallery() {
    const gallery = document.getElementById('workGallery');
    gallery.innerHTML = '';
    projects.forEach(p => {
        const a = document.createElement('a');
        a.href = p.link;
        a.className = 'work-item';
        a.innerHTML = `
            <div class="work-item-meta">${p.year}</div>
            <div class="work-item-arrow">&#8594;</div>
            <img src="${p.thumbnail}" class="work-thumbnail" alt="${p.title}">
            <div class="work-item-overlay">
                <div class="work-item-tag">${p.tag}</div>
                <h2 class="work-item-title">${p.title}</h2>
            </div>
        `;
        gallery.appendChild(a);
    });
}

/* ================= INIT ================= */
function init() {
    initBannerImages();
    renderBannerContent();
    renderRecommended();
    renderGallery();
    restartProgress();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}