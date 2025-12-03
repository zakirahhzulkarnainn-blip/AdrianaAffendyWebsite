// Enhanced Main JavaScript with Animations

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Add scroll effect to header
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.15)';
        header.style.padding = '15px 0';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.1)';
        header.style.padding = '20px 0';
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Only apply smooth scrolling for same-page anchors
        if (this.getAttribute('href').startsWith('#') && 
            this.pathname === window.location.pathname) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                window.scrollTo({
                    top: targetElement.offsetTop - headerHeight - 20,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Add staggered animation for skill items
            if (entry.target.classList.contains('skill-item')) {
                const items = entry.target.parentElement.children;
                Array.from(items).forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.fade-in').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add fade-in class to main content sections
document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in');
});

// Skill items animation
document.querySelectorAll('.skill-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

// Project cards animation
document.querySelectorAll('.project-preview, .skill-category').forEach(card => {
    card.classList.add('fade-in');
});

// Particle background for hero section
function createParticles() {
    const heroSection = document.getElementById('home');
    if (!heroSection) return;
    
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    heroSection.appendChild(particlesContainer);
    
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 60 + 10;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const delay = Math.random() * 20;
        const duration = Math.random() * 30 + 20;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.opacity = Math.random() * 0.2 + 0.1;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        
        particlesContainer.appendChild(particle);
    }
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Create particles
    createParticles();
    
    // Add hover effects to cards
    document.querySelectorAll('.project-preview, .skill-category, .contact-item').forEach(card => {
        card.classList.add('hover-lift');
    });
    
    // Add shine effect to buttons
    document.querySelectorAll('.btn').forEach(btn => {
        btn.classList.add('shine-effect');
    });
    
    // Add loading animation to images
    document.querySelectorAll('.profile-img, .project-img-large').forEach(img => {
        img.style.opacity = '0';
        setTimeout(() => {
            img.style.transition = 'opacity 0.8s ease';
            img.style.opacity = '1';
        }, 300);
    });
});

// Form validation helper function
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Enhanced notification system
function showNotification(message, type = 'success') {
    // Remove existing notifications
    document.querySelectorAll('.notification').forEach(notif => notif.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 400);
    }, 5000);
}
// Enhanced animations for About page
function initAboutPageAnimations() {
    // Animate skill bars when they come into view
    const skillBars = document.querySelectorAll('.skill-progress');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                skillBar.style.width = skillBar.style.width; // Trigger animation
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => observer.observe(bar));

    // Animate stats counting
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current) + (stat.textContent.includes('+') ? '+' : '');
        }, 50);
    });
}

// Initialize about page animations when on about page
if (window.location.pathname.includes('about.html') || document.querySelector('#about-page')) {
    document.addEventListener('DOMContentLoaded', initAboutPageAnimations);
}
// Enhanced Skills Animation
function initSkillsAnimation() {
    const skillProgresses = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const targetWidth = progressBar.getAttribute('data-width') + '%';
                
                // Reset to 0 for animation
                progressBar.style.width = '0%';
                
                // Animate to target width
                setTimeout(() => {
                    progressBar.style.width = targetWidth;
                    
                    // Add pulse animation to dots
                    const dots = progressBar.querySelector('.skill-dots');
                    if (dots) {
                        dots.style.animation = 'pulse 2s ease-in-out';
                    }
                }, 300);
                
                observer.unobserve(progressBar);
            }
        });
    }, { 
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    });

    skillProgresses.forEach(progress => {
        observer.observe(progress);
    });

    // Add hover effects to skill cards
    const skillCards = document.querySelectorAll('.skill-category-card');
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Fixed Skills Animation
function initSkillsAnimation() {
    const skillProgresses = document.querySelectorAll('.skill-progress');
    
    // First, reset all progress bars to 0
    skillProgresses.forEach(progress => {
        progress.style.width = '0%';
    });
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const targetWidth = progressBar.getAttribute('data-width') + '%';
                
                // Use setTimeout to ensure the element is visible before animation
                setTimeout(() => {
                    progressBar.style.width = targetWidth;
                    
                    // Add animation class
                    progressBar.classList.add('animated');
                    
                    // Animate dots
                    const dots = progressBar.querySelector('.skill-dots');
                    if (dots) {
                        dots.style.animation = 'pulse 2s ease-in-out 3';
                    }
                }, 100);
                
                // Stop observing this element
                observer.unobserve(progressBar);
            }
        });
    }, { 
        threshold: 0.3, // Lower threshold for better detection
        rootMargin: '0px 0px -100px 0px'
    });

    // Observe each skill progress bar
    skillProgresses.forEach(progress => {
        observer.observe(progress);
    });
}


// Add pulse animation for dots
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 0.8; }
    }
`;
document.head.appendChild(style);
// Add to the beginning of each JS file
'use strict';

// Add try-catch blocks
try {
    // Your code here
} catch (error) {
    console.error('Error in [filename]:', error);
}