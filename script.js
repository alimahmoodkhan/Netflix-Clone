// Netflix Project - JavaScript

// ===== Email Form Submission =====
document.addEventListener('DOMContentLoaded', function() {
    // Get all email signup forms
    const emailForms = document.querySelectorAll('.email-singup');
    
    // Add event listeners to all forms
    emailForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            // Validate email format
            if (validateEmail(email)) {
                // Show success message
                alert('Welcome! Check your email to complete registration.');
                emailInput.value = ''; // Clear input field
            } else {
                alert('Please enter a valid email address.');
            }
        });
    });
});

// ===== Email Validation Function =====
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== Language Button Functionality =====
document.addEventListener('DOMContentLoaded', function() {
    const languageBtn = document.querySelector('.language-btn');
    
    if (languageBtn) {
        languageBtn.addEventListener('click', function() {
            // Toggle language or show language options
            const currentLanguage = languageBtn.textContent.includes('English') ? 'English' : 'Other';
            
            if (currentLanguage === 'English') {
                languageBtn.innerHTML = 'हिन्दी <img src="/images/down-icon.png" >';
                document.documentElement.lang = 'hi';
            } else {
                languageBtn.innerHTML = 'English <img src="/images/down-icon.png" >';
                document.documentElement.lang = 'en';
            }
        });
    }
});

// ===== Sign In Button =====
document.addEventListener('DOMContentLoaded', function() {
    const signInBtn = document.querySelector('nav button:last-child');
    
    if (signInBtn) {
        signInBtn.addEventListener('click', function() {
            // Redirect to sign in page or show sign in modal
            alert('Redirecting to Sign In page...');
            // window.location.href = '/signin.html'; // Uncomment when you have signin page
        });
    }
});

// ===== Smooth Scrolling for Navigation =====
document.addEventListener('DOMContentLoaded', function() {
    const nav = document.querySelector('nav');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            nav.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
            nav.style.backdropFilter = 'blur(10px)';
        } else {
            nav.style.backgroundColor = 'transparent';
        }
    });
});

// ===== Logo Click - Return to Home =====
document.addEventListener('DOMContentLoaded', function() {
    const logo = document.querySelector('.logo');
    
    if (logo) {
        logo.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});

// ===== Accordion Enhanced Functionality =====
document.addEventListener('DOMContentLoaded', function() {
    const accordionItems = document.querySelectorAll('.accordian li input[type="radio"]');
    
    accordionItems.forEach(item => {
        item.addEventListener('change', function() {
            // Close other open items
            accordionItems.forEach(otherItem => {
                if (otherItem !== this) {
                    otherItem.checked = false;
                }
            });
        });
    });
});

// ===== Responsive Menu (Optional - for mobile navigation) =====
document.addEventListener('DOMContentLoaded', function() {
    // Add mobile menu toggle if needed
    // This can be expanded based on your mobile design requirements
});

// ===== Lazy Loading Images (Performance Optimization) =====
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src; // Ensure image loads when visible
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
});

// ===== Prevent Multiple Form Submissions =====
document.addEventListener('DOMContentLoaded', function() {
    const emailForms = document.querySelectorAll('.email-singup');
    
    emailForms.forEach(form => {
        const submitBtn = form.querySelector('button[type="submit"]');
        
        form.addEventListener('submit', function(e) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Processing...';
            
            // Reset button after 2 seconds
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Get Started';
            }, 2000);
        });
    });
});

// ===== Console logging for debugging =====
console.log('Netflix Project - JavaScript Loaded Successfully');
