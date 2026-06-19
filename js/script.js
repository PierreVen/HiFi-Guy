// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu');
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
        const navUl = document.querySelector('nav ul');
        if (navUl) {
            navUl.classList.toggle('active');
        }
    });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;
        
        let targetElement = null;
        try {
            targetElement = document.querySelector(targetId);
        } catch (err) {
            console.warn('Invalid selector for smooth scroll target:', targetId);
            return;
        }
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
        
        // Close mobile menu after clicking a link
        const navUl = document.querySelector('nav ul');
        if (navUl) {
            navUl.classList.remove('active');
        }
    });
});

// Add active class to navigation links based on scroll position
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - 100)) {
            const id = section.getAttribute('id');
            if (id) {
                current = id;
            }
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (current && link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add CSS for active navigation link
const style = document.createElement('style');
style.textContent = `
    nav a.active {
        color: var(--secondary) !important;
    }
`;
document.head.appendChild(style);

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const nav = document.querySelector('nav');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navUl = document.querySelector('nav ul');
    
    if (!nav || !mobileMenu || !navUl) return;
    
    if (!nav.contains(event.target) && !mobileMenu.contains(event.target)) {
        navUl.classList.remove('active');
    }
});

// Global image error handling - show placeholder and log failed loads
document.querySelectorAll('img').forEach(function(img) {
    img.addEventListener('error', function() {
        if (!this.dataset.errorHandled) {
            this.dataset.errorHandled = 'true';
            this.alt = this.alt || 'Image unavailable';
            this.style.backgroundColor = '#f0f0f0';
            this.style.display = 'flex';
            this.style.minHeight = '200px';
            console.warn('Failed to load image:', this.src);
        }
    });
});
