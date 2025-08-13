function validateForm() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');
    
    // Clear any previous error messages
    errorMessage.textContent = '';

    // Simple validation check (this can be extended for more complex checks)
    if (email === '' || password === '') {
        errorMessage.textContent = 'Please fill in both fields.';
        return false; // Prevent form submission
    }

    // Basic email format validation using regex
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        errorMessage.textContent = 'Please enter a valid email address.';
        return false;
    }

    // Mock login validation (can be replaced with actual API logic)
    if (email === 'test@course.com' && password === 'password123') {
        alert('Login successful!');
        return true; // Allow form submission (or redirect to another page)
    } else {
        errorMessage.textContent = 'Invalid email or password.';
        return false; // Prevent form submission
    }
}