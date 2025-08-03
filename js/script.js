// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAOS();
    initializeTheme();
    initializeNavigation();
    initializeCursor();
    initializePreloader();
    initializeScrollProgress();
    initializePortfolio();
    initializeTestimonials();
    initializeContactForm();
    initializeSkillBars();
    initializeGSAP();
    initializeParallax();
    initializeSmoothScroll();
});

// Initialize AOS (Animate On Scroll)
function initializeAOS() {
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out-cubic',
        once: true,
        offset: 100,
        delay: 100
    });
}

// Theme Management
function initializeTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check for saved theme preference or default to 'light'
    const currentTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', currentTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Add transition for smooth theme change
        body.style.transition = 'background-color 0.4s ease, color 0.4s ease';
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Animate theme toggle button
        themeToggle.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            themeToggle.style.transform = '';
        }, 400);
    });
    
    // Auto-detect user's preferred color scheme
    if (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        body.setAttribute('data-theme', 'dark');
    }
}

// Navigation Management
function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    
    // Navbar scroll effect
    let lastScrollY = 0;
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            navbar.classList.add('scrolled');
            
            // Hide navbar when scrolling down, show when scrolling up
            if (currentScrollY > lastScrollY && currentScrollY > 500) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });
    
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenuOverlay.classList.toggle('active');
        document.body.style.overflow = mobileMenuOverlay.classList.contains('active') ? 'hidden' : '';
        
        // Animate mobile menu items
        if (mobileMenuOverlay.classList.contains('active')) {
            const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
            mobileNavLinks.forEach((link, index) => {
                setTimeout(() => {
                    link.style.animation = 'slideInUp 0.5s ease forwards';
                }, index * 100);
            });
        }
    });
    
    // Close mobile menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
                
                // Close mobile menu
                hamburger.classList.remove('active');
                mobileMenuOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Close mobile menu when clicking outside
    mobileMenuOverlay.addEventListener('click', (e) => {
        if (e.target === mobileMenuOverlay) {
            hamburger.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Active nav link highlighting
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
                if (navLink) navLink.classList.add('active');
            }
        });
    });
}

// Custom Cursor
function initializeCursor() {
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (!cursor || !cursorFollower || window.innerWidth <= 768) return;
    
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.transform = `translate(${mouseX - 10}px, ${mouseY - 10}px)`;
    });
    
    // Smooth follower animation
    function animateFollower() {
        const speed = 0.1;
        
        followerX += (mouseX - followerX) * speed;
        followerY += (mouseY - followerY) * speed;
        
        cursorFollower.style.transform = `translate(${followerX - 20}px, ${followerY - 20}px)`;
        
        requestAnimationFrame(animateFollower);
    }
    animateFollower();
    
    // Cursor interactions
    const interactiveElements = document.querySelectorAll('a, button, .portfolio-item, .service-card, .testimonial-card, .skill-item');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform += ' scale(1.5)';
            cursorFollower.style.transform += ' scale(1.2)';
            cursor.style.backgroundColor = 'var(--accent-primary)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.style.transform = cursor.style.transform.replace(' scale(1.5)', '');
            cursorFollower.style.transform = cursorFollower.style.transform.replace(' scale(1.2)', '');
            cursor.style.backgroundColor = 'var(--accent-primary)';
        });
    });
    
    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        cursorFollower.style.opacity = '0';
    });
    
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        cursorFollower.style.opacity = '0.5';
    });
}

// Preloader
function initializePreloader() {
    const preloader = document.querySelector('.preloader');
    const loadingProgress = document.querySelector('.loading-progress');
    
    if (!preloader) return;
    
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
            
            setTimeout(() => {
                preloader.classList.add('hidden');
                document.body.style.overflow = '';
                
                // Initialize animations after preloader
                setTimeout(() => {
                    AOS.refresh();
                    initializeHeroAnimations();
                }, 500);
            }, 500);
        }
        
        loadingProgress.style.width = progress + '%';
    }, 200);
    
    // Hide preloader after maximum time
    setTimeout(() => {
        if (!preloader.classList.contains('hidden')) {
            preloader.classList.add('hidden');
            document.body.style.overflow = '';
            clearInterval(progressInterval);
        }
    }, 4000);
}

