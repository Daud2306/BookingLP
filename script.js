// file: script.js

document.addEventListener('DOMContentLoaded', function () {
    console.log('Initializing all carousels...');

    /* ===========================
       HERO SLIDER
       =========================== */
    (function initHeroSlider() {
        const heroImages = [
            'assets/img/hero/1.jpg',
            'assets/img/hero/2.jpg',
            'assets/img/hero/3.jpg',
            'assets/img/hero/4.jpg'
        ];

        const heroElement = document.getElementById('hero-slider');
        if (!heroElement) return;

        heroElement.style.background = 'none';

        const bgContainer = document.createElement('div');
        bgContainer.className = 'hero-bg-container';

        heroImages.forEach((image, index) => {
            const bgImage = document.createElement('div');
            bgImage.className = 'hero-bg-image';
            bgImage.style.backgroundImage = `url('${image}')`;
            if (index === 0) bgImage.classList.add('active');
            bgContainer.appendChild(bgImage);
        });

        heroElement.insertBefore(bgContainer, heroElement.firstChild);

        const bgImages = Array.from(bgContainer.querySelectorAll('.hero-bg-image'));
        let currentIndex = 0;
        let isAutoSlide = true;
        let autoSlideInterval;

        function showSlide(index) {
            if (!bgImages.length) return;
            if (index < 0) index = bgImages.length - 1;
            if (index >= bgImages.length) index = 0;

            bgImages.forEach(img => img.classList.remove('active'));
            bgImages[index].classList.add('active');

            currentIndex = index;
            updateIndicators();
        }

        function nextSlide() {
            showSlide(currentIndex + 1);
        }

        function prevSlide() {
            showSlide(currentIndex - 1);
        }

        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');

        if (prevBtn) prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });

        if (nextBtn) nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });

        function startAutoSlide() {
            autoSlideInterval = setInterval(nextSlide, 5000);
        }

        function stopAutoSlide() {
            clearInterval(autoSlideInterval);
        }

        function resetAutoSlide() {
            stopAutoSlide();
            startAutoSlide();
        }

        startAutoSlide();

        document.addEventListener('keydown', (event) => {
            const t = document.activeElement.tagName;
            if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT' || document.activeElement.isContentEditable) return;

            if (event.key === 'ArrowLeft') {
                prevSlide();
                resetAutoSlide();
            }
            if (event.key === 'ArrowRight') {
                nextSlide();
                resetAutoSlide();
            }
        });

        function createIndicators() {
            const container = document.querySelector('.carousel-indicators');
            if (!container) return;

            container.innerHTML = '';
            bgImages.forEach((_, i) => {
                const btn = document.createElement('button');
                btn.className = 'carousel-indicator';
                if (i === currentIndex) btn.classList.add('active');
                btn.addEventListener('click', () => {
                    showSlide(i);
                    resetAutoSlide();
                });
                container.appendChild(btn);
            });
        }

        function updateIndicators() {
            const indicators = document.querySelectorAll('.carousel-indicator');
            indicators.forEach((ind, i) => ind.classList.toggle('active', i === currentIndex));
        }

        createIndicators();

        // Touch support
        let startX = 0;
        heroElement.addEventListener('touchstart', e => startX = e.changedTouches[0].screenX, { passive: true });
        heroElement.addEventListener('touchend', e => {
            const endX = e.changedTouches[0].screenX;
            if (startX - endX > 50) nextSlide();
            else if (endX - startX > 50) prevSlide();
            resetAutoSlide();
        }, { passive: true });

        showSlide(0);

        // Pause auto slide on hover
        heroElement.addEventListener('mouseenter', stopAutoSlide);
        heroElement.addEventListener('mouseleave', startAutoSlide);
    })();

    /* ===========================
       ABOUT SECTION - MOBILE CAROUSEL
       =========================== */
    (function initRoomsMobileCarousel() {
        // Only initialize on mobile
        if (window.innerWidth > 768) return;

        const carouselTrack = document.querySelector('.rooms-carousel-track');
        const slides = document.querySelectorAll('.room-card-slide');
        const prevBtn = document.querySelector('.rooms-prev');
        const nextBtn = document.querySelector('.rooms-next');
        const indicators = document.querySelectorAll('.rooms-indicator');

        if (!carouselTrack || !slides.length) return;

        let currentIndex = 0;
        const totalSlides = slides.length;
        let autoSlideInterval = null;
        const autoSlideDelay = 4000;

        function showSlide(index) {
            if (index < 0) index = totalSlides - 1;
            if (index >= totalSlides) index = 0;

            slides.forEach(slide => {
                slide.classList.remove('active');
            });

            slides[index].classList.add('active');
            currentIndex = index;
            updateIndicators();
            updateButtons();
        }

        function nextSlide() {
            showSlide(currentIndex + 1);
        }

        function prevSlide() {
            showSlide(currentIndex - 1);
        }

        function goToSlide(index) {
            showSlide(index);
        }

        function updateIndicators() {
            indicators.forEach((indicator, i) => {
                if (i === currentIndex) {
                    indicator.classList.add('active');
                } else {
                    indicator.classList.remove('active');
                }
            });
        }

        function updateButtons() {
            if (prevBtn) {
                prevBtn.disabled = currentIndex === 0;
                prevBtn.style.opacity = prevBtn.disabled ? '0.5' : '1';
                prevBtn.style.cursor = prevBtn.disabled ? 'not-allowed' : 'pointer';
            }

            if (nextBtn) {
                nextBtn.disabled = currentIndex === totalSlides - 1;
                nextBtn.style.opacity = nextBtn.disabled ? '0.5' : '1';
                nextBtn.style.cursor = nextBtn.disabled ? 'not-allowed' : 'pointer';
            }
        }

        // Event listeners for buttons
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetAutoSlide();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetAutoSlide();
            });
        }

        // Event listeners for indicators
        indicators.forEach(indicator => {
            indicator.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                goToSlide(index);
                resetAutoSlide();
            });
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            const t = document.activeElement.tagName;
            if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT' ||
                document.activeElement.isContentEditable) return;

            if (e.key === 'ArrowLeft') {
                prevSlide();
                resetAutoSlide();
            }
            if (e.key === 'ArrowRight') {
                nextSlide();
                resetAutoSlide();
            }
        });

        // Touch swipe support
        function setupTouchEvents() {
            let startX = 0;
            let endX = 0;

            carouselTrack.addEventListener('touchstart', (e) => {
                startX = e.touches[0].clientX;
            }, { passive: true });

            carouselTrack.addEventListener('touchend', (e) => {
                endX = e.changedTouches[0].clientX;
                const diffX = startX - endX;

                if (Math.abs(diffX) > 50) {
                    if (diffX > 0) {
                        nextSlide();
                    } else {
                        prevSlide();
                    }
                    resetAutoSlide();
                }
            }, { passive: true });
        }

        function startAutoSlide() {
            if (autoSlideInterval) {
                clearInterval(autoSlideInterval);
            }

            autoSlideInterval = setInterval(() => {
                nextSlide();
            }, autoSlideDelay);
        }

        function stopAutoSlide() {
            if (autoSlideInterval) {
                clearInterval(autoSlideInterval);
                autoSlideInterval = null;
            }
        }

        function resetAutoSlide() {
            stopAutoSlide();
            startAutoSlide();
        }

        // Setup touch events
        setupTouchEvents();

        // Start auto slide
        startAutoSlide();

        // Pause auto slide on hover
        carouselTrack.addEventListener('mouseenter', () => stopAutoSlide());
        carouselTrack.addEventListener('mouseleave', () => startAutoSlide());

        // Pause on indicator hover
        indicators.forEach(indicator => {
            indicator.addEventListener('mouseenter', () => stopAutoSlide());
            indicator.addEventListener('mouseleave', () => startAutoSlide());
        });

        // Show first slide
        showSlide(0);

        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth <= 768) {
                showSlide(0);
                startAutoSlide();
            }
        });
    })();

    /* ===========================
       FEATURED SUITES CAROUSEL
       =========================== */
    (function initFeaturedSuitesCarousel() {
        const carousel = document.getElementById('suites-carousel');
        const prevBtn = document.querySelector('.featured-carousel-controls .control-prev');
        const nextBtn = document.querySelector('.featured-carousel-controls .control-next');
        const cards = document.querySelectorAll('.suite-card');

        if (!carousel || !prevBtn || !nextBtn || !cards.length) return;

        let currentIndex = 0;
        const totalCards = cards.length;

        function calculateCardsToShow() {
            const width = window.innerWidth;
            if (width <= 375) return 1;
            if (width <= 768) return 1;
            if (width <= 1024) return 2;
            return 3;
        }

        function updateCarousel() {
            const cardsToShow = calculateCardsToShow();
            const maxIndex = Math.max(0, totalCards - cardsToShow);

            if (currentIndex > maxIndex) currentIndex = maxIndex;

            const cardWidth = cards[0].offsetWidth;
            const carouselStyle = getComputedStyle(carousel);
            const gap = parseFloat(carouselStyle.gap) || 10;
            const translateX = currentIndex * (cardWidth + gap) * -1;

            carousel.style.transform = `translateX(${translateX}px)`;

            const isAtStart = currentIndex === 0;
            const isAtEnd = currentIndex >= maxIndex;

            prevBtn.disabled = isAtStart;
            nextBtn.disabled = isAtEnd;

            prevBtn.style.opacity = isAtStart ? '0.5' : '1';
            nextBtn.style.opacity = isAtEnd ? '0.5' : '1';
            prevBtn.style.cursor = isAtStart ? 'not-allowed' : 'pointer';
            nextBtn.style.cursor = isAtEnd ? 'not-allowed' : 'pointer';
        }

        nextBtn.addEventListener('click', () => {
            const cardsToShow = calculateCardsToShow();
            const maxIndex = Math.max(0, totalCards - cardsToShow);
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateCarousel();
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });

        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                currentIndex = 0;
                updateCarousel();
            }, 250);
        });

        // Touch swipe support
        let touchStartX = 0;
        let touchEndX = 0;

        carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        carousel.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        function handleSwipe() {
            const swipeThreshold = 50;
            const cardsToShow = calculateCardsToShow();
            const maxIndex = Math.max(0, totalCards - cardsToShow);

            if (touchEndX < touchStartX - swipeThreshold) {
                if (currentIndex < maxIndex) {
                    currentIndex++;
                    updateCarousel();
                }
            }

            if (touchEndX > touchStartX + swipeThreshold) {
                if (currentIndex > 0) {
                    currentIndex--;
                    updateCarousel();
                }
            }
        }

        updateCarousel();

        window.addEventListener('load', () => {
            setTimeout(updateCarousel, 100);
        });
    })();

    /* ===========================
       AMENITIES CAROUSEL
       =========================== */
    (function initAmenitiesCarousel() {
        const amenitiesData = {
            'spa-wellness': {
                title: 'Spa & Wellness',
                images: [
                    '/assets/img/amenities/spa/1.jpg',
                    '/assets/img/amenities/spa/2.jpg',
                    '/assets/img/amenities/spa/3.jpg',
                    '/assets/img/amenities/spa/4.jpg'
                ]
            },
            'restaurant': {
                title: 'Restaurant',
                images: [
                    '/assets/img/amenities/restaurant/1.jpg',
                    '/assets/img/amenities/restaurant/2.jpg',
                    '/assets/img/amenities/restaurant/3.jpg',
                    '/assets/img/amenities/restaurant/4.jpg'
                ]
            },
            'swimming-pool': {
                title: 'Swimming Pool',
                images: [
                    '/assets/img/amenities/pool/1.jpg',
                    '/assets/img/amenities/pool/2.jpg',
                    '/assets/img/amenities/pool/3.jpg',
                    '/assets/img/amenities/pool/4.jpg'
                ]
            },
            'gym-fitness': {
                title: 'Gym & Fitness',
                images: [
                    '/assets/img/amenities/gym/1.jpg',
                    '/assets/img/amenities/gym/2.jpg',
                    '/assets/img/amenities/gym/3.jpg',
                    '/assets/img/amenities/gym/4.jpg'
                ]
            }
        };

        const amenityButtons = document.querySelectorAll('.amenity-button');
        const amenityImages = document.querySelectorAll('.amenity-image img');
        const prevButton = document.querySelector('.control-prev-amenity');
        const nextButton = document.querySelector('.control-next-amenity');

        if (!amenityButtons.length || !amenityImages.length) return;

        let currentAmenity = 'spa-wellness';
        let currentImageSet = amenitiesData[currentAmenity].images;

        function activateAmenityButton(amenityType) {
            amenityButtons.forEach(button => {
                button.classList.remove('active-amenity');
            });

            amenityButtons.forEach(button => {
                const amenityData = button.getAttribute('data-amenity');
                if (amenityData === amenityType) {
                    button.classList.add('active-amenity');
                }
            });
        }

        function updateAmenityImages(amenityType) {
            currentAmenity = amenityType;
            currentImageSet = amenitiesData[amenityType].images;

            amenityImages.forEach((img, index) => {
                if (currentImageSet[index]) {
                    img.src = currentImageSet[index];
                    img.alt = amenitiesData[amenityType].title;
                }
            });
        }

        function handleAmenityButtonClick(event) {
            const button = event.currentTarget;
            const amenityType = button.getAttribute('data-amenity');

            if (amenitiesData[amenityType]) {
                activateAmenityButton(amenityType);
                updateAmenityImages(amenityType);
            }
        }

        function rotateAmenityImages() {
            if (!currentImageSet || currentImageSet.length === 0) return;

            const firstImage = currentImageSet.shift();
            currentImageSet.push(firstImage);

            amenityImages.forEach((img, index) => {
                if (currentImageSet[index]) {
                    img.src = currentImageSet[index];
                }
            });
        }

        function rotateAmenityImagesReverse() {
            if (!currentImageSet || currentImageSet.length === 0) return;

            const lastImage = currentImageSet.pop();
            currentImageSet.unshift(lastImage);

            amenityImages.forEach((img, index) => {
                if (currentImageSet[index]) {
                    img.src = currentImageSet[index];
                }
            });
        }

        amenityButtons.forEach(button => {
            button.addEventListener('click', handleAmenityButtonClick);
        });

        if (prevButton) {
            prevButton.addEventListener('click', function () {
                rotateAmenityImagesReverse();
            });
        }

        if (nextButton) {
            nextButton.addEventListener('click', function () {
                rotateAmenityImages();
            });
        }

        activateAmenityButton('spa-wellness');
        updateAmenityImages('spa-wellness');

        let autoRotateInterval;

        function startAutoRotate() {
            autoRotateInterval = setInterval(rotateAmenityImages, 5000);
        }

        function stopAutoRotate() {
            if (autoRotateInterval) {
                clearInterval(autoRotateInterval);
            }
        }

        startAutoRotate();

        amenityButtons.forEach(button => {
            button.addEventListener('mouseenter', stopAutoRotate);
            button.addEventListener('mouseleave', startAutoRotate);
        });

        if (prevButton && nextButton) {
            prevButton.addEventListener('mouseenter', stopAutoRotate);
            prevButton.addEventListener('mouseleave', startAutoRotate);
            nextButton.addEventListener('mouseenter', stopAutoRotate);
            nextButton.addEventListener('mouseleave', startAutoRotate);
        }
    })();

    /* ===========================
       ROOM GALLERY CAROUSEL
       =========================== */
    (function initRoomGalleryCarousel() {
        const carousel = document.querySelector('.room-gallery-carousel');
        const prevBtn = document.querySelector('.control-prev-room');
        const nextBtn = document.querySelector('.control-next-room');
        const cards = document.querySelectorAll('.room-card-item');

        if (!carousel || !prevBtn || !nextBtn || !cards.length) return;

        let currentIndex = 0;
        const totalCards = cards.length;

        function calculateCardsToShow() {
            const width = window.innerWidth;
            if (width <= 375) return 1;
            if (width <= 768) return 2;
            if (width <= 1024) return 2;
            return 3;
        }

        function updateCarousel() {
            const cardsToShow = calculateCardsToShow();
            const maxIndex = Math.max(0, totalCards - cardsToShow);

            if (currentIndex > maxIndex) currentIndex = maxIndex;

            const cardWidth = cards[0].offsetWidth;
            const carouselStyle = getComputedStyle(carousel);
            const gap = parseFloat(carouselStyle.gap) || 20;
            const translateX = currentIndex * (cardWidth + gap) * -1;

            carousel.style.transform = `translateX(${translateX}px)`;

            const isAtStart = currentIndex === 0;
            const isAtEnd = currentIndex >= maxIndex;

            prevBtn.disabled = isAtStart;
            nextBtn.disabled = isAtEnd;

            prevBtn.style.opacity = isAtStart ? '0.5' : '1';
            nextBtn.style.opacity = isAtEnd ? '0.5' : '1';
            prevBtn.style.cursor = isAtStart ? 'not-allowed' : 'pointer';
            nextBtn.style.cursor = isAtEnd ? 'not-allowed' : 'pointer';
        }

        nextBtn.addEventListener('click', () => {
            const cardsToShow = calculateCardsToShow();
            const maxIndex = Math.max(0, totalCards - cardsToShow);
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateCarousel();
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });

        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                currentIndex = 0;
                updateCarousel();
            }, 250);
        });

        // Touch swipe support
        let touchStartX = 0;
        let touchEndX = 0;

        carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        carousel.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        function handleSwipe() {
            const swipeThreshold = 50;
            const cardsToShow = calculateCardsToShow();
            const maxIndex = Math.max(0, totalCards - cardsToShow);

            if (touchEndX < touchStartX - swipeThreshold) {
                if (currentIndex < maxIndex) {
                    currentIndex++;
                    updateCarousel();
                }
            }

            if (touchEndX > touchStartX + swipeThreshold) {
                if (currentIndex > 0) {
                    currentIndex--;
                    updateCarousel();
                }
            }
        }

        updateCarousel();

        window.addEventListener('load', () => {
            setTimeout(updateCarousel, 100);
        });
    })();

    (function initTestimonialCarousel() {
        class TestimonialCarousel {
            constructor() {
                this.track = document.querySelector('.testimonials-carousel-track');
                this.cards = Array.from(document.querySelectorAll('.testimonial-card'));

                // UBAH SELECTOR INI:
                // Cari tombol dengan class yang sesuai di CSS
                this.prevBtn = document.getElementById('testimonial-prev');
                this.nextBtn = document.getElementById('testimonial-next');

                // Fallback jika masih tidak ditemukan (untuk kompatibilitas)
                if (!this.prevBtn) {
                    this.prevBtn = document.querySelector('.testimonials-carousel-controls .control-prev-testimonial');
                }
                if (!this.nextBtn) {
                    this.nextBtn = document.querySelector('.testimonials-carousel-controls .control-next-testimonial');
                }

                // Atau cari berdasarkan posisi
                if (!this.prevBtn) {
                    const arrows = document.querySelectorAll('.testimonials-carousel-controls .carousel-arrow');
                    if (arrows.length >= 2) {
                        this.prevBtn = arrows[0]; // Panah kiri biasanya pertama
                        this.nextBtn = arrows[1]; // Panah kanan biasanya kedua
                    }
                }

                this.wrapper = document.querySelector('.testimonials-wrapper');

                console.log('Testimonial Carousel Elements Found:', {
                    track: !!this.track,
                    cards: this.cards.length,
                    prevBtn: !!this.prevBtn,
                    nextBtn: !!this.nextBtn,
                    wrapper: !!this.wrapper
                });

                if (!this.track || !this.cards.length) {
                    console.error('Testimonial Carousel: Required elements not found');
                    return;
                }

                this.currentIndex = 0;
                this.isMobile = window.innerWidth <= 768;
                this.totalCards = this.cards.length;
                this.autoSlideInterval = null;
                this.autoSlideDelay = 5000;

                // Touch variables
                this.touchStartX = 0;
                this.touchEndX = 0;
                this.isDragging = false;
                this.dragStartX = 0;
                this.dragCurrentX = 0;
                this.animationId = null;
                this.isAnimating = false;

                this.init();
            }

            init() {
                console.log('Initializing testimonial carousel...');

                // Setup layout based on device
                this.setupLayout();

                // Add event listeners with better error handling
                if (this.prevBtn) {
                    console.log('Adding click listener to prev button');
                    this.prevBtn.addEventListener('click', (e) => {
                        console.log('Prev button clicked');
                        e.preventDefault();
                        e.stopPropagation();
                        this.prev();
                    });

                    // Untuk debugging, tambahkan border
                    // this.prevBtn.style.border = '2px solid red';
                } else {
                    console.error('Prev button not found');
                }

                if (this.nextBtn) {
                    console.log('Adding click listener to next button');
                    this.nextBtn.addEventListener('click', (e) => {
                        console.log('Next button clicked');
                        e.preventDefault();
                        e.stopPropagation();
                        this.next();
                    });

                    // Untuk debugging, tambahkan border
                    // this.nextBtn.style.border = '2px solid blue';
                } else {
                    console.error('Next button not found');
                }

                // Setup touch events for mobile
                if (this.isMobile) {
                    console.log('Setting up touch events for mobile');
                    this.setupTouchEvents();
                } else {
                    console.log('Setting up mouse events for desktop');
                    this.setupMouseEvents();
                }

                // Keyboard navigation
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'ArrowLeft') {
                        e.preventDefault();
                        this.prev();
                    }
                    if (e.key === 'ArrowRight') {
                        e.preventDefault();
                        this.next();
                    }
                });

                this.updateCarousel();

                // Auto slide hanya untuk desktop
                if (!this.isMobile) {
                    this.startAutoSlide();
                }

                // Handle resize
                let resizeTimeout;
                window.addEventListener('resize', () => {
                    clearTimeout(resizeTimeout);
                    resizeTimeout = setTimeout(() => {
                        console.log('Window resized, updating carousel');
                        this.isMobile = window.innerWidth <= 768;
                        this.setupLayout();
                        this.updateCarousel();
                    }, 250);
                });
            }

            setupLayout() {
                if (this.isMobile) {
                    console.log('Setting up mobile layout');
                    // Mobile layout - single card
                    this.track.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)'; // UBAH durasi jadi 0.5s
                    this.track.style.display = 'flex';
                    this.track.style.flexWrap = 'nowrap';
                    this.track.style.gap = '20px'; // TAMBAHKAN INI - set gap dari JS juga

                    this.cards.forEach((card, index) => {
                        card.style.flex = '0 0 calc(100% - 20px)'; // UBAH INI
                        card.style.minWidth = 'calc(100% - 20px)'; // UBAH INI
                        card.style.maxWidth = 'calc(100% - 20px)'; // UBAH INI
                        card.style.scrollSnapAlign = 'center';
                        card.style.boxSizing = 'border-box';
                    });

                    if (this.wrapper) {
                        this.wrapper.style.overflow = 'hidden'; // UBAH jadi hidden
                    }
                } else {
                    // Desktop layout
                    this.track.style.transition = 'transform 0.5s ease-in-out';
                }
            }

            setupTouchEvents() {
                if (!this.track) return;

                console.log('Setting up touch events');

                // Touch events
                this.track.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: true });
                this.track.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: false });
                this.track.addEventListener('touchend', this.handleTouchEnd.bind(this), { passive: true });

                // Mouse events for testing
                this.track.addEventListener('mousedown', this.handleMouseDown.bind(this));
                this.track.addEventListener('mousemove', this.handleMouseMove.bind(this));
                this.track.addEventListener('mouseup', this.handleMouseUp.bind(this));
                this.track.addEventListener('mouseleave', this.handleMouseUp.bind(this));
            }

            setupMouseEvents() {
                // Simple swipe for desktop
                this.track.addEventListener('mousedown', (e) => {
                    this.touchStartX = e.clientX;
                    this.isDragging = true;
                });

                this.track.addEventListener('mouseup', (e) => {
                    if (!this.isDragging) return;
                    this.touchEndX = e.clientX;
                    this.handleSwipe();
                    this.isDragging = false;
                });

                this.track.addEventListener('mouseleave', () => {
                    if (this.isDragging) {
                        this.isDragging = false;
                    }
                });
            }

            handleTouchStart(e) {
                if (this.isAnimating) return;

                console.log('Touch start');
                this.touchStartX = e.touches[0].clientX;
                this.dragStartX = this.currentIndex * this.getCardWidth() * -1;
                this.isDragging = true;
                this.track.style.transition = 'none';

                // Cancel any ongoing animation
                if (this.animationId) {
                    cancelAnimationFrame(this.animationId);
                }
            }

            handleTouchMove(e) {
                if (!this.isDragging || this.isAnimating) return;

                e.preventDefault();

                const touchX = e.touches[0].clientX;
                const dragDistance = touchX - this.touchStartX;
                this.dragCurrentX = this.dragStartX + dragDistance;

                // Limit dragging boundaries
                const maxDrag = 0;
                const minDrag = -(this.totalCards - 1) * this.getCardWidth();

                if (this.dragCurrentX > maxDrag) {
                    this.dragCurrentX = maxDrag;
                } else if (this.dragCurrentX < minDrag) {
                    this.dragCurrentX = minDrag;
                }

                // Smooth animation during drag
                this.animateDrag();
            }

            handleTouchEnd() {
                if (!this.isDragging || this.isAnimating) return;

                console.log('Touch end');
                this.isDragging = false;
                this.track.style.transition = 'transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

                const dragDistance = this.dragCurrentX - this.dragStartX;
                const threshold = this.getCardWidth() * 0.3; // 30% of card width

                if (Math.abs(dragDistance) > threshold) {
                    if (dragDistance > 0) {
                        // Swiped right - go to previous
                        console.log('Swiped right, going to previous');
                        this.prev();
                    } else {
                        // Swiped left - go to next
                        console.log('Swiped left, going to next');
                        this.next();
                    }
                } else {
                    // Return to current position
                    console.log('Returning to current position');
                    this.updateCarousel();
                }
            }

            handleMouseDown(e) {
                this.handleTouchStart({ touches: [{ clientX: e.clientX }] });
            }

            handleMouseMove(e) {
                this.handleTouchMove({ touches: [{ clientX: e.clientX }], preventDefault: () => { } });
            }

            handleMouseUp() {
                this.handleTouchEnd();
            }

            animateDrag() {
                if (!this.isDragging) return;

                this.track.style.transform = `translateX(${this.dragCurrentX}px)`;
                this.animationId = requestAnimationFrame(() => this.animateDrag());
            }

            handleSwipe() {
                const swipeDistance = this.touchStartX - this.touchEndX;
                const minSwipeDistance = 50;

                if (Math.abs(swipeDistance) > minSwipeDistance) {
                    if (swipeDistance > 0) {
                        this.next();
                    } else {
                        this.prev();
                    }
                }
            }

            getCardWidth() {
                if (this.cards[0]) {
                    const trackStyle = window.getComputedStyle(this.track);
                    const cardWidth = this.cards[0].offsetWidth;
                    const gap = parseFloat(trackStyle.gap) || 20; // Ambil gap dari track, bukan margin
                    return cardWidth + gap;
                }
                return window.innerWidth; // Fallback
            }

            getCardsPerView() {
                if (window.innerWidth <= 375) return 1;
                if (window.innerWidth <= 768) return 1;
                if (window.innerWidth <= 1024) return 2;
                return 3;
            }

            prev() {
                console.log('Prev called, currentIndex:', this.currentIndex);
                if (this.currentIndex > 0) {
                    this.currentIndex--;
                    this.updateCarousel();
                    this.resetAutoSlide();
                } else {
                    console.log('Already at first card');
                }
            }

            next() {
                console.log('Next called, currentIndex:', this.currentIndex);
                const cardsPerView = this.getCardsPerView();
                const maxIndex = Math.max(0, this.totalCards - cardsPerView);

                if (this.currentIndex < maxIndex) {
                    this.currentIndex++;
                    this.updateCarousel();
                    this.resetAutoSlide();
                } else {
                    console.log('Already at last card');
                }
            }

            updateCarousel() {
                console.log('Updating carousel to index:', this.currentIndex);
                this.isAnimating = true;

                const cardsPerView = this.getCardsPerView();

                if (this.isMobile && window.innerWidth <= 375) {
                    // iPhone SE - use pixel-based calculation
                    const cardWidth = this.getCardWidth();
                    const translateX = -(this.currentIndex * cardWidth);
                    console.log('iPhone SE translateX:', translateX);
                    this.track.style.transform = `translateX(${translateX}px)`;
                } else {
                    // Use percentage for others
                    const cardWidthPercentage = 100 / cardsPerView;
                    const translateX = -(this.currentIndex * cardWidthPercentage);
                    console.log('Desktop translateX:', translateX + '%');
                    this.track.style.transform = `translateX(${translateX}%)`;
                }

                // Update button states
                const maxIndex = Math.max(0, this.totalCards - cardsPerView);
                if (this.prevBtn) {
                    const disabled = this.currentIndex === 0;
                    this.prevBtn.disabled = disabled;
                    this.prevBtn.style.opacity = disabled ? '0.5' : '1';
                    this.prevBtn.style.cursor = disabled ? 'not-allowed' : 'pointer';
                    console.log('Prev button disabled:', disabled);
                }

                if (this.nextBtn) {
                    const disabled = this.currentIndex >= maxIndex;
                    this.nextBtn.disabled = disabled;
                    this.nextBtn.style.opacity = disabled ? '0.5' : '1';
                    this.nextBtn.style.cursor = disabled ? 'not-allowed' : 'pointer';
                    console.log('Next button disabled:', disabled);
                }

                // Reset animation flag
                setTimeout(() => {
                    this.isAnimating = false;
                }, 300);
            }

            startAutoSlide() {
                if (this.isMobile) return; // No auto slide on mobile

                console.log('Starting auto slide');
                this.autoSlideInterval = setInterval(() => {
                    const cardsPerView = this.getCardsPerView();
                    const maxIndex = Math.max(0, this.totalCards - cardsPerView);

                    if (this.currentIndex >= maxIndex) {
                        this.currentIndex = 0;
                    } else {
                        this.currentIndex++;
                    }
                    this.updateCarousel();
                }, this.autoSlideDelay);
            }

            stopAutoSlide() {
                if (this.autoSlideInterval) {
                    console.log('Stopping auto slide');
                    clearInterval(this.autoSlideInterval);
                    this.autoSlideInterval = null;
                }
            }

            resetAutoSlide() {
                this.stopAutoSlide();
                if (!this.isMobile) {
                    this.startAutoSlide();
                }
            }
        }

        // Initialize with better timing
        function initializeCarousel() {
            console.log('DOM loaded, initializing testimonial carousel...');
            new TestimonialCarousel();
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initializeCarousel);
        } else {
            // DOM sudah siap
            setTimeout(initializeCarousel, 100); // Beri sedikit delay untuk memastikan semua element sudah render
        }
    })();

    /* ===========================
       TEAM SECTION - MOBILE SCROLL
       =========================== */
    (function initTeamMobileScroll() {
        if (window.innerWidth > 768) return;

        const teamGrid = document.querySelector('.team-grid-horizontal');
        if (!teamGrid) return;

        // Add scroll snapping for better mobile experience
        teamGrid.style.scrollSnapType = 'x mandatory';

        const teamCards = document.querySelectorAll('.team-member-card');
        teamCards.forEach(card => {
            card.style.scrollSnapAlign = 'start';
        });
    })();

    /* ===========================
   ROOM GALLERY - CHECK AVAILABILITY BUTTON HANDLER
   =========================== */
    (function initRoomBookingButtons() {
        console.log('Initializing room booking buttons...');

        // Data lengkap untuk setiap tipe kamar
        const roomsData = {
            'twin-room': {
                title: 'Twin Room',
                price: '$92/-',
                description: 'Discover the perfect harmony of comfort and convenience in our Twin rooms. Ideal for friends, family, or colleagues.',
                fullDescription: 'Our Twin Room offers a spacious and comfortable environment perfect for two guests. Each room is equipped with two premium twin beds, ensuring a restful night\'s sleep. The room includes a work desk, high-speed Wi-Fi, a flat-screen TV, and a mini-fridge. The private bathroom features luxury toiletries and a rainfall shower.',
                amenities: [
                    { icon: 'fas fa-user-friends', text: '2 Guests' },
                    { icon: 'fas fa-bed', text: '2 Twin Beds' },
                    { icon: 'fas fa-bath', text: 'Private Bathroom' },
                    { icon: 'fas fa-wifi', text: 'Free Wi-Fi' },
                    { icon: 'fas fa-tv', text: 'Flat-screen TV' },
                    { icon: 'fas fa-desktop', text: 'Work Desk' },
                    { icon: 'fas fa-snowflake', text: 'Air Conditioning' },
                    { icon: 'fas fa-wine-bottle', text: 'Mini Fridge' },
                    { icon: 'fas fa-coffee', text: 'Coffee Maker' }
                ],
                features: [
                    'Spacious 28 sqm room',
                    'Two comfortable twin beds',
                    'City view or garden view options',
                    'Soundproof windows',
                    '24-hour room service',
                    'Daily housekeeping',
                    'Laundry service available'
                ],
                images: [
                    'assets/img/room/room1.jpg',
                    'assets/img/room/twin-2.jpg',
                    'assets/img/room/twin-3.jpg'
                ]
            },
            'deluxe-room': {
                title: 'Deluxe Room',
                price: '$72/-',
                description: 'Welcome to our Deluxe Room, where luxury meets comfort in a spacious setting. Ideal for couples seeking a peaceful retreat.',
                fullDescription: 'The Deluxe Room offers a premium experience with a king-size bed, separate seating area, and enhanced amenities. Enjoy stunning views, a marble bathroom with soaking tub, and personalized services. Perfect for those seeking luxury and comfort in a serene environment.',
                amenities: [
                    { icon: 'fas fa-user-friends', text: '2 Guests' },
                    { icon: 'fas fa-bed', text: 'King Size Bed' },
                    { icon: 'fas fa-bath', text: 'Private Bathroom with Tub' },
                    { icon: 'fas fa-wifi', text: 'Free Wi-Fi' },
                    { icon: 'fas fa-tv', text: 'Smart TV' },
                    { icon: 'fas fa-couch', text: 'Seating Area' },
                    { icon: 'fas fa-glass-cheers', text: 'Mini Bar' },
                    { icon: 'fas fa-coffee', text: 'Nespresso Machine' },
                    { icon: 'fas fa-tshirt', text: 'Bathrobes & Slippers' }
                ],
                features: [
                    'Luxurious 35 sqm suite',
                    'King-size premium mattress',
                    'Panoramic city view',
                    'Separate seating area',
                    'Marble bathroom with soaking tub',
                    'Premium toiletries',
                    'Complimentary welcome drink'
                ],
                images: [
                    'assets/img/room/room2.jpg',
                    'assets/img/room/deluxe-2.jpg',
                    'assets/img/room/deluxe-3.jpg'
                ]
            },
            'single-room': {
                title: 'Single Room',
                price: '$55/-',
                description: 'A cozy and efficient choice for the solo traveler. Enjoy all the essential comforts in a beautifully designed space.',
                fullDescription: 'Perfect for the business traveler or solo adventurer, our Single Room offers all the essentials in a compact, well-designed space. Features a comfortable single bed, dedicated work area, high-speed internet, and a sleek, modern bathroom. Everything you need for a productive and comfortable stay.',
                amenities: [
                    { icon: 'fas fa-user', text: '1 Guest' },
                    { icon: 'fas fa-bed', text: 'Single Bed' },
                    { icon: 'fas fa-bath', text: 'Private Bathroom' },
                    { icon: 'fas fa-wifi', text: 'Free Wi-Fi' },
                    { icon: 'fas fa-tv', text: 'Smart TV' },
                    { icon: 'fas fa-desktop', text: 'Work Desk' },
                    { icon: 'fas fa-snowflake', text: 'Air Conditioning' },
                    { icon: 'fas fa-lock', text: 'Safe' },
                    { icon: 'fas fa-wind', text: 'Hairdryer' }
                ],
                features: [
                    'Compact 20 sqm room',
                    'Ergonomic work desk',
                    'City view available',
                    'Soundproof walls',
                    'Express check-in/out',
                    'Daily newspaper',
                    'Tea/coffee making facilities'
                ],
                images: [
                    'assets/img/room/room3.jpg',
                    'assets/img/room/single-2.jpg',
                    'assets/img/room/single-3.jpg'
                ]
            },
            'family-suite': {
                title: 'Family Suite',
                price: '$145/-',
                description: 'Spacious accommodation perfect for families. Features separate bedrooms and a comfortable living area for quality family time.',
                fullDescription: 'Our Family Suite is specially designed for families or groups traveling together. It features two separate bedrooms (one with a king bed and another with two twin beds), a spacious living area with sofa bed, and two bathrooms. The suite includes a kitchenette with microwave and refrigerator, perfect for longer stays. Enjoy family movie nights on the 55-inch smart TV.',
                amenities: [
                    { icon: 'fas fa-users', text: '4 Guests' },
                    { icon: 'fas fa-bed', text: 'King + 2 Twin Beds' },
                    { icon: 'fas fa-bath', text: '2 Bathrooms' },
                    { icon: 'fas fa-wifi', text: 'Free Wi-Fi' },
                    { icon: 'fas fa-tv', text: '55" Smart TV' },
                    { icon: 'fas fa-utensils', text: 'Kitchenette' },
                    { icon: 'fas fa-snowflake', text: 'Air Conditioning' },
                    { icon: 'fas fa-gamepad', text: 'Board Games' },
                    { icon: 'fas fa-child', text: 'Child-Friendly' }
                ],
                features: [
                    'Spacious 65 sqm suite',
                    'Separate living area',
                    'Child-friendly amenities',
                    'Kitchenette with microwave',
                    'Family entertainment system',
                    'Connecting room option',
                    'Baby crib available'
                ],
                images: [
                    'assets/img/room/room4.jpg',
                    'assets/img/room/family-2.jpg',
                    'assets/img/room/family-3.jpg'
                ]
            },
            'executive-suite': {
                title: 'Executive Suite',
                price: '$210/-',
                description: 'Premium accommodation for business travelers. Includes a dedicated workspace, meeting area, and executive amenities.',
                fullDescription: 'Designed for the discerning business traveler, our Executive Suite offers a perfect blend of productivity and relaxation. The suite features a separate bedroom with king bed, a spacious living area that converts to a meeting space, and an ergonomic work desk with high-speed internet. Enjoy exclusive access to the Executive Lounge with complimentary breakfast and evening cocktails.',
                amenities: [
                    { icon: 'fas fa-user-tie', text: 'Business Amenities' },
                    { icon: 'fas fa-bed', text: 'King Size Bed' },
                    { icon: 'fas fa-bath', text: 'Marble Bathroom' },
                    { icon: 'fas fa-wifi', text: 'High-Speed Wi-Fi' },
                    { icon: 'fas fa-print', text: 'Printer/Scanner' },
                    { icon: 'fas fa-desktop', text: 'Dual Monitor Setup' },
                    { icon: 'fas fa-coffee', text: 'Nespresso Machine' },
                    { icon: 'fas fa-cocktail', text: 'Executive Lounge Access' },
                    { icon: 'fas fa-briefcase', text: 'Private Safe' }
                ],
                features: [
                    'Luxurious 50 sqm suite',
                    'Dedicated work area',
                    'Business center access',
                    '24-hour butler service',
                    'International newspapers',
                    'Shoe shine service',
                    'Complimentary pressing service'
                ],
                images: [
                    'assets/img/room/room5.jpg',
                    'assets/img/room/executive-2.jpg',
                    'assets/img/room/executive-3.jpg'
                ]
            },
            'presidential-suite': {
                title: 'Presidential Suite',
                price: '$350/-',
                description: 'Ultimate luxury experience with panoramic views, separate living and dining areas, and exclusive butler service.',
                fullDescription: 'The pinnacle of luxury accommodation, our Presidential Suite offers unparalleled elegance and service. Spanning the entire corner of our top floor, it features floor-to-ceiling windows with panoramic city views, a grand living room with fireplace, formal dining area, study, master bedroom with his-and-hers bathrooms, and a private terrace. Includes 24-hour dedicated butler service and chauffeur-driven luxury car transfers.',
                amenities: [
                    { icon: 'fas fa-crown', text: 'Presidential Service' },
                    { icon: 'fas fa-bed', text: 'King Canopy Bed' },
                    { icon: 'fas fa-hot-tub', text: 'Jacuzzi & Steam Room' },
                    { icon: 'fas fa-wine-bottle', text: 'Premium Minibar' },
                    { icon: 'fas fa-umbrella-beach', text: 'Private Terrace' },
                    { icon: 'fas fa-car', text: 'Chauffeur Service' },
                    { icon: 'fas fa-user-secret', text: 'Dedicated Butler' },
                    { icon: 'fas fa-infinity', text: 'All-Inclusive Amenities' },
                    { icon: 'fas fa-gem', text: 'Designer Toiletries' }
                ],
                features: [
                    'Expansive 120 sqm suite',
                    '360° Panoramic Views',
                    'Living room with fireplace',
                    'Formal dining for 6',
                    'In-suite spa facilities',
                    'Designer furnishings',
                    'Personalized welcome amenity'
                ],
                images: [
                    'assets/img/room/room6.jpg',
                    'assets/img/room/presidential-2.jpg',
                    'assets/img/room/presidential-3.jpg',
                    'assets/img/room/presidential-4.jpg'
                ]
            }
        };

        // Fungsi untuk menangani klik tombol "Check Availability"
        function handleCheckAvailability(event) {
            event.preventDefault();
            event.stopPropagation();

            console.log('Check Availability button clicked');

            // Dapatkan card ruangan terdekat
            const roomCard = event.target.closest('.room-card-item');

            if (!roomCard) {
                console.error('Room card not found');
                return;
            }

            // Dapatkan room-id dari data attribute
            const roomId = roomCard.getAttribute('data-room-id');

            if (!roomId) {
                console.error('Room ID not found in data attribute');
                return;
            }

            console.log(`Selected room: ${roomId}`);

            // Dapatkan data ruangan dari object roomsData
            const roomData = roomsData[roomId];

            if (!roomData) {
                console.error(`Room data not found for ID: ${roomId}`);
                return;
            }

            // Siapkan data untuk disimpan
            const roomInfo = {
                id: roomId,
                title: roomData.title,
                price: roomData.price,
                description: roomData.description,
                fullDescription: roomData.fullDescription,
                amenities: roomData.amenities,
                features: roomData.features,
                images: roomData.images,
                selectedDate: new Date().toISOString().split('T')[0] // Today's date as default
            };

            // Simpan ke localStorage
            localStorage.setItem('selectedRoom', JSON.stringify(roomInfo));

            // Simpan ke sessionStorage juga untuk redundancy
            sessionStorage.setItem('currentRoomBooking', JSON.stringify(roomInfo));

            // Redirect ke halaman detail ruangan
            // Anda bisa mengganti 'room-details.html' dengan URL halaman detail Anda
            window.location.href = `room-details.html?room=${roomId}`;

            // Atau buka dalam tab baru (opsional):
            // window.open(`room-details.html?room=${roomId}`, '_blank');
        }

        // Fungsi untuk menginisialisasi event listeners
        function initEventListeners() {
            // Temukan semua tombol "Check Availability"
            const bookingButtons = document.querySelectorAll('.btn-check-availability');

            console.log(`Found ${bookingButtons.length} booking buttons`);

            // Tambahkan event listener ke setiap tombol
            bookingButtons.forEach(button => {
                // Hapus event listener lama jika ada
                button.removeEventListener('click', handleCheckAvailability);

                // Tambahkan event listener baru
                button.addEventListener('click', handleCheckAvailability);

                // Tambahkan style cursor pointer
                button.style.cursor = 'pointer';

                // Tambahkan efek hover dengan CSS (atau bisa di CSS)
                button.addEventListener('mouseenter', () => {
                    button.style.transform = 'translateY(-2px)';
                    button.style.boxShadow = '0 4px 12px rgba(201, 156, 91, 0.3)';
                });

                button.addEventListener('mouseleave', () => {
                    button.style.transform = 'translateY(0)';
                    button.style.boxShadow = 'none';
                });
            });

            // Event delegation untuk tombol yang mungkin ditambahkan secara dinamis
            const galleryWrapper = document.querySelector('.room-gallery-gallery-wrapper');

            if (galleryWrapper) {
                galleryWrapper.addEventListener('click', function (event) {
                    // Cek jika yang diklik adalah tombol Check Availability
                    if (event.target.classList.contains('btn-check-availability') ||
                        event.target.closest('.btn-check-availability')) {

                        const button = event.target.classList.contains('btn-check-availability')
                            ? event.target
                            : event.target.closest('.btn-check-availability');

                        handleCheckAvailability(event);
                    }
                });
            }

            // Tambahkan juga keyboard accessibility
            bookingButtons.forEach(button => {
                button.addEventListener('keydown', (event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        handleCheckAvailability(event);
                    }
                });
            });
        }

        // Inisialisasi saat halaman dimuat
        initEventListeners();

        // Re-inisialisasi jika carousel diperbarui (untuk carousel dinamis)
        const roomCarousel = document.querySelector('.room-gallery-carousel');

        if (roomCarousel) {
            // Observer untuk mendeteksi perubahan pada carousel
            const observer = new MutationObserver(function (mutations) {
                mutations.forEach(function (mutation) {
                    if (mutation.type === 'childList') {
                        console.log('Carousel updated, reinitializing booking buttons');
                        setTimeout(initEventListeners, 100); // Delay sedikit
                    }
                });
            });

            // Mulai observasi
            observer.observe(roomCarousel, { childList: true, subtree: true });
        }

        console.log('Room booking buttons initialized');
    })();

    console.log('All carousels initialized successfully');
});