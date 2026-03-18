document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const formSuccess = document.getElementById('formSuccess');

    // Simple email validation regex
    const validateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(
                /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
            );
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent page reload
        
        const emailValue = emailInput.value.trim();
        let isValid = true;

        if (!validateEmail(emailValue)) {
            emailInput.classList.add('input-error');
            emailInput.classList.remove('input-success');
            emailError.classList.remove('hidden');
            isValid = false;
        } else {
            emailInput.classList.remove('input-error');
            emailInput.classList.add('input-success');
            emailError.classList.add('hidden');
        }

        if (isValid) {
            // Show success alert
            formSuccess.classList.remove('hidden');
            form.reset(); // clear form
            emailInput.classList.remove('input-success'); // reset class
            
            // Hide success message after 3 seconds
            setTimeout(() => {
                formSuccess.classList.add('hidden');
            }, 3000);
        } else {
            formSuccess.classList.add('hidden');
        }
    });
});
// Form validated
