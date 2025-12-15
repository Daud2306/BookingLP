// file: amenities.js

document.addEventListener('DOMContentLoaded', function () {
    // Data gambar untuk setiap kategori amenities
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

    // Elemen DOM
    const amenityButtons = document.querySelectorAll('.amenity-button');
    const amenityImages = document.querySelectorAll('.amenity-image img');
    const prevButton = document.querySelector('.control-prev-amenity');
    const nextButton = document.querySelector('.control-next-amenity');

    // Variabel state
    let currentAmenity = 'spa-wellness';
    let currentImageSet = amenitiesData[currentAmenity].images;

    // Fungsi untuk mengaktifkan tombol amenities
    function activateAmenityButton(amenityType) {
        // Hapus kelas active dari semua tombol
        amenityButtons.forEach(button => {
            button.classList.remove('active-amenity');
        });

        // Tambahkan kelas active ke tombol yang sesuai
        amenityButtons.forEach(button => {
            const buttonTitle = button.querySelector('h4').textContent;
            const normalizedTitle = buttonTitle.toLowerCase().replace(/\s*&\s*/g, '-').replace(/\s+/g, '-');

            if (normalizedTitle === amenityType) {
                button.classList.add('active-amenity');
            }
        });
    }

    // Fungsi untuk memperbarui gambar berdasarkan kategori
    function updateAmenityImages(amenityType) {
        currentAmenity = amenityType;
        currentImageSet = amenitiesData[amenityType].images;

        // Update semua gambar di grid
        amenityImages.forEach((img, index) => {
            if (currentImageSet[index]) {
                img.src = currentImageSet[index];
                img.alt = amenitiesData[amenityType].title;
            }
        });
    }

    // Fungsi untuk menangani klik tombol amenities
    function handleAmenityButtonClick(event) {
        const button = event.currentTarget;
        const amenityTitle = button.querySelector('h4').textContent;

        // Normalize title untuk pencocokan dengan data
        const amenityType = amenityTitle.toLowerCase()
            .replace(/\s*&\s*/g, '-')
            .replace(/\s+/g, '-');

        if (amenitiesData[amenityType]) {
            activateAmenityButton(amenityType);
            updateAmenityImages(amenityType);
        }
    }

    // Fungsi untuk rotasi gambar (carousel effect)
    function rotateAmenityImages() {
        if (!currentImageSet || currentImageSet.length === 0) return;

        // Ambil gambar pertama dan pindahkan ke akhir
        const firstImage = currentImageSet.shift();
        currentImageSet.push(firstImage);

        // Update gambar di DOM
        amenityImages.forEach((img, index) => {
            if (currentImageSet[index]) {
                img.src = currentImageSet[index];
            }
        });
    }

    // Fungsi untuk rotasi gambar ke arah sebaliknya
    function rotateAmenityImagesReverse() {
        if (!currentImageSet || currentImageSet.length === 0) return;

        // Ambil gambar terakhir dan pindahkan ke depan
        const lastImage = currentImageSet.pop();
        currentImageSet.unshift(lastImage);

        // Update gambar di DOM
        amenityImages.forEach((img, index) => {
            if (currentImageSet[index]) {
                img.src = currentImageSet[index];
            }
        });
    }

    // Tambahkan event listener ke setiap tombol amenities
    amenityButtons.forEach(button => {
        button.addEventListener('click', handleAmenityButtonClick);
    });

    // Tambahkan event listener untuk tombol prev/next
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

    // Inisialisasi: Set kategori pertama sebagai aktif
    activateAmenityButton('spa-wellness');
    updateAmenityImages('spa-wellness');

    // Optional: Auto-rotate images setiap 5 detik
    let autoRotateInterval;

    function startAutoRotate() {
        autoRotateInterval = setInterval(rotateAmenityImages, 5000);
    }

    function stopAutoRotate() {
        if (autoRotateInterval) {
            clearInterval(autoRotateInterval);
        }
    }

    // Mulai auto-rotate
    startAutoRotate();

    // Hentikan auto-rotate saat user berinteraksi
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

    // Debug: Log untuk memastikan script berjalan
    console.log('Amenities carousel initialized');
});