document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu functionality
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (event) => {
            if (!event.target.closest('.nav') && navLinks.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        header?.classList.toggle('scrolled', window.pageYOffset > 50);
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            targetElement?.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // Scroll reveal animation
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, {
        threshold: 0.1
    });

    document.querySelectorAll('.service-card, .testimonial-card, .contact-info, .contact-form')
        .forEach(element => observer.observe(element));

    // Contact form handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Basic form validation
            const name = contactForm.querySelector('#name')?.value;
            const email = contactForm.querySelector('#email')?.value;
            const message = contactForm.querySelector('#message')?.value;
            
            if (!name?.trim() || !email?.trim() || !message?.trim()) {
                alert('Please fill in all required fields');
                return;
            }

            // Here you would normally send the data to your server
            console.log('Form data:', data);
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });

        // Add floating labels
        contactForm.querySelectorAll('.form-field').forEach(field => {
            const input = field.querySelector('input, textarea');
            if (input) {
                input.addEventListener('focus', () => field.classList.add('focused'));
                input.addEventListener('blur', () => {
                    if (!input.value) {
                        field.classList.remove('focused');
                    }
                });
                if (input.value) {
                    field.classList.add('focused');
                }
            }
        });
    }
});