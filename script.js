 /* ===========================
           MOBILE MENU TOGGLE
           =========================== */
        const menuToggle = document.getElementById('menu-toggle');
        const navMenu = document.getElementById('nav-menu');

        // Toggle menu on hamburger button click
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });

        /* ===========================
           WELCOME BUTTON FUNCTIONALITY
           =========================== */
        const welcomeBtn = document.getElementById('welcome-btn');
        const welcomeMessage = document.getElementById('welcome-message');
        let messageShown = false;

        welcomeBtn.addEventListener('click', () => {
            messageShown = !messageShown;
            if (messageShown) {
                welcomeMessage.style.display = 'block';
                welcomeBtn.textContent = 'Hide Message';
                welcomeBtn.style.background = '#d4af37';
            } else {
                welcomeMessage.style.display = 'none';
                welcomeBtn.textContent = 'Click for a Special Message!';
            }
        });

        /* ===========================
           CONTACT FORM VALIDATION
           =========================== */
        const contactForm = document.getElementById('contact-form');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        const successMessage = document.getElementById('success-message');

        // Form submission handler
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent default form submission

            // Clear previous success message
            successMessage.classList.remove('show');

            // Reset all error states
            resetErrors();

            // Validate form fields
            let isValid = true;

            // Validate Name Field
            if (nameInput.value.trim() === '') {
                showError('name');
                isValid = false;
            }

            // Validate Email Field
            if (emailInput.value.trim() === '') {
                showError('email');
                isValid = false;
            } else if (!isValidEmail(emailInput.value)) {
                showError('email');
                isValid = false;
            }

            // Validate Message Field
            if (messageInput.value.trim() === '') {
                showError('message');
                isValid = false;
            }

            // If form is valid, show success message
            if (isValid) {
                successMessage.classList.add('show');
                // Clear form fields
                contactForm.reset();

                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMessage.classList.remove('show');
                }, 5000);

                console.log('Form submitted successfully!');
                console.log({
                    name: nameInput.value,
                    email: emailInput.value,
                    message: messageInput.value
                });
            }
        });

        /* ===========================
           VALIDATION HELPER FUNCTIONS
           =========================== */
        
        // Function to validate email format
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        // Function to show error message
        function showError(fieldName) {
            const formGroup = document.getElementById(fieldName).parentElement;
            const errorMessage = document.getElementById(`${fieldName}-error`);
            
            formGroup.classList.add('error');
            errorMessage.classList.add('show');
        }

        // Function to reset all errors
        function resetErrors() {
            const formGroups = document.querySelectorAll('.form-group');
            const errorMessages = document.querySelectorAll('.error-message');

            formGroups.forEach(group => group.classList.remove('error'));
            errorMessages.forEach(msg => msg.classList.remove('show'));
        }

        /* ===========================
           SMOOTH SCROLLING FOR NAVIGATION
           =========================== */
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        /* ===========================
           CONSOLE MESSAGE
           =========================== */
        console.log('Welcome to Summer Academy School Website!');
        console.log('This is a simple, beginner-friendly school website.');
        console.log('Feel free to explore and interact with the features!');