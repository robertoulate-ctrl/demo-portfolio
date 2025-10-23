// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initHeroButtons();
    initProjectModals();
    initContactForm();
    initScrollEffects();
    initMobileMenu();
});

// Navigation functionality
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Hero section button functionality
function initHeroButtons() {
    const viewProjectsBtn = document.getElementById('viewProjectsBtn');
    const contactBtn = document.getElementById('contactBtn');

    // View Projects button - scroll to projects section
    viewProjectsBtn.addEventListener('click', function() {
        const projectsSection = document.getElementById('projects');
        const offsetTop = projectsSection.offsetTop - 80;
        
        // Add click animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);

        // Scroll to projects
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });

        // Show success message
        showNotification('Scrolling to projects section!', 'success');
    });

    // Contact button - scroll to contact section
    contactBtn.addEventListener('click', function() {
        const contactSection = document.getElementById('contact');
        const offsetTop = contactSection.offsetTop - 80;
        
        // Add click animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);

        // Scroll to contact
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });

        // Show success message
        showNotification('Let\'s get in touch!', 'success');
    });
}

// Project modal functionality
function initProjectModals() {
    const projectBtns = document.querySelectorAll('.project-btn');
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');
    const closeBtn = document.querySelector('.close');

    // Project data
    const projectData = {
        'i95': {
            title: 'Interstate 95 Expansion',
            description: 'A comprehensive digital transformation project for one of America\'s busiest highways.',
            details: [
                'Developed real-time traffic monitoring dashboard',
                'Implemented predictive maintenance algorithms',
                'Created mobile app for construction crew coordination',
                'Integrated with existing DOT systems'
            ],
            technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'IoT Sensors'],
            duration: '18 months',
            team: '12 developers',
            impact: 'Reduced construction delays by 35% and improved traffic flow by 28%'
        },
        'h101': {
            title: 'Highway 101 Smart Bridge',
            description: 'Revolutionary IoT-enabled bridge monitoring system with real-time structural analysis.',
            details: [
                'Deployed 200+ IoT sensors across bridge structure',
                'Built machine learning models for predictive maintenance',
                'Created emergency alert system for structural issues',
                'Developed public dashboard for traffic optimization'
            ],
            technologies: ['Python', 'TensorFlow', 'InfluxDB', 'Grafana', 'Arduino'],
            duration: '24 months',
            team: '8 engineers',
            impact: 'Prevented 3 potential structural failures and saved $2.3M in maintenance costs'
        },
        'r66': {
            title: 'Route 66 Modernization',
            description: 'Historic highway modernization with cutting-edge mobile technology for construction management.',
            details: [
                'Built Progressive Web App for offline functionality',
                'Implemented QR code system for equipment tracking',
                'Created digital daily report system',
                'Integrated GPS tracking for crew safety'
            ],
            technologies: ['React Native', 'Firebase', 'PWA', 'Google Maps API'],
            duration: '12 months',
            team: '6 developers',
            impact: 'Improved reporting efficiency by 60% and enhanced worker safety protocols'
        }
    };

    // Open modal
    projectBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const projectId = this.getAttribute('data-project');
            const project = projectData[projectId];
            
            if (project) {
                modalBody.innerHTML = createModalContent(project);
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
                
                // Add click animation
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            }
        });
    });

    // Close modal
    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    function createModalContent(project) {
        return `
            <h2>${project.title}</h2>
            <p style="margin: 1rem 0; color: #666; font-size: 1.1rem;">${project.description}</p>
            
            <div style="margin: 2rem 0;">
                <h3 style="color: #2c3e50; margin-bottom: 1rem;">Key Features</h3>
                <ul style="list-style: none; padding: 0;">
                    ${project.details.map(detail => `
                        <li style="margin: 0.5rem 0; padding-left: 1.5rem; position: relative;">
                            <span style="position: absolute; left: 0; color: #3498db;">✓</span>
                            ${detail}
                        </li>
                    `).join('')}
                </ul>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin: 2rem 0;">
                <div>
                    <h4 style="color: #2c3e50; margin-bottom: 0.5rem;">Duration</h4>
                    <p style="color: #666;">${project.duration}</p>
                </div>
                <div>
                    <h4 style="color: #2c3e50; margin-bottom: 0.5rem;">Team Size</h4>
                    <p style="color: #666;">${project.team}</p>
                </div>
            </div>

            <div style="margin: 2rem 0;">
                <h4 style="color: #2c3e50; margin-bottom: 1rem;">Technologies Used</h4>
                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                    ${project.technologies.map(tech => `
                        <span style="background: #e3f2fd; color: #1976d2; padding: 0.3rem 0.8rem; border-radius: 15px; font-size: 0.9rem;">${tech}</span>
                    `).join('')}
                </div>
            </div>

            <div style="background: #f8f9fa; padding: 1.5rem; border-radius: 10px; margin: 2rem 0;">
                <h4 style="color: #2c3e50; margin-bottom: 0.5rem;">Project Impact</h4>
                <p style="color: #666; font-style: italic;">${project.impact}</p>
            </div>
        `;
    }
}

// Contact form functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');

        // Validate form
        if (!name || !email || !message) {
            showNotification('Please fill in all fields!', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address!', 'error');
            return;
        }

        // Simulate form submission
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
            // Reset form
            contactForm.reset();
            submitBtn.textContent = 'Send Message';
            submitBtn.disabled = false;
            
            // Show success message
            showNotification(`Thanks ${name}! Your message has been sent successfully. I'll get back to you soon!`, 'success');
        }, 2000);
    });
}

// Scroll effects
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loading');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.project-card, .stat, .contact-item');
    animateElements.forEach(el => observer.observe(el));
}

// Mobile menu functionality
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Animate hamburger bars
        const bars = hamburger.querySelectorAll('.bar');
        if (hamburger.classList.contains('active')) {
            bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Reset hamburger bars
            const bars = hamburger.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        });
    });
}

// Utility functions
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '10px',
        color: 'white',
        fontWeight: '500',
        zIndex: '3000',
        maxWidth: '300px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease'
    });

    // Set background color based on type
    if (type === 'success') {
        notification.style.background = '#27ae60';
    } else if (type === 'error') {
        notification.style.background = '#e74c3c';
    } else {
        notification.style.background = '#3498db';
    }

    // Add to DOM
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Add some fun interactive effects
document.addEventListener('mousemove', function(e) {
    const cursor = document.querySelector('.custom-cursor');
    if (!cursor) {
        const newCursor = document.createElement('div');
        newCursor.className = 'custom-cursor';
        Object.assign(newCursor.style, {
            position: 'fixed',
            width: '20px',
            height: '20px',
            background: 'rgba(52, 152, 219, 0.3)',
            borderRadius: '50%',
            pointerEvents: 'none',
            zIndex: '9999',
            transition: 'transform 0.1s ease'
        });
        document.body.appendChild(newCursor);
    }
    
    const cursorElement = document.querySelector('.custom-cursor');
    cursorElement.style.left = e.clientX - 10 + 'px';
    cursorElement.style.top = e.clientY - 10 + 'px';
});

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // Up Up Down Down Left Right Left Right B A

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.keyCode);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        showNotification('🎉 Konami Code activated! You found the easter egg!', 'success');
        
        // Add some fun effects
        document.body.style.animation = 'rainbow 2s infinite';
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});

// Add rainbow animation for easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);