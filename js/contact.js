// Enhanced Contact Form Functionality
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    const charCounter = document.getElementById('char-counter');
    const messageTextarea = document.getElementById('message');
    
    // Character counter for message
    if (messageTextarea && charCounter) {
        messageTextarea.addEventListener('input', function() {
            const count = this.value.length;
            charCounter.textContent = count;
            
            if (count > 450) {
                charCounter.classList.add('warning');
            } else {
                charCounter.classList.remove('warning');
            }
        });
    }
    
    // FAQ functionality
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
    
    // Form validation and submission
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                submitForm();
            }
        });
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input[required], textarea[required]');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
    }
    
    // Social link animations
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Form validation functions
function validateForm() {
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const feedback = field.parentElement.querySelector('.form-feedback');
    
    // Clear previous feedback
    feedback.textContent = '';
    field.classList.remove('error');
    
    // Required field validation
    if (!value) {
        field.classList.add('error');
        feedback.textContent = 'This field is required';
        return false;
    }
    
    // Email validation
    if (field.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            field.classList.add('error');
            feedback.textContent = 'Please enter a valid email address';
            return false;
        }
    }
    
    // Message length validation
    if (field.id === 'message' && value.length < 10) {
        field.classList.add('error');
        feedback.textContent = 'Message should be at least 10 characters long';
        return false;
    }
    
    return true;
}

function clearFieldError(field) {
    const feedback = field.parentElement.querySelector('.form-feedback');
    feedback.textContent = '';
    field.classList.remove('error');
}

// Form submission
function submitForm() {
    const form = document.getElementById('contactForm');
    const submitBtn = form.querySelector('.submit-btn');
    const formData = new FormData(form);
    
    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    // Simulate API call (replace with actual form submission)
    setTimeout(() => {
        // Hide form and show success message
        form.style.display = 'none';
        document.getElementById('success-message').classList.add('active');
        
        // Reset button state
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        
        // Log form data (in real scenario, send to server)
        const formObject = {};
        formData.forEach((value, key) => {
            formObject[key] = value;
        });
        console.log('Form submitted:', formObject);
        
    }, 2000);
}

// Reset form function
function resetForm() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('success-message');
    
    // Reset form
    form.reset();
    form.style.display = 'block';
    successMessage.classList.remove('active');
    
    // Reset character counter
    const charCounter = document.getElementById('char-counter');
    if (charCounter) {
        charCounter.textContent = '0';
        charCounter.classList.remove('warning');
    }
    
    // Clear any validation errors
    const errorFields = form.querySelectorAll('.error');
    errorFields.forEach(field => {
        field.classList.remove('error');
    });
    
    const feedbacks = form.querySelectorAll('.form-feedback');
    feedbacks.forEach(feedback => {
        feedback.textContent = '';
    });
}

// Add smooth scrolling for anchor links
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