// ========== SERVICE DATA ==========
const serviceData = {
    safety: {
        title: "Job Site Safety",
        description: "At Man Construction, Inc., our unwavering commitment to excellence is evident in the core principles that guide our operations. The foundational principle of Job Site Safety underscores our priority – ensuring a secure environment for everyone involved in our construction processes. Rigorous safety protocols and comprehensive measures are implemented on every job site, reflecting our dedication to the well-being of our team and collaborators.",
        secondaryDesc: "By fostering a culture that prioritizes safety at every step, we meet industry standards and exceed them. We ensure that every job site under our supervision is a secure environment where individuals can flourish and contribute to the successful execution of construction projects.",
        icon: "fas fa-shield-alt"
    },
    precon: {
        title: "Pre-Construction Services",
        description: "Our commitment to delivering successful projects begin with meticulous pre-construction services. We recognize the critical role of strategic planning in project success. By emphasizing comprehensive pre-construction services, we lay a robust foundation, ensuring a well-organized and thoughtfully structured approach that sets the stage for seamless execution and positive outcomes.",
        secondaryDesc: "",
        icon: "fas fa-drafting-compass"
    },
    construction: {
        title: "Construction Management",
        description: "A relentless pursuit of excellence marks our construction management approach. We go beyond mere adherence to timelines and budgets; we strive to exceed expectations by upholding the highest quality standards. In addition to overseeing project timelines and budgets, our Construction Management approach involves proactive problem-solving and effective communication.",
        secondaryDesc: "Our seasoned team executes projects precisely, ensuring efficient completion while maintaining a commitment to excellence that defines our construction management philosophy.",
        icon: "fas fa-hard-hat"
    },
    technology: {
        title: "Technology in Construction",
        description: "Embracing innovation and technology in construction is a crucial aspect of our operations. We leverage cutting-edge solutions to enhance efficiency and communication across our projects. By seamlessly integrating technology into our processes, we streamline information flow between the office and the field.",
        secondaryDesc: "This commitment to technological advancement ensures a modern and efficient building process, aligning with our dedication to delivering excellence in every aspect of construction.",
        icon: "fas fa-microchip"
    },
    markets: {
        title: "Markets We Serve",
        description: "We cater to various industries and sectors and provide comprehensive construction solutions tailored to diverse market needs.",
        markets: [
            { name: "Schools K-12", icon: "fas fa-school", desc: "Educational facilities construction and renovation" },
            { name: "Assisted Living", icon: "fas fa-hand-holding-heart", desc: "Senior care and assisted living facilities" },
            { name: "Retail", icon: "fas fa-store", desc: "Commercial retail spaces and shopping centers" }
        ],
        icon: "fas fa-chart-line"
    }
};

// ========== DOM ELEMENTS ==========
const serviceTabs = document.querySelectorAll('.tab-btn');
const serviceContent = document.getElementById('serviceContent');

// ========== RENDER SERVICE CONTENT ==========
function renderService(serviceId) {
    const service = serviceData[serviceId];
    
    if (!service) return;
    
    let html = `
        <div class="service-header">
            <div class="service-icon-wrapper">
                <i class="${service.icon}"></i>
            </div>
            <h2 class="service-title">${service.title}</h2>
        </div>
        <p class="service-description">${service.description}</p>
    `;
    
    if (service.secondaryDesc) {
        html += `<p class="service-description secondary">${service.secondaryDesc}</p>`;
    }
    
    if (service.markets) {
        html += `<div class="markets-grid">`;
        service.markets.forEach(market => {
            html += `
                <div class="market-card">
                    <i class="${market.icon}"></i>
                    <h3>${market.name}</h3>
                    <p>${market.desc}</p>
                </div>
            `;
        });
        html += `</div>`;
    }
    
    html += `<button class="request-btn" onclick="window.location.href='contact.html'">Request More Information →</button>`;
    
    if (serviceContent) {
        serviceContent.style.animation = 'none';
        setTimeout(() => {
            serviceContent.innerHTML = html;
            serviceContent.style.animation = 'fadeIn 0.5s ease';
        }, 10);
    }
}

// ========== TAB ACTIVATION ==========
function setActiveTab(serviceId) {
    serviceTabs.forEach(tab => {
        if (tab.getAttribute('data-service') === serviceId) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
}

// ========== TAB CLICK HANDLERS ==========
serviceTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const serviceId = tab.getAttribute('data-service');
        if (serviceId) {
            renderService(serviceId);
            setActiveTab(serviceId);
            
            // Smooth scroll to content
            const contentSection = document.querySelector('.service-content-section');
            if (contentSection) {
                contentSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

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
    
    // Update temperature with slight variation
    const tempElement = document.getElementById('temperature');
    if (tempElement) {
        const baseTemp = 33;
        const variation = Math.floor(Math.random() * 3);
        tempElement.textContent = `${baseTemp + variation}°C`;
    }
}

updateDateTime();
setInterval(updateDateTime, 1000);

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

// ========== SCROLL REVEAL ANIMATIONS ==========
const animateElements = document.querySelectorAll('.animate-on-scroll');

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

animateElements.forEach(element => {
    scrollObserver.observe(element);
});

// ========== PARALLAX EFFECT ==========
function initParallax() {
    const parallaxElements = document.querySelectorAll('.hero-bg-image, .additional-bg-image, .process-bg-image, .warranty-bg-image');
    
    window.addEventListener('scroll', () => {
        parallaxElements.forEach(element => {
            const scrolled = window.pageYOffset;
            element.style.transform = `translateY(${scrolled * 0.3}px)`;
        });
    });
}

initParallax();

// ========== MARKET CARD HOVER EFFECTS ==========
function initMarketCardEffects() {
    document.addEventListener('mouseover', (e) => {
        const marketCard = e.target.closest('.market-card');
        if (marketCard) {
            marketCard.style.transform = 'translateY(-5px)';
        }
    });
    
    document.addEventListener('mouseout', (e) => {
        const marketCard = e.target.closest('.market-card');
        if (marketCard) {
            marketCard.style.transform = 'translateY(0)';
        }
    });
}

initMarketCardEffects();

// ========== SERVICE LIST ITEM HOVER ==========
function initServiceListEffects() {
    const serviceItems = document.querySelectorAll('.service-list-item');
    
    serviceItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateX(10px)';
        });
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateX(0)';
        });
    });
}

// Wait for dynamic content to load
setTimeout(initServiceListEffects, 500);

// ========== WARRANTY REQUEST BUTTON ==========
const warrantyBtn = document.getElementById('warrantyRequestBtn');
if (warrantyBtn) {
    warrantyBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'contact.html';
    });
}

// ========== INITIALIZE DEFAULT SERVICE ==========
renderService('safety');
setActiveTab('safety');

console.log('Services page initialized with dynamic content loading and all animations active!');