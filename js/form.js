
        const form = document.getElementById('contactForm');
        const submitButton = document.getElementById('submitButton');
        const buttonText = document.getElementById('buttonText');
        const loadingSpinner = document.getElementById('loadingSpinner');
        const successMessage = document.getElementById('successMessage');

        // Handle checkbox selections
        document.querySelectorAll('.checkbox-item').forEach(item => {
            item.addEventListener('click', function() {
                const checkbox = this.querySelector('input[type="checkbox"]');
                checkbox.checked = !checkbox.checked;
                
                if (checkbox.checked) {
                    this.classList.add('selected');
                } else {
                    this.classList.remove('selected');
                }
            });
        });

        // Handle budget selection
        document.querySelectorAll('.budget-option').forEach(option => {
            option.addEventListener('click', function() {
                document.querySelectorAll('.budget-option').forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                
                const radio = this.querySelector('input[type="radio"]');
                radio.checked = true;
            });
        });

        // Form validation
        function validateForm() {
            let isValid = true;

            // Clear previous errors
            document.querySelectorAll('.error-message').forEach(error => error.style.display = 'none');
            document.querySelectorAll('.field-error').forEach(field => field.classList.remove('field-error'));

            // Validate required text fields
            const requiredFields = ['firstName', 'lastName', 'email', 'projectDescription'];
            requiredFields.forEach(fieldName => {
                const field = document.getElementById(fieldName);
                if (!field.value.trim()) {
                    field.classList.add('field-error');
                    document.getElementById(fieldName + 'Error').style.display = 'block';
                    isValid = false;
                }
            });

            // Validate email
            const email = document.getElementById('email');
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email.value && !emailPattern.test(email.value)) {
                email.classList.add('field-error');
                const errorEl = document.getElementById('emailError');
                errorEl.textContent = 'Please enter a valid email address';
                errorEl.style.display = 'block';
                isValid = false;
            }

            // Validate services
            const selectedServices = document.querySelectorAll('input[name="services"]:checked');
            if (selectedServices.length === 0) {
                document.getElementById('servicesError').style.display = 'block';
                isValid = false;
            }

            // Validate budget
            const selectedBudget = document.querySelector('input[name="budget"]:checked');
            if (!selectedBudget) {
                document.getElementById('budgetError').style.display = 'block';
                isValid = false;
            }

            return isValid;
        }

        // Form submission
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                submitForm();
            }
        });

        function submitForm() {
            submitButton.disabled = true;
            loadingSpinner.style.display = 'block';
            buttonText.textContent = 'Sending...';
            
            setTimeout(() => {
                successMessage.style.display = 'block';
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                form.reset();
                document.querySelectorAll('.selected').forEach(el => el.classList.remove('selected'));
                
                submitButton.disabled = false;
                loadingSpinner.style.display = 'none';
                buttonText.textContent = 'Send Project Brief';
                
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 7000);
            }, 2500);
        }

        // Real-time validation
        document.querySelectorAll('.form-input, .form-textarea').forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearError);
        });

        function validateField() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.classList.add('field-error');
                const errorEl = document.getElementById(this.name + 'Error');
                if (errorEl) errorEl.style.display = 'block';
            }
        }

        function clearError() {
            if (this.classList.contains('field-error') && this.value.trim()) {
                this.classList.remove('field-error');
                const errorEl = document.getElementById(this.name + 'Error');
                if (errorEl) errorEl.style.display = 'none';
            }
        }
 