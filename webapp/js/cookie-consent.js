// cookie-consent.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('Cookie Consent JS loaded');
    
    // Only show if not already accepted
    if (!localStorage.getItem('cookieConsent')) {
        setTimeout(() => {
            createCookieConsent();
        }, 2000);
    }
    
    function createCookieConsent() {
        const consentDiv = document.createElement('div');
        consentDiv.id = 'cookie-consent';
        consentDiv.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 20px;
            right: 20px;
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.15);
            z-index: 1000;
            max-width: 500px;
            margin: 0 auto;
        `;
        
        consentDiv.innerHTML = `
            <p style="margin-bottom: 15px; color: #333;">
                This website uses cookies to enhance your experience. 
                By continuing to browse, you agree to our use of cookies.
            </p>
            <button id="accept-cookies" style="
                background: #667eea;
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 5px;
                cursor: pointer;
                font-weight: 600;
            ">Accept</button>
            <button id="decline-cookies" style="
                background: transparent;
                color: #666;
                border: 1px solid #ddd;
                padding: 10px 20px;
                border-radius: 5px;
                cursor: pointer;
                margin-left: 10px;
            ">Decline</button>
        `;
        
        document.body.appendChild(consentDiv);
        
        // Add event listeners
        document.getElementById('accept-cookies').addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'accepted');
            consentDiv.style.display = 'none';
        });
        
        document.getElementById('decline-cookies').addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'declined');
            consentDiv.style.display = 'none';
        });
    }
});// Add to the beginning of each JS file
'use strict';

// Add try-catch blocks
try {
    // Your code here
} catch (error) {
    console.error('Error in [filename]:', error);
}