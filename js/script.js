// ===================================
// Mobile Navigation Toggle
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
            body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                menuToggle.classList.toggle('active');
                body.style.overflow = '';
            });
        });
    }

    // ===================================
    // Sticky Header on Scroll
    // ===================================
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // ===================================
    // Scroll to Top Button
    // ===================================
    const scrollTopBtn = document.querySelector('.scroll-top');

    if (scrollTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ===================================
    // Testimonials Carousel
    // ===================================
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentTestimonial = 0;

    function showTestimonial(index) {
        testimonialCards.forEach((card, i) => {
            card.classList.remove('active');
            if (i === index) {
                card.classList.add('active');
            }
        });
    }

    if (prevBtn && nextBtn) {
        nextBtn.addEventListener('click', function() {
            currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
            showTestimonial(currentTestimonial);
        });

        prevBtn.addEventListener('click', function() {
            currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
            showTestimonial(currentTestimonial);
        });

        // Auto-rotate testimonials
        setInterval(function() {
            currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
            showTestimonial(currentTestimonial);
        }, 5000);
    }

    // ===================================
    // Stats Counter Animation
    // ===================================
    const statNumbers = document.querySelectorAll('.stat-number');
    
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(function() {
            current += step;
            if (current >= target) {
                element.textContent = target + (element.textContent.includes('+') ? '+' : '');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }

    // Intersection Observer for stats animation
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });

    // ===================================
    // Smooth Scroll for Anchor Links
    // ===================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ===================================
    // Appointment Form Handling
    // ===================================
    const appointmentForm = document.getElementById('appointmentForm');
    const formMessage = document.getElementById('formMessage');

    if (appointmentForm) {
        // Set minimum date to today
        const dateInput = document.getElementById('appointmentDate');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }

        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = {
                fullName: document.getElementById('fullName').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                appointmentDate: document.getElementById('appointmentDate').value,
                appointmentTime: document.getElementById('appointmentTime').value,
                serviceType: document.getElementById('serviceType').value,
                message: document.getElementById('message').value
            };

            // Simulate form submission
            formMessage.className = 'form-message';
            formMessage.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري إرسال طلبك...';
            formMessage.style.display = 'block';

            setTimeout(function() {
                formMessage.className = 'form-message success';
                formMessage.innerHTML = '<i class="fas fa-check-circle"></i> تم إرسال طلبك بنجاح! سنتواصل معك قريباً لتأكيد الموعد.';
                
                // Create WhatsApp message
                const whatsappMessage = `مرحباً، أرغب في حجز موعد:%0A
الاسم: ${formData.fullName}%0A
الجوال: ${formData.phone}%0A
التاريخ المفضل: ${formData.appointmentDate}%0A
الوقت المفضل: ${formData.appointmentTime}%0A
نوع الخدمة: ${formData.serviceType}%0A
ملاحظات: ${formData.message}`;
                
                const whatsappUrl = `https://wa.me/966XXXXXXXXX?text=${whatsappMessage}`;
                
                setTimeout(function() {
                    if (confirm('هل تريد إرسال طلبك عبر واتساب أيضاً؟')) {
                        window.open(whatsappUrl, '_blank');
                    }
                    appointmentForm.reset();
                }, 2000);
            }, 1500);
        });
    }

    // ===================================
    // Contact Form Handling
    // ===================================
    const contactForm = document.getElementById('contactForm');
    const contactFormMessage = document.getElementById('contactFormMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('contactEmail').value,
                phone: document.getElementById('contactPhone').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('contactMessage').value
            };

            // Simulate form submission
            contactFormMessage.className = 'form-message';
            contactFormMessage.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري إرسال رسالتك...';
            contactFormMessage.style.display = 'block';

            setTimeout(function() {
                contactFormMessage.className = 'form-message success';
                contactFormMessage.innerHTML = '<i class="fas fa-check-circle"></i> تم إرسال رسالتك بنجاح! سنرد عليك في أقرب وقت.';
                
                setTimeout(function() {
                    contactForm.reset();
                    contactFormMessage.style.display = 'none';
                }, 3000);
            }, 1500);
        });
    }

    // ===================================
    // Newsletter Form Handling
    // ===================================
    const newsletterForms = document.querySelectorAll('.newsletter-form');

    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            // Simulate subscription
            alert('شكراً لاشتراكك! سنرسل لك آخر المقالات والنصائح على: ' + email);
            this.reset();
        });
    });

    // ===================================
    // Image Lazy Loading
    // ===================================
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        imageObserver.observe(img);
    });

    // ===================================
    // Gallery Lightbox (Simple Implementation)
    // ===================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').src;
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <span class="lightbox-close">&times;</span>
                    <img src="${imgSrc}" alt="Gallery Image">
                </div>
            `;
            document.body.appendChild(lightbox);
            
            setTimeout(() => lightbox.classList.add('active'), 10);
            
            lightbox.querySelector('.lightbox-close').addEventListener('click', function() {
                lightbox.classList.remove('active');
                setTimeout(() => lightbox.remove(), 300);
            });
            
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox) {
                    lightbox.classList.remove('active');
                    setTimeout(() => lightbox.remove(), 300);
                }
            });
        });
    });

    // ===================================
    // Form Validation Helpers
    // ===================================
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    
    phoneInputs.forEach(input => {
        input.addEventListener('input', function() {
            // Remove non-numeric characters
            this.value = this.value.replace(/[^0-9+]/g, '');
        });
    });

    // ===================================
    // Animate on Scroll
    // ===================================
    const animateElements = document.querySelectorAll('.service-card, .feature-item, .team-member, .blog-card');
    
    const scrollObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        scrollObserver.observe(element);
    });

    // ===================================
    // Print Current Year in Footer
    // ===================================
    const yearElements = document.querySelectorAll('.current-year');
    const currentYear = new Date().getFullYear();
    yearElements.forEach(element => {
        element.textContent = currentYear;
    });

    // ===================================
    // Service Type Selection Helper
    // ===================================
    const serviceLinks = document.querySelectorAll('.service-link');
    
    serviceLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const serviceType = this.getAttribute('href').split('#')[1];
            localStorage.setItem('selectedService', serviceType);
        });
    });

    // Pre-fill service type in appointment form if coming from services page
    const serviceTypeSelect = document.getElementById('serviceType');
    if (serviceTypeSelect) {
        const selectedService = localStorage.getItem('selectedService');
        if (selectedService) {
            serviceTypeSelect.value = selectedService;
            localStorage.removeItem('selectedService');
        }
    }

    // ===================================
    // Accessibility Improvements
    // ===================================
    // Skip to main content
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    document.body.insertBefore(skipLink, document.body.firstChild);

    // Add aria-labels to interactive elements without text
    document.querySelectorAll('button:not([aria-label]), a:not([aria-label])').forEach(element => {
        if (!element.textContent.trim() && element.querySelector('i')) {
            const iconClass = element.querySelector('i').className;
            if (iconClass.includes('facebook')) element.setAttribute('aria-label', 'Facebook');
            if (iconClass.includes('twitter')) element.setAttribute('aria-label', 'Twitter');
            if (iconClass.includes('instagram')) element.setAttribute('aria-label', 'Instagram');
            if (iconClass.includes('linkedin')) element.setAttribute('aria-label', 'LinkedIn');
            if (iconClass.includes('whatsapp')) element.setAttribute('aria-label', 'WhatsApp');
        }
    });

    console.log('✅ Physiotherapy Clinic Website Initialized Successfully!');
});

// ===================================
// Handle Page Load Performance
// ===================================
window.addEventListener('load', function() {
    // Remove loading class if exists
    document.body.classList.remove('loading');
    
    // Log performance metrics
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⚡ Page Load Time: ${pageLoadTime}ms`);
    }
});
