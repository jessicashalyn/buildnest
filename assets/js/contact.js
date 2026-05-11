// =========================================
// contact.js
// COMPLETE WORKING CONTACT FORM
// =========================================

class ContactFormHandler {

    constructor() {

        this.form = document.getElementById('contactForm');
        this.modal = document.getElementById('successModal');

        this.init();
    }

    // =========================================
    // INITIALIZE
    // =========================================

    init() {

        // FORM SUBMIT
        if (this.form) {

            this.form.addEventListener('submit', (e) => {
                this.handleSubmit(e);
            });

        }

        // CLOSE BUTTON
        document.addEventListener('click', (e) => {

            if (e.target.classList.contains('close-btn')) {
                this.closeModal();
            }

        });

        // CLICK OUTSIDE MODAL
        window.addEventListener('click', (e) => {

            if (e.target === this.modal) {
                this.closeModal();
            }

        });

        // REAL TIME VALIDATION
        this.addRealTimeValidation();

        // MOBILE MENU
        this.initMobileMenu();
    }

    // =========================================
    // MOBILE MENU
    // =========================================

    initMobileMenu() {

        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');

        if (hamburger && navMenu) {

            hamburger.addEventListener('click', () => {

                navMenu.classList.toggle('active');

            });

        }
    }

    // =========================================
    // VALIDATIONS
    // =========================================

    validateName(name) {
        return name.trim().length >= 2;
    }

    validateEmail(email) {

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return emailRegex.test(email);
    }

    validatePhone(phone) {

        const phoneRegex =
            /^[0-9+\-\s()]{8,15}$/;

        return phoneRegex.test(phone);
    }

    // =========================================
    // SHOW ERROR
    // =========================================

    showError(input, message) {

        const formGroup =
            input.closest('.form-group');

        let error =
            formGroup.querySelector('.error-message');

        if (!error) {

            error = document.createElement('div');

            error.className = 'error-message';

            formGroup.appendChild(error);
        }

        error.textContent = message;

        input.classList.add('error');
    }

    // =========================================
    // CLEAR ERROR
    // =========================================

    clearError(input) {

        const formGroup =
            input.closest('.form-group');

        const error =
            formGroup.querySelector('.error-message');

        if (error) {
            error.remove();
        }

        input.classList.remove('error');
    }

    // =========================================
    // REAL TIME VALIDATION
    // =========================================

    addRealTimeValidation() {

        const name =
            document.getElementById('name');

        const email =
            document.getElementById('email');

        const phone =
            document.getElementById('phone');

        if (name) {

            name.addEventListener('input', () => {

                if (this.validateName(name.value)) {

                    this.clearError(name);

                } else {

                    this.showError(
                        name,
                        'Enter minimum 2 characters'
                    );

                }

            });

        }

        if (email) {

            email.addEventListener('input', () => {

                if (this.validateEmail(email.value)) {

                    this.clearError(email);

                } else {

                    this.showError(
                        email,
                        'Enter valid email'
                    );

                }

            });

        }

        if (phone) {

            phone.addEventListener('input', () => {

                if (this.validatePhone(phone.value)) {

                    this.clearError(phone);

                } else {

                    this.showError(
                        phone,
                        'Enter valid phone number'
                    );

                }

            });

        }
    }

    // =========================================
    // HANDLE SUBMIT
    // =========================================

    handleSubmit(event) {

        event.preventDefault();

        const name =
            document.getElementById('name');

        const email =
            document.getElementById('email');

        const phone =
            document.getElementById('phone');

        const message =
            document.getElementById('message');

        let isValid = true;

        // CLEAR OLD ERRORS

        [name, email, phone].forEach(field => {

            if (field) {
                this.clearError(field);
            }

        });

        // VALIDATE NAME

        if (!this.validateName(name.value)) {

            this.showError(
                name,
                'Please enter valid name'
            );

            isValid = false;
        }

        // VALIDATE EMAIL

        if (!this.validateEmail(email.value)) {

            this.showError(
                email,
                'Please enter valid email'
            );

            isValid = false;
        }

        // VALIDATE PHONE

        if (!this.validatePhone(phone.value)) {

            this.showError(
                phone,
                'Please enter valid phone number'
            );

            isValid = false;
        }

        // =========================================
        // IF VALID
        // =========================================

        if (isValid) {

            const formData = {

                name: name.value,
                email: email.value,
                phone: phone.value,
                message: message.value,
                time: new Date().toLocaleString()

            };

            // SAVE LOCAL STORAGE

            let submissions =
                JSON.parse(
                    localStorage.getItem(
                        'contactSubmissions'
                    ) || '[]'
                );

            submissions.push(formData);

            localStorage.setItem(
                'contactSubmissions',
                JSON.stringify(submissions)
            );

            console.log('FORM SUBMITTED:', formData);

            // SHOW POPUP

            this.showPopup(formData.name);

            // RESET FORM

            this.form.reset();
        }
    }

    // =========================================
    // SHOW POPUP
    // =========================================

    showPopup(userName) {

        if (this.modal) {

            this.modal.style.display = 'flex';

            const popupTitle =
                document.getElementById('popupTitle');

            const popupMessage =
                document.getElementById('popupMessage');

            if (popupTitle) {

                popupTitle.innerText =
                    'Message Sent Successfully!';
            }

            if (popupMessage) {

                popupMessage.innerText =
                    `Thank you ${userName}, we will contact you soon.`;
            }

            // AUTO CLOSE

            setTimeout(() => {

                this.closeModal();

            }, 4000);
        }
    }

    // =========================================
    // CLOSE POPUP
    // =========================================

    closeModal() {

        if (this.modal) {

            this.modal.style.display = 'none';

        }
    }
}

// =========================================
// SCROLL ANIMATION
// =========================================

function initScrollAnimations() {

    const observer =
        new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = '1';

                    entry.target.style.transform =
                        'translateY(0)';
                }
            });

        });

    const blocks =
        document.querySelectorAll('.info-block');

    blocks.forEach((block, index) => {

        block.style.opacity = '0';

        block.style.transform =
            'translateY(20px)';

        block.style.transition =
            `all 0.5s ease ${index * 0.2}s`;

        observer.observe(block);

    });
}

// =========================================
// TRACK PAGE VIEW
// =========================================

function trackPageView() {

    const pageView = {

        page: 'Contact',
        timestamp: new Date().toISOString()

    };

    let views =
        JSON.parse(
            localStorage.getItem('pageViews') || '[]'
        );

    views.push(pageView);

    localStorage.setItem(
        'pageViews',
        JSON.stringify(views)
    );
}

// =========================================
// DOM CONTENT LOADED
// =========================================

document.addEventListener('DOMContentLoaded', () => {

    // INIT CONTACT FORM
    new ContactFormHandler();

    // INIT SCROLL ANIMATION
    initScrollAnimations();

    // TRACK VIEW
    trackPageView();

});