// Scroll Progress Bar
function initializeScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress');
    
    if (!progressBar) return;
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = Math.min(scrolled, 100) + '%';
    });
}

// Portfolio Filtering
function initializePortfolio() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const viewProjectButtons = document.querySelectorAll('.view-project');
    const modal = document.getElementById('project-modal');
    const modalClose = document.querySelector('.modal-close');
    
    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter items with animation
            portfolioItems.forEach((item, index) => {
                const category = item.getAttribute('data-category');
                
                setTimeout(() => {
                    if (filter === 'all' || category === filter) {
                        item.classList.remove('hidden');
                        item.style.animation = 'fadeInUp 0.6s ease forwards';
                    } else {
                        item.classList.add('hidden');
                    }
                }, index * 100);
            });
            
            // Refresh AOS
            setTimeout(() => {
                AOS.refresh();
            }, 600);
        });
    });
    
    // Project modal data
    const projectData = {
        1: {
            title: 'E-commerce Dashboard',
            category: 'UI/UX Design',
            description: 'A comprehensive dashboard design for an e-commerce platform featuring advanced analytics, inventory management, and user-friendly interface. The design focuses on data visualization and streamlined workflows for administrators.',
            client: 'TechCommerce Inc.',
            duration: '3 weeks',
            tools: 'Figma, Adobe XD, Principle',
            liveUrl: '#',
            caseStudyUrl: '#'
        },
        2: {
            title: 'TechStart Brand Identity',
            category: 'Branding',
            description: 'Complete brand identity design for a technology startup, including logo design, color palette, typography system, and comprehensive brand guidelines. The brand reflects innovation and trustworthiness.',
            client: 'TechStart Ltd.',
            duration: '2 weeks',
            tools: 'Illustrator, Photoshop, InDesign',
            liveUrl: '#',
            caseStudyUrl: '#'
        },
        3: {
            title: 'Creative Agency Website',
            category: 'Web Design',
            description: 'Modern, responsive website design for a creative agency with focus on portfolio showcase and client engagement. Features smooth animations and interactive elements.',
            client: 'Creative Studio',
            duration: '4 weeks',
            tools: 'Figma, Sketch, Webflow',
            liveUrl: '#',
            caseStudyUrl: '#'
        },
        4: {
            title: 'Fitness App Design',
            category: 'Mobile App',
            description: 'Mobile application design for fitness tracking with workout plans, progress monitoring, and social features. Designed for both iOS and Android platforms.',
            client: 'FitLife Technologies',
            duration: '5 weeks',
            tools: 'Figma, Principle, ProtoPie',
            liveUrl: '#',
            caseStudyUrl: '#'
        },
        5: {
            title: 'Banking App Interface',
            category: 'UI/UX Design',
            description: 'Secure and intuitive banking application interface with advanced financial management features. Focused on security, accessibility, and user experience.',
            client: 'SecureBank',
            duration: '6 weeks',
            tools: 'Figma, Adobe XD, InVision',
            liveUrl: '#',
            caseStudyUrl: '#'
        },
        6: {
            title: 'Restaurant Brand Package',
            category: 'Branding',
            description: 'Complete branding package for a premium restaurant including logo, menu design, marketing materials, and brand guidelines. Captures the elegant dining experience.',
            client: 'Gourmet Bistro',
            duration: '3 weeks',
            tools: 'Illustrator, Photoshop, InDesign',
            liveUrl: '#',
            caseStudyUrl: '#'
        }
    };
    
    // View project modal
    viewProjectButtons.forEach(button => {
        button.addEventListener('click', () => {
            const projectId = button.getAttribute('data-project');
            const project = projectData[projectId];
            
            if (project && modal) {
                // Update modal content
                modal.querySelector('.modal-title').textContent = project.title;
                modal.querySelector('.modal-category').textContent = project.category;
                modal.querySelector('.modal-description p').textContent = project.description;
                modal.querySelector('.detail-item:nth-child(1) .detail-value').textContent = project.client;
                modal.querySelector('.detail-item:nth-child(2) .detail-value').textContent = project.duration;
                modal.querySelector('.detail-item:nth-child(3) .detail-value').textContent = project.tools;
                
                // Update action buttons
                const liveBtn = modal.querySelector('.modal-actions .btn-primary');
                const caseStudyBtn = modal.querySelector('.modal-actions .btn-secondary');
                
                if (liveBtn) liveBtn.href = project.liveUrl;
                if (caseStudyBtn) caseStudyBtn.href = project.caseStudyUrl;
                
                // Show modal with animation
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
}

// Testimonials Slider
function initializeTestimonials() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const navDots = document.querySelectorAll('.nav-dot');
    let currentSlide = 0;
    let autoPlayInterval;
    
    function showSlide(index) {
        testimonialCards.forEach((card, i) => {
            card.classList.toggle('active', i === index);
        });
        
        navDots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % testimonialCards.length;
        showSlide(currentSlide);
    }
    
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 5000);
    }
    
    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }
    
    // Manual navigation
    navDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            stopAutoPlay();
            startAutoPlay(); // Restart auto-play
        });
    });
    
    // Pause on hover
    const testimonialsSection = document.querySelector('.testimonials');
    if (testimonialsSection) {
        testimonialsSection.addEventListener('mouseenter', stopAutoPlay);
        testimonialsSection.addEventListener('mouseleave', startAutoPlay);
    }
    
    // Start auto-play
    startAutoPlay();
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (testimonialsSection && isElementInViewport(testimonialsSection)) {
            if (e.key === 'ArrowLeft') {
                currentSlide = currentSlide > 0 ? currentSlide - 1 : testimonialCards.length - 1;
                showSlide(currentSlide);
                stopAutoPlay();
                startAutoPlay();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
                stopAutoPlay();
                startAutoPlay();
            }
        }
    });
}

