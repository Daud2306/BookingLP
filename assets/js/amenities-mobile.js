// amenities-carousel.js
document.addEventListener('DOMContentLoaded', function () {
    const amenitiesData = {
        'spa-wellness': {
            title: 'Spa & Wellness',
            images: ['/assets/img/amenities/spa/1.jpg', '/assets/img/amenities/spa/2.jpg', '/assets/img/amenities/spa/3.jpg']
        },
        'restaurant': {
            title: 'Restaurant',
            images: ['/assets/img/amenities/restaurant/1.jpg', '/assets/img/amenities/restaurant/2.jpg']
        },
        'swimming-pool': {
            title: 'Swimming Pool',
            images: ['/assets/img/amenities/pool/1.jpg', '/assets/img/amenities/pool/2.jpg']
        },
        'gym-fitness': {
            title: 'Gym & Fitness',
            images: ['/assets/img/amenities/gym/1.jpg', '/assets/img/amenities/gym/2.jpg']
        }
    };

    const dropdown = document.getElementById('amenities-dropdown');
    const mainImage = document.getElementById('amenity-main-image');
    const container = document.getElementById('amenity-single-image');
    const prevBtn = document.querySelector('.control-prev-amenity');
    const nextBtn = document.querySelector('.control-next-amenity');

    let currentAmenity = dropdown ? dropdown.value || 'spa-wellness' : 'spa-wellness';
    let idx = 0;
    let interval = null;
    const delay = 4000;

    // preload helper
    function preloadImages(list) {
        list.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }

    // Initialize: preload all (or at least first set)
    Object.values(amenitiesData).forEach(a => preloadImages(a.images));

    // Safe update with fade
    function setImage(newSrc, newAlt) {
        if (!mainImage) return;
        // start fade-out
        mainImage.classList.remove('fade-in');
        mainImage.classList.add('fade-out');

        // small delay to swap src
        setTimeout(() => {
            mainImage.src = newSrc;
            mainImage.alt = newAlt || '';
            // force reflow then fade in
            void mainImage.offsetWidth;
            mainImage.classList.remove('fade-out');
            mainImage.classList.add('fade-in');
            // update aria live region for screen readers
            if (container) container.setAttribute('aria-label', newAlt || '');
        }, 260);
    }

    function showCurrent() {
        const amen = amenitiesData[currentAmenity];
        if (!amen) return;
        const src = amen.images[idx % amen.images.length];
        setImage(src, amen.title);
    }

    function startAuto() {
        stopAuto();
        interval = setInterval(() => {
            const amen = amenitiesData[currentAmenity];
            if (!amen) return;
            idx = (idx + 1) % amen.images.length;
            showCurrent();
        }, delay);
    }
    function stopAuto() { if (interval) { clearInterval(interval); interval = null; } }
    function resetAuto() { stopAuto(); startAuto(); }

    // Event handlers
    if (dropdown) {
        dropdown.addEventListener('change', (e) => {
            currentAmenity = e.target.value;
            idx = 0;
            showCurrent();
            resetAuto();
            syncActiveButton(currentAmenity);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            const amen = amenitiesData[currentAmenity];
            if (!amen) return;
            idx = (idx - 1 + amen.images.length) % amen.images.length;
            showCurrent(); resetAuto();
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const amen = amenitiesData[currentAmenity];
            if (!amen) return;
            idx = (idx + 1) % amen.images.length;
            showCurrent(); resetAuto();
        });
    }

    // sync desktop buttons (if present)
    document.querySelectorAll('.amenity-button').forEach(btn => {
        btn.addEventListener('click', function () {
            const a = this.getAttribute('data-amenity');
            if (!a) return;
            currentAmenity = a; idx = 0;
            if (dropdown) dropdown.value = a;
            showCurrent(); resetAuto();
            syncActiveButton(a);
        });
    });

    function syncActiveButton(amen) {
        document.querySelectorAll('.amenity-button').forEach(b => {
            b.classList.toggle('active-amenity', b.getAttribute('data-amenity') === amen);
        });
    }

    // touch swipe for mobile
    let startX = 0;
    if (container) {
        container.addEventListener('touchstart', e => startX = e.changedTouches[0].screenX, { passive: true });
        container.addEventListener('touchend', e => {
            const endX = e.changedTouches[0].screenX;
            const diff = endX - startX;
            const threshold = 50;
            const amen = amenitiesData[currentAmenity];
            if (!amen) return;
            if (diff < -threshold) { idx = (idx + 1) % amen.images.length; showCurrent(); resetAuto(); }
            else if (diff > threshold) { idx = (idx - 1 + amen.images.length) % amen.images.length; showCurrent(); resetAuto(); }
        }, { passive: true });
        // pause on hover (desktop/tablet)
        container.addEventListener('mouseenter', stopAuto);
        container.addEventListener('mouseleave', startAuto);
    }

    // keyboard left/right for accessibility
    document.addEventListener('keydown', (e) => {
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
        const amen = amenitiesData[currentAmenity];
        if (!amen) return;
        if (e.key === 'ArrowLeft') { idx = (idx - 1 + amen.images.length) % amen.images.length; showCurrent(); resetAuto(); }
        if (e.key === 'ArrowRight') { idx = (idx + 1) % amen.images.length; showCurrent(); resetAuto(); }
    });

    // Start initial state
    if (dropdown) currentAmenity = dropdown.value || currentAmenity;
    showCurrent();
    startAuto();

    // responsive toggle: if switching to desktop, we can stop auto; if back to mobile, restart
    let lastMobile = window.innerWidth <= 820;
    window.addEventListener('resize', () => {
        const nowMobile = window.innerWidth <= 820;
        if (nowMobile !== lastMobile) {
            if (nowMobile) startAuto(); else stopAuto();
            lastMobile = nowMobile;
        }
    });

    // Expose for debugging (optional)
    window._amenitiesCarousel = { startAuto, stopAuto, showCurrent };
});
