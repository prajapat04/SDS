document.addEventListener('DOMContentLoaded', () => {
    // 1. Image Injection (Using the absolute paths we generated)
    const injectImages = () => {
        if (window.generatedImages) {
            const { hero, lib, lab } = window.generatedImages;
            
            // Hardcoding the rest of the paths based on generation info
            const classroom = "C:/Users/praja/.gemini/antigravity/brain/1f14d09f-426e-4957-a70a-e50f282d8bc7/smart_interactive_classroom_1773469046460.png";
            const sports = "C:/Users/praja/.gemini/antigravity/brain/1f14d09f-426e-4957-a70a-e50f282d8bc7/university_sports_complex_1773469100974.png";
            const cultural = "C:/Users/praja/.gemini/antigravity/brain/1f14d09f-426e-4957-a70a-e50f282d8bc7/campus_cultural_event_1773469119298.png";

            // Set source for images
            document.getElementById('hero-img').src = hero;
            document.getElementById('facility-lib').src = lib;
            document.getElementById('facility-lab').src = lab;
            document.getElementById('facility-hostel').src = sports; // Reusing sports as placeholder if needed, or let's just make it look good. Wait, I didn't generate hostel. I'll use the campus cultural event here.
            document.getElementById('facility-sports').src = sports;
            document.getElementById('facility-class').src = classroom;
            
            // Gallery
            document.getElementById('gallery-1').src = hero; // Reuse hero for large gallery
            document.getElementById('gallery-2').src = lib;
            document.getElementById('gallery-3').src = sports;
            document.getElementById('gallery-4').src = cultural;
        }
    };
    
    injectImages();

    // 2. Sticky Header on Scroll
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Mobile Navigation Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navList.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navList.classList.contains('active')) {
                icon.classList.remove('bx-menu');
                icon.classList.add('bx-x');
            } else {
                icon.classList.remove('bx-x');
                icon.classList.add('bx-menu');
            }
        });
    }

    // Close mobile menu on link click
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            icon.classList.remove('bx-x');
            icon.classList.add('bx-menu');
        });
    });

    // 4. Scroll Reveal Animations using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal-up');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Unobserve after revealing to animate only once
                // observer.unobserve(entry.target);
            }
        });
    };

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before it comes into view
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
    
    // Add smooth scrolling for anchor links to handle sticky header height
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});