// Contact Form
function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    const submitBtn = contactForm.querySelector('.submit-btn');
    const formInputs = contactForm.querySelectorAll('input, textarea');
    
    // Form validation
    function validateForm() {
        let isValid = true;
        
        formInputs.forEach(input => {
            const value = input.value.trim();
            const formGroup = input.parentElement;
            
            // Remove existing error
            const existingError = formGroup.querySelector('.error-message');
            if (existingError) existingError.remove();
            
            // Validate based on input type
            if (input.hasAttribute('required') && !value) {
                showFieldError(formGroup, 'This field is required');
                isValid = false;
            } else if (input.type === 'email' && value && !isValidEmail(value)) {
                showFieldError(formGroup, 'Please enter a valid email address');
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    function showFieldError(formGroup, message) {
        const errorElement = document.createElement('span');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        errorElement.style.color = '#ef4444';
        errorElement.style.fontSize = '0.8rem';
        errorElement.style.marginTop = '0.5rem';
        errorElement.style.display = 'block';
        formGroup.appendChild(errorElement);
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Real-time validation
    formInputs.forEach(input => {
        input.addEventListener('blur', () => {
            const formGroup = input.parentElement;
            const existingError = formGroup.querySelector('.error-message');
            if (existingError) existingError.remove();
            
            const value = input.value.trim();
            if (input.hasAttribute('required') && !value) {
                showFieldError(formGroup, 'This field is required');
            } else if (input.type === 'email' && value && !isValidEmail(value)) {
                showFieldError(formGroup, 'Please enter a valid email address');
            }
        });
        
        input.addEventListener('input', () => {
            const formGroup = input.parentElement;
            const existingError = formGroup.querySelector('.error-message');
            if (existingError && input.value.trim()) {
                existingError.remove();
            }
        });
    });
    
    // Form submission
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        if (!validateForm()) return;
        
        // Add loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        try {
            // Simulate form submission (replace with actual API call)
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Show success message
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            contactForm.reset();
            
            // Reset form labels
            formInputs.forEach(input => {
                const label = input.nextElementSibling;
                if (label) {
                    label.style.top = '1rem';
                    label.style.fontSize = '1rem';
                    label.style.color = 'var(--text-muted)';
                }
            });
            
        } catch (error) {
            showNotification('Error sending message. Please try again later.', 'error');
        } finally {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '12px',
        color: 'white',
        fontSize: '0.9rem',
        fontWeight: '500',
        zIndex: '10000',
        transform: 'translateX(100%)',
        transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        backgroundColor: type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
        backdropFilter: 'blur(10px)',
        maxWidth: '400px'
    });
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Skill Bars Animation
function initializeSkillBars() {
    const skillBars = document.querySelectorAll('.progress-bar');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const progress = progressBar.getAttribute('data-progress');
                
                // Animate progress bar
                setTimeout(() => {
                    progressBar.style.width = progress + '%';
                }, 500);
                
                observer.unobserve(progressBar);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => observer.observe(bar));
}

// GSAP Animations
function initializeGSAP() {
    if (typeof gsap === 'undefined') return;
    
    // Register ScrollTrigger plugin
    if (typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        
        // Parallax effect for hero background orbs
        gsap.to('.orb-1', {
            y: -100,
            rotation: 180,
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });
        
        gsap.to('.orb-2', {
            y: -150,
            rotation: -180,
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });
        
        gsap.to('.orb-3', {
            y: -80,
            rotation: 90,
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });
        
        // Section animations
        gsap.utils.toArray('section').forEach(section => {
            gsap.fromTo(section, 
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 80%',
                        end: 'bottom 20%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });
    }
}

// Initialize Hero Animations
function initializeHeroAnimations() {
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach((card, index) => {
        // Floating animation
        setInterval(() => {
            const randomY = Math.random() * 20 - 10;
            const randomX = Math.random() * 10 - 5;
            card.style.transform = `translate(${randomX}px, ${randomY}px)`;
        }, 2000 + index * 500);
    });
    
    // Hero mockup animation
    const mockupScreen = document.querySelector('.mockup-screen');
    if (mockupScreen) {
        setInterval(() => {
            mockupScreen.style.opacity = '0.7';
            setTimeout(() => {
                mockupScreen.style.opacity = '1';
            }, 1000);
        }, 3000);
    }
}

// Parallax Effect
function initializeParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Parallax for hero background
        const heroBackground = document.querySelector('.hero-background');
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${rate}px)`;
        }
        
        // Parallax for floating elements
        const floatingElements = document.querySelectorAll('.floating-card');
        floatingElements.forEach((element, index) => {
            const speed = 0.2 + (index * 0.1);
            element.style.transform += ` translateY(${scrolled * speed}px)`;
        });
    });
}

// Smooth Scroll (Alternative to browser smooth scroll)
function initializeSmoothScroll() {
    // Only if Lenis is available (optional smooth scroll library)
    if (typeof Lenis !== 'undefined') {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smooth: true
        });
        
        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        
        requestAnimationFrame(raf);
    }
}

// Utility Functions
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Performance Optimization
const debouncedResize = debounce(() => {
    AOS.refresh();
}, 250);

window.addEventListener('resize', debouncedResize);

// Intersection Observer for performance
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            animationObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.service-card, .portfolio-item, .testimonial-card').forEach(el => {
    animationObserver.observe(el);
});

// Add additional CSS animations via JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .animate {
        animation: fadeInUp 0.6s ease forwards;
    }
`;
document.head.appendChild(style);

// Console message for developers
console.log(`
    🎨 Portfolio Website Loaded Successfully!
    
    Designer: Alex Morgan
    Built with: HTML5, CSS3, JavaScript, AOS, GSAP
    
    Features:
    ✓ Responsive Design
    ✓ Dark/Light Mode
    ✓ Smooth Animations
    ✓ Interactive Portfolio
    ✓ Contact Form
    ✓ Performance Optimized
    
    For any inquiries, contact: alex@example.com
`);

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.message, 'at', e.filename, ':', e.lineno);
});

// Unhandled promise rejection handling
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled Promise Rejection:', e.reason);
});
