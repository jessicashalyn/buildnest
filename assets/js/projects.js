// ========== PROJECTS DATA ==========
const projectsData = [
    // ASSISTED LIVING PROJECTS
    { id: 1, title: "Clear Creek ISD FAPE GOFE ROBE Priority Repairs", category: "assisted", location: "Clear Creek, TX", description: "Comprehensive priority repairs and renovations for educational facilities.", image: "https://images.pexels.com/photos/2760242/pexels-photo-2760242.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { id: 2, title: "Klein FRP 24", category: "assisted", location: "Klein, TX", description: "Full renovation project for assisted living facility upgrades.", image: "https://images.pexels.com/photos/1795185/pexels-photo-1795185.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { id: 3, title: "FBISD BP43", category: "assisted", location: "Fort Bend, TX", description: "Educational facility improvements and accessibility upgrades.", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750" },
    
    // COMMUNITY PROJECTS
    { id: 4, title: "GISD Transportation", category: "community", location: "Galveston, TX", description: "Transportation facility construction and infrastructure development.", image: "https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { id: 5, title: "Lee College Cosmetology", category: "community", location: "Baytown, TX", description: "New cosmetology wing construction for higher education.", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab" },
    
    // EDUCATIONAL PROJECTS
    { id: 6, title: "Nitsch Elementary", category: "educational", location: "Klein, TX", description: "Complete elementary school construction with modern amenities.", image: "https://images.pexels.com/photos/209251/pexels-photo-209251.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { id: 7, title: "Mittelstadt Elementary", category: "educational", location: "Klein, TX", description: "New elementary school building featuring sustainable design.", image: "https://images.pexels.com/photos/2760242/pexels-photo-2760242.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { id: 8, title: "McDougle Elementary", category: "educational", location: "Klein, TX", description: "Renovation and expansion of existing elementary school.", image: "https://images.pexels.com/photos/1795185/pexels-photo-1795185.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { id: 9, title: "Lemm Elementary", category: "educational", location: "Klein, TX", description: "Modern educational facility with advanced learning spaces.", image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952" },
    { id: 10, title: "Kreinhop Elementary", category: "educational", location: "Klein, TX", description: "State-of-the-art elementary school construction project.", image: "https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { id: 11, title: "Kaiser Elementary", category: "educational", location: "Klein, TX", description: "Complete renovation and modernization of school facilities.", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72" },
    { id: 12, title: "Kleink Elementary", category: "educational", location: "Klein, TX", description: "New construction for expanding elementary education needs.", image: "https://images.pexels.com/photos/209251/pexels-photo-209251.jpeg?auto=compress&cs=tinysrgb&w=600" },
    
    // RETAIL PROJECTS
    { id: 13, title: "Katy Retail Center", category: "retail", location: "Katy, TX", description: "Mixed-use retail development with modern architecture.", image: "https://images.pexels.com/photos/2760242/pexels-photo-2760242.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { id: 14, title: "Sugar Land Town Square", category: "retail", location: "Sugar Land, TX", description: "Commercial retail space with premium storefronts.", image: "https://images.pexels.com/photos/1795185/pexels-photo-1795185.jpeg?auto=compress&cs=tinysrgb&w=600" }
];

// ========== STATE MANAGEMENT ==========
let currentFilter = "all";
let currentPage = 1;
const itemsPerPage = 6;

// ========== DOM ELEMENTS ==========
const projectsGrid = document.getElementById("projectsGrid");
const paginationNumbers = document.getElementById("paginationNumbers");
const prevPageBtn = document.getElementById("prevPage");
const nextPageBtn = document.getElementById("nextPage");
const loadMoreBtn = document.getElementById("loadMoreBtn");

// ========== HELPER FUNCTIONS ==========
function getFilteredProjects() {
    if (currentFilter === "all") {
        return [...projectsData];
    }
    return projectsData.filter(project => project.category === currentFilter);
}

function getTotalPages() {
    const filtered = getFilteredProjects();
    return Math.ceil(filtered.length / itemsPerPage);
}

function getCurrentProjects() {
    const filtered = getFilteredProjects();
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filtered.slice(startIndex, endIndex);
}

// ========== RENDER PROJECTS ==========
function renderProjects() {
    const currentProjects = getCurrentProjects();
    
    if (projectsGrid) {
        projectsGrid.innerHTML = currentProjects.map(project => `
            <div class="project-card" data-id="${project.id}">
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}" loading="lazy">
                    <span class="project-category">${getCategoryLabel(project.category)}</span>
                </div>
                <div class="project-content">
                    <h3 class="project-title">${project.title}</h3>
                    <div class="project-location">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${project.location}</span>
                    </div>
                    <p class="project-description">${project.description}</p>
                </div>
                <div class="project-hover-icon">
                    <i class="fas fa-arrow-right"></i>
                </div>
            </div>
        `).join("");
        
        // Add click event listeners to project cards
        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('click', () => {
                const projectId = card.getAttribute('data-id');
                alert(`Project details coming soon! Project ID: ${projectId}`);
            });
        });
    }
}

function getCategoryLabel(category) {
    const labels = {
        'assisted': 'ASSISTED LIVING',
        'community': 'COMMUNITY',
        'educational': 'EDUCATIONAL',
        'retail': 'RETAIL'
    };
    return labels[category] || category.toUpperCase();
}

// ========== RENDER PAGINATION ==========
function renderPagination() {
    const totalPages = getTotalPages();
    
    if (paginationNumbers) {
        let paginationHTML = '';
        
        for (let i = 1; i <= totalPages; i++) {
            paginationHTML += `
                <button class="page-number ${i === currentPage ? 'active' : ''}" data-page="${i}">
                    ${i}
                </button>
            `;
        }
        
        paginationNumbers.innerHTML = paginationHTML;
        
        // Add click event listeners to page numbers
        document.querySelectorAll('.page-number').forEach(btn => {
            btn.addEventListener('click', () => {
                const page = parseInt(btn.getAttribute('data-page'));
                if (!isNaN(page) && page !== currentPage) {
                    currentPage = page;
                    renderProjects();
                    renderPagination();
                    updatePaginationButtons();
                    window.scrollTo({ top: 500, behavior: 'smooth' });
                }
            });
        });
    }
    
    updatePaginationButtons();
}

function updatePaginationButtons() {
    const totalPages = getTotalPages();
    
    if (prevPageBtn) {
        prevPageBtn.disabled = currentPage === 1;
    }
    
    if (nextPageBtn) {
        nextPageBtn.disabled = currentPage === totalPages;
    }
}

// ========== LOAD MORE FUNCTIONALITY (Mobile) ==========
let displayedProjects = itemsPerPage;

function loadMoreProjects() {
    const filtered = getFilteredProjects();
    const newDisplayCount = displayedProjects + itemsPerPage;
    
    if (newDisplayCount >= filtered.length) {
        displayedProjects = filtered.length;
        if (loadMoreBtn) {
            loadMoreBtn.textContent = "All Projects Loaded ✓";
            loadMoreBtn.disabled = true;
            loadMoreBtn.style.opacity = "0.6";
        }
    } else {
        displayedProjects = newDisplayCount;
    }
    
    renderProjectsMobile();
}

function renderProjectsMobile() {
    const filtered = getFilteredProjects();
    const projectsToShow = filtered.slice(0, displayedProjects);
    
    if (projectsGrid) {
        projectsGrid.innerHTML = projectsToShow.map(project => `
            <div class="project-card" data-id="${project.id}">
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}" loading="lazy">
                    <span class="project-category">${getCategoryLabel(project.category)}</span>
                </div>
                <div class="project-content">
                    <h3 class="project-title">${project.title}</h3>
                    <div class="project-location">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${project.location}</span>
                    </div>
                    <p class="project-description">${project.description}</p>
                </div>
                <div class="project-hover-icon">
                    <i class="fas fa-arrow-right"></i>
                </div>
            </div>
        `).join("");
        
        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('click', () => {
                const projectId = card.getAttribute('data-id');
                alert(`Project details coming soon! Project ID: ${projectId}`);
            });
        });
    }
}

