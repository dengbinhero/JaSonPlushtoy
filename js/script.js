document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Hero Banner Slideshow
    const hero = document.querySelector('.hero');
    if (hero) {
        const banners = [
            'images/banners/banner2.jpg',
            'images/banners/plush-banner.jpg',
            'images/banners/plush-toys-870x425.jpg',
            'images/banners/product-banner-web-plushie.png'
        ];
        
        // Preload images
        banners.forEach(src => {
            const img = new Image();
            img.src = src;
        });
        
        let currentBanner = 0;
        
        // Function to update banner
        const updateBanner = () => {
            hero.style.backgroundImage = `url('${banners[currentBanner]}')`;
        };
        
        // Initialize with first banner immediately
        updateBanner();
        
        // Cycle banners
        setInterval(() => {
            currentBanner = (currentBanner + 1) % banners.length;
            updateBanner();
        }, 5000); // Change every 5 seconds
    }
});
