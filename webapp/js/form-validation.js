// form-validation.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('Form Validation JS loaded');
    
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            let isValid = true;
            
            // Clear previous errors
            document.querySelectorAll('.error-message').forEach(el => el.remove());
            
            // Name validation
            if (!name.trim()) {
                showError('name', 'Name is required');
                isValid = false;
            }
            
            // Email validation
            if (!email.trim()) {
                showError('email', 'Email is required');
                isValid = false;
            } else if (!validateEmail(email)) {
                showError('email', 'Please enter a valid email');
                isValid = false;
            }
            
            // Message validation
            if (!message.trim()) {
                showError('message', 'Message is required');
                isValid = false;
            }
            
            if (isValid) {
                // Show success message
                const successMsg = document.getElementById('success-message');
                if (successMsg) {
                    contactForm.style.display = 'none';
                    successMsg.style.display = 'block';
                }
            }
        });
    }
    
    function showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.fontSize = '0.85rem';
        errorDiv.style.marginTop = '0.25rem';
        errorDiv.textContent = message;
        field.parentNode.appendChild(errorDiv);
    }
    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});// Add to the beginning of each JS file
'use strict';

// Add try-catch blocks
try {
    // Your code here
} catch (error) {
    console.error('Error in [filename]:', error);
}