function resetLoadMore() {
    displayedProjects = itemsPerPage;
    if (loadMoreBtn) {
        loadMoreBtn.textContent = "Load More →";
        loadMoreBtn.disabled = false;
        loadMoreBtn.style.opacity = "1";
    }
}

// ========== FILTER FUNCTIONALITY ==========
function setActiveFilter(activeFilter) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.getAttribute('data-filter') === activeFilter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function applyFilter(filter) {
    currentFilter = filter;
    currentPage = 1;
    displayedProjects = itemsPerPage;
    
    // Check if mobile view (load more) or desktop (pagination)
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        resetLoadMore();
        renderProjectsMobile();
    } else {
        renderProjects();
        renderPagination();
    }
    
    setActiveFilter(filter);
    
    // Smooth scroll to projects section
    const projectsSection = document.querySelector('.projects-section');
    if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ========== EVENT LISTENERS ==========
function initEventListeners() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            if (filter) {
                applyFilter(filter);
            }
        });
    });
    
    // Pagination buttons
    if (prevPageBtn) {
        prevPageBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                renderProjects();
                renderPagination();
                window.scrollTo({ top: 500, behavior: 'smooth' });
            }
        });
    }
    
    if (nextPageBtn) {
        nextPageBtn.addEventListener('click', () => {
            const totalPages = getTotalPages();
            if (currentPage < totalPages) {
                currentPage++;
                renderProjects();
                renderPagination();
                window.scrollTo({ top: 500, behavior: 'smooth' });
            }
        });
    }
    
    // Load more button (mobile)
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreProjects);
    }
    
    // Handle window resize to switch between pagination and load more
    window.addEventListener('resize', () => {
        const isMobile = window.innerWidth <= 768;
        const filtered = getFilteredProjects();
        
        if (isMobile) {
            // Switch to load more mode
            displayedProjects = itemsPerPage;
            renderProjectsMobile();
        } else {
            // Switch to pagination mode
            currentPage = 1;
            renderProjects();
            renderPagination();
        }
    });
}

// ========== WEATHER UPDATE ==========
function updateWeather() {
    const weatherIcon = document.querySelector('.weather i');
    if (weatherIcon) {
        setInterval(() => {
            weatherIcon.style.transform = 'rotate(360deg)';
            setTimeout(() => {
                weatherIcon.style.transform = 'rotate(0deg)';
            }, 1000);
        }, 10000);
    }
}

// ========== PARALLAX EFFECT ==========
function initParallax() {
    window.addEventListener('scroll', () => {
        const heroBg = document.querySelector('.hero-bg-image');
        if (heroBg) {
            const scrolled = window.pageYOffset;
            heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });
}

// ========== INITIALIZE ==========
function init() {
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        displayedProjects = itemsPerPage;
        renderProjectsMobile();
    } else {
        renderProjects();
        renderPagination();
    }
    
    initEventListeners();
    updateWeather();
    initParallax();
    
    console.log('Projects page initialized with dynamic filtering and pagination');
}

// Start the application
init();