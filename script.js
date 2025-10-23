// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // CTA Button - Scroll to Projects
    const ctaButton = document.getElementById('cta-button');
    ctaButton.addEventListener('click', function() {
        // Add visual feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);

        // Smooth scroll to projects section
        const projectsSection = document.getElementById('projects');
        projectsSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });

        // Show notification
        showNotification('Loading featured projects...');
    });

    // Contact Button Click Event
    const contactButton = document.getElementById('contact-button');
    contactButton.addEventListener('click', function() {
        // Add visual feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);

        // Show custom alert
        showNotification('Thank you for your interest! A contact form would be integrated here.');
        
        // Log to console for demonstration
        console.log('Contact button clicked - Form submission would occur here');
    });

    // Project Details Buttons
    const detailsButtons = document.querySelectorAll('.details-btn');
    const modal = document.getElementById('project-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    
    // Project details data
    const projectDetails = {
        '1': {
            title: 'Interstate 75 Connector Bridge - Full Details',
            description: `
                <strong>Project Overview:</strong><br>
                The Interstate 75 Connector Bridge is a state-of-the-art infrastructure project completed in 2023. 
                This multi-level interchange revolutionized traffic flow in the Atlanta metropolitan area.<br><br>
                
                <strong>Key Features:</strong><br>
                • Three major bridge structures spanning 1.2 miles<br>
                • Advanced traffic management systems<br>
                • LED lighting for enhanced safety<br>
                • Seismic-resistant design<br>
                • 40% improvement in traffic flow<br><br>
                
                <strong>Technical Specifications:</strong><br>
                • Budget: $85 Million<br>
                • Duration: 24 months<br>
                • Daily Capacity: 150,000 vehicles<br>
                • Engineering Team: 45 professionals<br><br>
                
                <strong>Awards:</strong> Excellence in Highway Design 2023
            `
        },
        '2': {
            title: 'Pacific Coast Highway Expansion - Full Details',
            description: `
                <strong>Project Overview:</strong><br>
                The Pacific Coast Highway Expansion project balanced infrastructure needs with environmental 
                preservation along California's stunning coastline.<br><br>
                
                <strong>Key Features:</strong><br>
                • 15-mile corridor expansion<br>
                • Wildlife crossing bridges<br>
                • Advanced erosion control systems<br>
                • Scenic overlook preservation<br>
                • Native vegetation restoration<br><br>
                
                <strong>Technical Specifications:</strong><br>
                • Budget: $120 Million<br>
                • Duration: 30 months<br>
                • Lane Configuration: 6 lanes<br>
                • Environmental Certifications: LEED Gold<br><br>
                
                <strong>Awards:</strong> Sustainable Infrastructure Award 2022
            `
        },
        '3': {
            title: 'Metro Denver Bypass System - Full Details',
            description: `
                <strong>Project Overview:</strong><br>
                The Metro Denver Bypass System introduced cutting-edge traffic management technology 
                to reduce urban congestion and improve air quality.<br><br>
                
                <strong>Key Features:</strong><br>
                • 8.5-mile bypass route<br>
                • 5 innovative interchanges<br>
                • Smart traffic signals<br>
                • Real-time traffic monitoring<br>
                • 35% reduction in downtown congestion<br><br>
                
                <strong>Technical Specifications:</strong><br>
                • Budget: $95 Million<br>
                • Duration: 28 months<br>
                • Daily Traffic: 120,000 vehicles<br>
                • Air Quality Improvement: 15%<br><br>
                
                <strong>Awards:</strong> Innovation in Transportation 2024
            `
        }
    };

    // Add click event to each details button
    detailsButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent event bubbling
            const projectId = this.getAttribute('data-project');
            openModal(projectId);
        });
    });

    // Function to open modal with project details
    function openModal(projectId) {
        const project = projectDetails[projectId];
        if (project) {
            document.getElementById('modal-title').textContent = project.title;
            document.getElementById('modal-description').innerHTML = project.description;
            modal.style.display = 'block';
            
            // Prevent body scroll when modal is open
            document.body.style.overflow = 'hidden';
        }
    }

    // Close modal when X is clicked
    closeModalBtn.addEventListener('click', function() {
        closeModal();
    });

    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });

    // Function to close modal
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Notification system
    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: #2ecc71;
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            z-index: 3000;
            animation: slideInRight 0.3s ease-out;
            font-weight: 600;
        `;

        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Add scroll animation for project cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'all 0.6s ease-out';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        observer.observe(card);
    });

    // Add counter animation for stats
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        const updateCounter = () => {
            start += increment;
            if (start < target) {
                element.textContent = Math.ceil(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };
        
        updateCounter();
    }

    // Console welcome message
    console.log('%c🏗️ Rob Codes Portfolio', 'font-size: 20px; font-weight: bold; color: #3498db;');
    console.log('%cBuilding Tomorrow\'s Infrastructure', 'font-size: 14px; color: #2c3e50;');
    console.log('%cInteractive features loaded successfully!', 'font-size: 12px; color: #27ae60;');
});
