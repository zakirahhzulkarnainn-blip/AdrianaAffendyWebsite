// skills-animation.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('Skills Animation JS loaded');
    
    // Check if we're on the about page (has skills section)
    const skillsSection = document.getElementById('skills');
    if (!skillsSection) return;
    
    // Create animation for skill tags
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach((tag, index) => {
        tag.style.opacity = '0';
        tag.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            tag.style.transition = 'all 0.5s ease';
            tag.style.opacity = '1';
            tag.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // Create animated progress bars for skills (optional)
    const skillCategories = document.querySelectorAll('.skill-category-card');
    skillCategories.forEach(category => {
        category.style.opacity = '0';
        category.style.transform = 'translateX(-20px)';
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                    entry.target.style.transition = 'all 0.6s ease';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(category);
    });
});
// Add to the beginning of each JS file
'use strict';

// Add try-catch blocks
try {
    // Your code here
} catch (error) {
    console.error('Error in [filename]:', error);
}