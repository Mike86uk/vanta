document.addEventListener("DOMContentLoaded", () => {
    
    // 1. SCROLL REVEAL ANIMATION
    // -----------------------------------------------------------------
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-scroll');
    revealElements.forEach(el => observer.observe(el));

    // 2. PARALLAX EFFECT FOR HERO
    // -----------------------------------------------------------------
    const heroSection = document.getElementById('hero');
    const parallaxElements = document.querySelectorAll('.parallax');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        // Only run calculation if within hero view range for performance
        if (scrollY < heroSection.offsetHeight) {
            parallaxElements.forEach(el => {
                const speed = el.getAttribute('data-speed');
                el.style.transform = `translateY(${scrollY * speed}px)`;
            });
        }
    });

    // 3. HORIZONTAL SCROLL ENHANCEMENT (Gallery)
    // -----------------------------------------------------------------
    const galleryContainer = document.querySelector('.gallery-track-wrapper');
    
    // Transform vertical scroll into horizontal scroll for the gallery section
    // Only applies if user is hovering specifically over the gallery track
    galleryContainer.addEventListener('wheel', (evt) => {
        evt.preventDefault();
        galleryContainer.scrollLeft += evt.deltaY;
    });

    // 4. SMOOTH ANCHOR SCROLLING
    // -----------------------------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

});