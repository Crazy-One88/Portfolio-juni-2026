document.addEventListener('DOMContentLoaded', () => {

  // ===== SCROLL EFFECT =====
  const banner = document.getElementById('contactBanner');
  const bannerImage = document.getElementById('bannerImage');
  const maxScroll = window.innerHeight * 0.9; // 90vh

  function handleScroll() {
    const scrollY = window.scrollY;
    const progress = Math.min(scrollY / maxScroll, 1);

    const opacity = 1 - progress * 0.75;
    const blur = progress * 10;
    const brightness = 1 - progress * 0.5;

    banner.style.opacity = opacity;
    banner.style.filter = `blur(${blur}px) brightness(${brightness})`;

    if (bannerImage) {
      const scale = 1 - progress * 0.15;
      bannerImage.style.transform = `scale(${scale})`;
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ===== SCROLL‑DOWN KNOP =====
  const scrollDownBtn = document.getElementById('contactScrollDown');
  if (scrollDownBtn) {
    scrollDownBtn.addEventListener('click', () => {
      const target = document.querySelector('.main-content');
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  }

  // ===== WOLKEN =====
  function initClouds() {
    const cloudContainer = document.getElementById('cloudContainer');
    if (!cloudContainer) return;

    const cloudImages = [];
    for (let i = 1; i <= 5; i++) {
      cloudImages.push(`/imgs/portfolio-cloud-${i}.png`);
    }

    const numClouds = Math.floor(Math.random() * 12) + 8; // 8-20 wolken
    const containerWidth = cloudContainer.offsetWidth || window.innerWidth;

    for (let i = 0; i < numClouds; i++) {
      const cloud = document.createElement('div');
      cloud.className = 'cloud';
      const img = cloudImages[Math.floor(Math.random() * cloudImages.length)];
      cloud.style.backgroundImage = `url(${img})`;
      const size = Math.random() * 300 + 120; // 120-420px
      cloud.style.width = size + 'px';
      cloud.style.height = 'auto';
      cloud.style.aspectRatio = '3/2';
      cloud.style.position = 'absolute';
      cloud.style.top = (Math.random() * 100) + '%';
      const startX = (Math.random() * (containerWidth + 600)) - 300;
      cloud.style.transform = `translateX(${startX}px)`;
      cloud.style.opacity = Math.random() * 0.25 + 0.05; // 0.05 - 0.30
      cloud.style.filter = `blur(${Math.random() * 4 + 1}px)`;
      cloud.dataset.speed = (Math.random() * 0.25 + 0.03); // 0.03 - 0.28
      cloud.dataset.direction = Math.random() > 0.4 ? 1 : -1;
      cloud.dataset.x = startX;
      cloud.style.transition = 'opacity 2s ease';
      cloudContainer.appendChild(cloud);
    }

    // Animate clouds
    function animateClouds() {
      const clouds = cloudContainer.querySelectorAll('.cloud');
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
          cloud.style.opacity = Math.random() * 0.25 + 0.05;
          cloud.dataset.direction = Math.random() > 0.4 ? 1 : -1;
          cloud.dataset.speed = (Math.random() * 0.25 + 0.03);
        } else if (x > rightEdge) {
          x = leftEdge - Math.random() * 100;
          cloud.style.top = (Math.random() * 100) + '%';
          cloud.style.opacity = Math.random() * 0.25 + 0.05;
          cloud.dataset.direction = Math.random() > 0.4 ? 1 : -1;
          cloud.dataset.speed = (Math.random() * 0.25 + 0.03);
        }

        // Vervagen bij randen
        const center = containerWidth / 2;
        const cloudCenter = x + cloudWidth / 2;
        const distanceFromCenter = Math.abs(cloudCenter - center);
        const maxDist = containerWidth / 2 + cloudWidth;
        const factor = 1 - (distanceFromCenter / maxDist);
        const baseOpacity = parseFloat(cloud.dataset.baseOpacity) || 0.15;
        let newOpacity = Math.max(0.02, baseOpacity * factor);
        cloud.style.opacity = newOpacity;

        cloud.dataset.x = x;
        cloud.style.transform = `translateX(${x}px)`;
      });

      requestAnimationFrame(animateClouds);
    }

    animateClouds();
  }

  initClouds();

  // ===== COPY FUNCTIONALITEIT =====
  const copyBtns = document.querySelectorAll('.social-btn[data-copy]');
  const feedback = document.getElementById('copy-feedback');

  if (!feedback) return;

  copyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();

      const textToCopy = btn.dataset.copy;
      const label = btn.dataset.label || '';

      if (navigator.clipboard) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showFeedback(`📋 ${label} gekopieerd!`);
        }).catch(() => {
          fallbackCopy(textToCopy, label);
        });
      } else {
        fallbackCopy(textToCopy, label);
      }
    });
  });

  function fallbackCopy(text, label) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    showFeedback(`📋 ${label} gekopieerd (fallback)!`);
  }

  function showFeedback(msg) {
    feedback.textContent = msg;
    feedback.classList.add('show');
    clearTimeout(window.copyTimeout);
    window.copyTimeout = setTimeout(() => {
      feedback.classList.remove('show');
    }, 2500);
  }
});