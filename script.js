// Navbar Toggle Functionality
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger icon
    const bars = navToggle.querySelectorAll('.bar');
    bars.forEach(bar => {
        bar.classList.toggle('active');
    });
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const bars = navToggle.querySelectorAll('.bar');
        bars.forEach(bar => {
            bar.classList.remove('active');
        });
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        const bars = navToggle.querySelectorAll('.bar');
        bars.forEach(bar => {
            bar.classList.remove('active');
        });
    }
});

// Scroll Animation with Intersection Observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated', 'fadeInUp');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements with animation class
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(el => {
        observer.observe(el);
    });
});

// Add scroll animation to project cards
document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
});

// Add animation classes to CSS
const style = document.createElement('style');
style.innerHTML = `
    .animate-on-scroll {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .animate-on-scroll.animated {
        opacity: 1;
        transform: translateY(0);
    }
    
    .fadeInUp {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Form validation and submission (for contact form)
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form fields
        const name = form.querySelector('input[name="name"]');
        const email = form.querySelector('input[name="email"]');
        const subject = form.querySelector('input[name="subject"]');
        const message = form.querySelector('textarea[name="message"]');
        
        // Simple validation
        let isValid = true;
        
        if (name && name.value.trim() === '') {
            isValid = false;
            name.classList.add('error');
        } else if (name) {
            name.classList.remove('error');
        }
        
        if (email && (email.value.trim() === '' || !isValidEmail(email.value))) {
            isValid = false;
            email.classList.add('error');
        } else if (email) {
            email.classList.remove('error');
        }
        
        if (subject && subject.value.trim() === '') {
            isValid = false;
            subject.classList.add('error');
        } else if (subject) {
            subject.classList.remove('error');
        }
        
        if (message && message.value.trim() === '') {
            isValid = false;
            message.classList.add('error');
        } else if (message) {
            message.classList.remove('error');
        }
        
        // If valid, submit form and store in localStorage
        if (isValid) {
            // Create submission object
            const submission = {
                id: Date.now(),
                name: name.value,
                email: email.value,
                subject: subject.value,
                message: message.value,
                status: 'Pending',
                timestamp: new Date().toISOString()
            };
            
            // Get existing submissions from localStorage
            let submissions = JSON.parse(localStorage.getItem('submissions')) || [];
            
            // Add new submission
            submissions.push(submission);
            
            // Save back to localStorage
            localStorage.setItem('submissions', JSON.stringify(submissions));
            
            // Show success message
            showToast('Message sent successfully!');
            
            // Reset form
            form.reset();
        }
    });
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Initialize form validation for contact form
document.addEventListener('DOMContentLoaded', () => {
    validateForm('contact-form');
});

// Toast notification functionality
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    
    if (toast && toastMessage) {
        toastMessage.textContent = message;
        toast.className = 'toast show';
        
        // Remove toast after 3 seconds
        setTimeout(() => {
            toast.className = 'toast hidden';
        }, 3000);
    }
}

// Add toast styles to CSS
const toastStyle = document.createElement('style');
toastStyle.innerHTML = `
    .toast {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #3b82f6;
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        z-index: 1000;
        transform: translateY(100px);
        opacity: 0;
        transition: all 0.3s ease;
    }
    
    .toast.show {
        transform: translateY(0);
        opacity: 1;
    }
    
    .toast.hidden {
        display: none;
    }
`;
document.head.appendChild(toastStyle);

// Add error styling to CSS
const errorStyle = document.createElement('style');
errorStyle.innerHTML = `
    .error {
        border-color: #ef4444 !important;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2) !important;
    }
    
    .form-success {
        padding: 1rem;
        background-color: #22c55e;
        color: white;
        border-radius: 5px;
        margin-top: 1rem;
        text-align: center;
    }
`;
document.head.appendChild(errorStyle);
