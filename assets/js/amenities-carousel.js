// file: amenities-carousel.js
document.addEventListener('DOMContentLoaded', function () {
    console.log('Initializing amenities carousel...');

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
});