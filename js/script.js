// Simple JavaScript for interactivity

// Get all navigation links
const navLinks = document.querySelectorAll('.nav-links a');

// Add smooth scrolling to navigation links
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Button click handler
const btn = document.querySelector('.btn');
if (btn) {
    btn.addEventListener('click', function() {
        alert('Welcome to CreativeHub! Start exploring your portfolio.');
    });
}

// Log when page loads
window.addEventListener('load', function() {
    console.log('Page loaded successfully!');
});
