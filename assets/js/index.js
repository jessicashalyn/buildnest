// ========== DYNAMIC SERVICES DATA ==========
const servicesData = [
    { icon: "fas fa-drafting-compass", title: "Pre-Construction Services", desc: "Comprehensive pre-construction planning and strategic development." },
    { icon: "fas fa-hard-hat", title: "Construction Management", desc: "Full-service construction management with quality assurance." },
    { icon: "fas fa-shield-alt", title: "Job Site Safety", desc: "Safety is our top priority at M Scott Construction, Inc." }
];

// ========== PRINCIPLES DATA ==========
const principlesData = ["Integrity", "Teamwork", "Leadership", "Accountability", "Excellence"];

// ========== CORE VALUES DATA ==========
const coreValuesData = ["Safety", "Integrity", "Respect", "Collaboration", "Leadership", "Accountability", "Trust"];

// ========== PROCESS STEPS DATA ==========
const processData = [
    { icon: "fas fa-search", title: "Exploration", desc: "We collaborate closely with clients to understand their project goals, vision, and unique requirements, ensuring aligned expectations." },
    { icon: "fas fa-chart-line", title: "Development", desc: "We focus on creating a detailed roadmap that guides us through the construction process, optimizing resources and timelines." },
    { icon: "fas fa-hard-hat", title: "Production", desc: "Our skilled team, equipped with cutting-edge technology and a commitment to excellence, brings the project to life." }
];

// ========== TESTIMONIALS DATA ==========
const testimonialsData = [
    { text: "The District appreciates the responsive and professionalism of M Scott Construction and they have yet to miss a date on completing projects. The work delivered was well organized and with excellent craftsmanship. Forethought and organization on all their projects is evident with their ability to bring forward site issues and questions in a timely manner allowing responses to be incorporated with minimal impact. We are pleased to recommend M Scott Construction as a general contractor for your project.", author: "- Glenn Jarrett – Alief ISD" },
    { text: "This construction company is very meticulous and has a strong will to service the client. M Scott Construction is very organized and finishes the project on time and on budget which is a great skillset needed in this industry. I recommend them as a sound contractor for future projects and they would be a valued asset to any institution seeking to hire them for construction services.", author: "- Aaron Sanders – IBI Group Architects" }
];

// ========== RENDER SERVICES ==========
function renderServices() {
    const servicesGrid = document.getElementById('servicesGrid');
    if (servicesGrid) {
        servicesGrid.innerHTML = servicesData.map(service => `
            <div class="service-card">
                <i class="${service.icon}"></i>
                <h3>${service.title}</h3>
                <p>${service.desc}</p>
            </div>
        `).join('');
    }
}

// ========== RENDER PRINCIPLES ==========
function renderPrinciples() {
    const principlesGrid = document.getElementById('principlesGrid');
    if (principlesGrid) {
        principlesGrid.innerHTML = principlesData.map(principle => `
            <div class="principle-item">${principle}</div>
        `).join('');
    }
}

// ========== RENDER CORE VALUES ==========
function renderCoreValues() {
    const valuesGrid = document.getElementById('valuesGrid');
    if (valuesGrid) {
        valuesGrid.innerHTML = coreValuesData.map(value => `
            <div class="value-chip">${value}</div>
        `).join('');
    }
}

// ========== RENDER PROCESS ==========
function renderProcess() {
    const processGrid = document.getElementById('processGrid');
    if (processGrid) {
        processGrid.innerHTML = processData.map(step => `
            <div class="process-step">
                <i class="${step.icon}"></i>
                <h3>${step.title}</h3>
                <p>${step.desc}</p>
            </div>
        `).join('');
    }
}

// ========== RENDER TESTIMONIALS ==========
let currentTestimonial = 0;

function renderTestimonials() {
    const carousel = document.getElementById('testimonialsCarousel');
    const dotsContainer = document.getElementById('carouselDots');
    
    if (carousel) {
        carousel.innerHTML = testimonialsData.map((testimonial, index) => `
            <div class="testimonial-card ${index === 0 ? 'active' : ''}" data-index="${index}">
                <div class="testimonial-icon"><i class="fas fa-quote-right"></i></div>
                <p class="testimonial-text">"${testimonial.text}"</p>
                <h4 class="testimonial-author">${testimonial.author}</h4>
            </div>
        `).join('');
    }
    
    if (dotsContainer) {
        dotsContainer.innerHTML = testimonialsData.map((_, index) => `
            <div class="dot ${index === 0 ? 'active' : ''}" data-dot="${index}"></div>
        `).join('');
        
        // Add dot click events
        document.querySelectorAll('.dot').forEach(dot => {
            dot.addEventListener('click', () => {
                const index = parseInt(dot.getAttribute('data-dot'));
                showTestimonial(index);
            });
        });
    }
}

function showTestimonial(index) {
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    
    cards.forEach((card, i) => {
        if (i === index) {
            card.classList.add('active');
        } else {
            card.classList.remove('active');
        }
    });
    
    dots.forEach((dot, i) => {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
    
    currentTestimonial = index;
}

function autoRotateTestimonials() {
    setInterval(() => {
        let next = (currentTestimonial + 1) % testimonialsData.length;
        showTestimonial(next);
    }, 6000);
}

// ========== SCROLL REVEAL ANIMATIONS ==========
function initScrollReveal() {
    const elements = document.querySelectorAll('.service-card, .detail-card, .process-step, .principle-item, .value-chip');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// ========== PARALLAX EFFECT ==========
function initParallax() {
    const parallaxElements = document.querySelectorAll('.hero-bg-image, .exceptional-bg-image, .featured-bg-image');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        parallaxElements.forEach(el => {
            el.style.transform = `translateY(${scrolled * 0.3}px)`;
        });
    });
}

// ========== MARKET ITEM HOVER ANIMATION ==========
function initMarketHover() {
    const marketItems = document.querySelectorAll('.market-item');
    marketItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-5px)';
        });
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0)';
        });
    });
}

// ========== INITIALIZE ALL ==========
function init() {
    renderServices();
    renderPrinciples();
    renderCoreValues();
    renderProcess();
    renderTestimonials();
    initScrollReveal();
    initParallax();
    initMarketHover();
    autoRotateTestimonials();
    
    console.log('Index page initialized with all dynamic content and animations!');
}

// Start the application
init();