// ==========================================================================
// ABOUT.JS - Scroll reveal voor de journey-tijdlijn
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.journey-item');
    if (!items.length || !('IntersectionObserver' in window)) return;

    items.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    items.forEach(item => observer.observe(item));
});