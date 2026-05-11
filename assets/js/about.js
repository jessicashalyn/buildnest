// ========== DYNAMIC DATE AND TIME ==========
function updateDateTime() {
    const now = new Date();
    const timeElement = document.getElementById('currentTime');
    const dateElement = document.getElementById('currentDate');
    
    if (timeElement) {
        let hours = now.getHours();
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        timeElement.textContent = `${hours}:${minutes} ${ampm}`;
    }
    
    if (dateElement) {
        const day = now.getDate().toString().padStart(2, '0');
        const month = (now.getMonth() + 1).toString().padStart(2, '0');
        const year = now.getFullYear();
        dateElement.textContent = `${day}-${month}-${year}`;
    }
}

updateDateTime();
setInterval(updateDateTime, 1000);

// ========== SCROLL REVEAL ANIMATIONS ==========
const animateOnScrollElements = document.querySelectorAll('.animate-on-scroll');

const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            scrollObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

animateOnScrollElements.forEach(element => {
    scrollObserver.observe(element);
});

// ========== VALUE CARDS ANIMATION ON SCROLL ==========
const valueCards = document.querySelectorAll('.value-card');

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay') || 0;
            setTimeout(() => {
                entry.target.classList.add('animate');
            }, delay * 1000);
            cardObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

valueCards.forEach(card => {
    cardObserver.observe(card);
});

// ========== HOVER EFFECTS ==========
const numberCards = document.querySelectorAll('.number-card');
numberCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

const allValueCards = document.querySelectorAll('.value-card');
allValueCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        const icon = this.querySelector('.value-icon i');
        if (icon) {
            icon.style.transform = 'scale(1.1)';
            icon.style.transition = 'transform 0.3s';
        }
    });
    card.addEventListener('mouseleave', function() {
        const icon = this.querySelector('.value-icon i');
        if (icon) {
            icon.style.transform = 'scale(1)';
        }
    });
});

// ========== NAVIGATION ACTIVE STATE ==========
const currentPath = window.location.pathname;
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPath.split('/').pop()) {
        link.classList.add('active');
    }
});

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========== PARALLAX EFFECT ==========
window.addEventListener('scroll', () => {
    const parallaxElements = document.querySelectorAll('.hero-bg-image, .history-bg-image, .vision-bg-image, .mission-bg-image, .hire-bg-image');
    parallaxElements.forEach(element => {
        const scrolled = window.pageYOffset;
        element.style.transform = `translateY(${scrolled * 0.3}px)`;
    });
});

// ========== FLOATING ANIMATION DELAYS ==========
const floatingIcons = document.querySelectorAll('.overview-icon, .vision-icon, .mission-icon');
floatingIcons.forEach((icon, index) => {
    icon.style.animationDelay = `${index * 0.2}s`;
});

// ========== HISTORY FLOORS INTERACTION ==========
const historyFloors = document.querySelector('.history-floors');
if (historyFloors) {
    historyFloors.addEventListener('mouseenter', () => {
        historyFloors.style.animation = 'pulseGlow 0.8s infinite';
    });
    historyFloors.addEventListener('mouseleave', () => {
        historyFloors.style.animation = 'pulseGlow 2s infinite';
    });
}

// ========== WEATHER ICON ROTATION ==========
const weatherIcon = document.querySelector('.weather i');
if (weatherIcon) {
    setInterval(() => {
        weatherIcon.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            weatherIcon.style.transform = 'rotate(0deg)';
        }, 1000);
    }, 10000);
}

console.log('About page loaded with all background images and animations!');