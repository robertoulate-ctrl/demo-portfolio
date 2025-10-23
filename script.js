// Interactive Portfolio Features

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// CTA Button - Scroll to Projects
const ctaButton = document.getElementById('ctaButton');
if (ctaButton) {
    ctaButton.addEventListener('click', function() {
        const projectsSection = document.getElementById('projects');
        if (projectsSection) {
            projectsSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Add a visual feedback animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        }
    });
}

// Contact Button - Show alert (can be replaced with form)
const contactButton = document.getElementById('contactButton');
if (contactButton) {
    contactButton.addEventListener('click', function() {
        // Visual feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
        
        // Show custom alert
        showNotification('Thanks for your interest! Contact form coming soon.', 'success');
    });
}

// Project Modal Functionality
const modal = document.getElementById('projectModal');
const closeModal = document.querySelector('.close');
const projectButtons = document.querySelectorAll('.project-button');

// Project details data
const projectDetails = {
    '1': {
        title: 'Metropolitan Highway Crossing - Deep Dive',
        description: 'This innovative infrastructure project revolutionizes urban transportation through advanced engineering. The multi-level highway crossing features state-of-the-art IoT sensors for real-time traffic monitoring, AI-powered traffic flow optimization, and predictive maintenance systems. The design reduces congestion by 35% and improves safety ratings by 50%. Key achievements include: implementation of smart lighting systems that adapt to traffic density, integration with city-wide traffic management platforms, and development of a mobile app for real-time traffic updates. The project received the Infrastructure Excellence Award 2024.'
    },
    '2': {
        title: 'Smart Highway Management System - Technical Overview',
        description: 'A comprehensive platform that leverages machine learning and big data analytics to transform highway management. The system processes over 1 million data points per hour from various sensors and cameras to predict traffic patterns up to 2 hours in advance. Features include: automated incident detection and response, dynamic speed limit adjustments based on weather and traffic conditions, integration with emergency services for faster response times, and a public API for third-party developers. The platform has reduced average commute times by 25% and improved highway capacity utilization by 40%.'
    },
    '3': {
        title: 'Eco-Friendly Highway Network - Sustainability Report',
        description: 'A groundbreaking project that sets new standards for sustainable infrastructure development. The highway network incorporates solar panels along the entire stretch, generating 2.5 MW of clean energy annually. Rainwater harvesting systems collect and filter water for maintenance use, reducing water consumption by 60%. The project uses recycled materials for 45% of construction needs and employs noise-reduction technology that decreases sound pollution by 40%. Wildlife corridors were integrated into the design, maintaining local ecosystem connectivity. This project demonstrates that infrastructure can coexist harmoniously with nature while meeting modern transportation needs.'
    }
};

// Add click event to all project buttons
projectButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const projectId = this.getAttribute('data-project');
        const project = projectDetails[projectId];
        
        if (project) {
            document.getElementById('modalTitle').textContent = project.title;
            document.getElementById('modalDescription').textContent = project.description;
            modal.style.display = 'block';
            
            // Add animation to button
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        }
    });
});

// Close modal when clicking X
if (closeModal) {
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
    }
});

// Scroll Animation for Elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe project cards for scroll animations
document.querySelectorAll('.project-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Skill tag animation on hover
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#1e40af';
    });
    
    tag.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '#2563eb';
    });
});

// Custom notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Style the notification
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '15px 25px';
    notification.style.borderRadius = '8px';
    notification.style.color = 'white';
    notification.style.fontWeight = '600';
    notification.style.zIndex = '9999';
    notification.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    notification.style.animation = 'slideInRight 0.3s ease';
    
    // Set color based on type
    if (type === 'success') {
        notification.style.backgroundColor = '#10b981';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#ef4444';
    } else {
        notification.style.backgroundColor = '#3b82f6';
    }
    
    // Add to document
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add notification animations to stylesheet dynamically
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

// Active navigation highlight on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = '#2563eb';
        }
    });
});

// Log welcome message
console.log('%c Welcome to Rob Codes Portfolio! ', 'background: #667eea; color: white; font-size: 20px; padding: 10px;');
console.log('%c Built with ❤️ using vanilla JavaScript ', 'color: #764ba2; font-size: 14px;');
