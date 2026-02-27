// script.js - Visit Milwaukee Mimic

document.addEventListener('DOMContentLoaded', () => {
    
    // Sticky Header
    const header = document.querySelector('.site-header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    // Trigger once on load
    handleScroll();

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');
    
    // Simple toggle for demo purposes
    mobileBtn.addEventListener('click', () => {
        const isExpanded = mainNav.style.display === 'block';
        mainNav.style.display = isExpanded ? 'none' : 'block';
        
        // Optional: animate button lines to an X
        const spans = mobileBtn.querySelectorAll('span');
        if (!isExpanded) {
            spans[0].style.transform = 'translateY(9px) rotate(45deg)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'translateY(-9px) rotate(-45deg)';
            
            // Apply mobile styles
            mainNav.style.position = 'absolute';
            mainNav.style.top = '100%';
            mainNav.style.left = '0';
            mainNav.style.width = '100%';
            mainNav.style.background = '#fff';
            mainNav.style.padding = '20px';
            mainNav.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
            
            const ul = mainNav.querySelector('ul');
            ul.style.flexDirection = 'column';
            ul.style.gap = '16px';
            
            const links = mainNav.querySelectorAll('a');
            links.forEach(link => link.style.color = '#0d3b66');
            
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
            mainNav.removeAttribute('style');
            mainNav.querySelector('ul').removeAttribute('style');
            const links = mainNav.querySelectorAll('a');
            links.forEach(link => link.removeAttribute('style'));
        }
    });

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (window.innerWidth <= 768 && mainNav.style.display === 'block') {
                    mobileBtn.click();
                }
            }
        });
    });

    // Scroll Animation Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation starting state and observe
    const animatedElements = document.querySelectorAll('.card, .quick-link-card, .section-header, .blog-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

});
