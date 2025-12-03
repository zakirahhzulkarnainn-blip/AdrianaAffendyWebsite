// project-stats-animation.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('Project Stats Animation JS loaded');
    
    // Function to animate counting numbers
    function animateCount(element, target, duration = 1500) {
        const start = 0;
        const increment = target / (duration / 16); // 60fps
        
        let current = start;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }
    
    // Animate project stats when they come into view
    const statsSection = document.querySelector('.project-stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add animation class
                    statsSection.classList.add('animated');
                    
                    // Animate each stat number
                    const stats = document.querySelectorAll('.stat-animated .number');
                    stats.forEach(stat => {
                        const target = parseInt(stat.getAttribute('data-target'));
                        animateCount(stat, target);
                    });
                    
                    // Add visual effects
                    const statItems = document.querySelectorAll('.stat-animated');
                    statItems.forEach((item, index) => {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';
                        
                        setTimeout(() => {
                            item.style.transition = 'all 0.6s ease';
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, index * 200);
                    });
                    
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }
    
    // Add hover effects to stats
    const statElements = document.querySelectorAll('.stat-animated');
    statElements.forEach(stat => {
        stat.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        });
        
        stat.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .animated-stats {
            opacity: 1;
            transition: opacity 0.3s ease;
        }
        
        .stat-animated {
            transition: all 0.3s ease;
            padding: 1.5rem;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.9);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
        }
        
        .stat-animated:hover {
            background: rgba(102, 126, 234, 0.05);
        }
        
        .stat-animated .number {
            font-size: 2.5rem;
            font-weight: 700;
            display: block;
            margin-bottom: 0.5rem;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .stat-animated .label {
            font-size: 0.95rem;
            color: #666;
            font-weight: 500;
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        .stat-animated.animated .number {
            animation: pulse 1s ease;
        }
    `;
    document.head.appendChild(style);
});
// Add to the beginning of each JS file
'use strict';

// Add try-catch blocks
try {
    // Your code here
} catch (error) {
    console.error('Error in [filename]:', error);
}