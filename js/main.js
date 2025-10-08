document.addEventListener('DOMContentLoaded', function () {
    // Dropdown functionality
    const dropdown = document.querySelector('.dropdown');
    if (dropdown) {
        const dropbtn = dropdown.querySelector('a'); // Changed to target the <a> tag
        
        dropbtn.addEventListener('click', function (e) {
            e.preventDefault();
            dropdown.classList.toggle('is-active');
        });

        document.addEventListener('click', function (e) {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('is-active');
            }
        });
    }

    // Hamburger menu functionality
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const mainNav = document.querySelector('.main-nav');

    if (hamburgerMenu && mainNav) {
        hamburgerMenu.addEventListener('click', function () {
            mainNav.classList.toggle('active');
            hamburgerMenu.classList.toggle('active'); // Optional: for animating the hamburger icon
        });

        // Close menu when a nav link is clicked (for mobile)
        const navLinks = document.querySelectorAll('.main-nav .nav-links a');
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                mainNav.classList.remove('active');
                hamburgerMenu.classList.remove('active');
            });
        });
    }

    // Dynamic Banner functionality
    const bannerSlides = document.querySelectorAll('#dynamic-banner .banner-slide');
    const prevButton = document.querySelector('#dynamic-banner .prev');
    const nextButton = document.querySelector('#dynamic-banner .next');
    const bannerIndicatorsContainer = document.querySelector('#dynamic-banner .banner-indicators');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        const currentActive = document.querySelector('.banner-slide.active');
        if (currentActive) {
            currentActive.classList.remove('active');
            currentActive.classList.add('exiting');
            // Remove the exiting class after the transition so it can be reused
            currentActive.addEventListener('transitionend', () => {
                currentActive.classList.remove('exiting');
            }, { once: true });
        }

        bannerSlides.forEach((slide, i) => {
            if (bannerIndicatorsContainer.children[i]) {
                bannerIndicatorsContainer.children[i].classList.remove('active');
            }
        });

        bannerSlides[index].classList.add('active');
        if (bannerIndicatorsContainer.children[index]) {
            bannerIndicatorsContainer.children[index].classList.add('active');
        }
        currentSlide = index;
    }

    function nextSlide() {
        showSlide((currentSlide + 1) % bannerSlides.length);
    }

    function prevSlide() {
        showSlide((currentSlide - 1 + bannerSlides.length) % bannerSlides.length);
    }

    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 3000); // Change slide every 3 seconds
    }

    function stopSlideShow() {
        clearInterval(slideInterval);
    }

    // Create indicators
    bannerSlides.forEach((_, i) => {
        const indicator = document.createElement('div');
        indicator.classList.add('banner-indicator');
        indicator.addEventListener('click', () => {
            stopSlideShow();
            showSlide(i);
            startSlideShow();
        });
        bannerIndicatorsContainer.appendChild(indicator);
    });

    // Event listeners for navigation buttons
    if (prevButton) {
        prevButton.addEventListener('click', () => {
            stopSlideShow();
            prevSlide();
            startSlideShow();
        });
    }
    if (nextButton) {
        nextButton.addEventListener('click', () => {
            stopSlideShow();
            nextSlide();
            startSlideShow();
        });
    }

    // Initial display
    showSlide(currentSlide);
    startSlideShow();

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href === '#' || href === '') {
                return;
            }

            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Accordion functionality
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            const content = item.querySelector('.accordion-content');
            const isActive = item.classList.contains('active');

            // Open or close the clicked item
            if (isActive) {
                item.classList.remove('active');
                content.style.maxHeight = '0px';
                content.style.padding = '0 20px';
            } else {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
                content.style.padding = '20px';
            }
        });
    });
});

// Back to Top Button
const backToTopButton = document.getElementById('back-to-top');

if (backToTopButton) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) { // Show button after scrolling 300px
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });

    backToTopButton.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}



    // Tabs functionality for Descargas section
    const tabs = document.querySelectorAll('.tab-item');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = document.querySelector(tab.dataset.tabTarget);

            // Deactivate all tabs and panes
            tabs.forEach(t => t.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            // Activate clicked tab and its corresponding pane
            tab.classList.add('active');
            target.classList.add('active');
        });
    });
