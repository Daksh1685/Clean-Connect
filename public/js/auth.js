document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    // Handle form animations
    const inputs = document.querySelectorAll('.auth-form input');
    inputs.forEach(input => {
        // Add placeholder to maintain label position when filled
        input.setAttribute('placeholder', ' ');
    });

    // Initialize password toggles
    const passwordToggles = document.querySelectorAll('.password-toggle');
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const input = toggle.parentElement.querySelector('input');
            const eyeIcon = toggle.querySelector('.eye-icon');
            const eyeOffIcon = toggle.querySelector('.eye-off-icon');
            
            if (input.type === 'password') {
                input.type = 'text';
                eyeIcon.style.display = 'none';
                eyeOffIcon.style.display = 'block';
            } else {
                input.type = 'password';
                eyeIcon.style.display = 'block';
                eyeOffIcon.style.display = 'none';
            }
        });
    });
});

async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.querySelector('input[name="remember"]').checked;

    try {
        // Replace this with your actual API endpoint
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email,
                password,
                remember
            })
        });

        const data = await response.json();

        if (response.ok) {
            // Successful login
            window.location.href = '/dashboard'; // Redirect to dashboard or home
        } else {
            // Handle login error
            showError(data.message || 'Login failed. Please try again.');
        }
    } catch (error) {
        showError('An error occurred. Please try again later.');
    }
}

async function handleSignup(e) {
    e.preventDefault();
    
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const terms = document.querySelector('input[name="terms"]').checked;

    // Basic validation
    if (!fullName || !email || !password || !confirmPassword) {
        showError('All fields are required');
        return;
    }

    if (password !== confirmPassword) {
        showError('Passwords do not match');
        return;
    }

    if (!terms) {
        showError('Please accept the Terms of Service and Privacy Policy');
        return;
    }

    // Email validation
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        showError('Please enter a valid email address');
        return;
    }

    // Password validation
    if (password.length < 6) {
        showError('Password must be at least 6 characters long');
        return;
    }

    try {
        // Replace this with your actual API endpoint
        const response = await fetch('/api/auth/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                fullName,
                email,
                password
            })
        });

        const data = await response.json();

        if (response.ok) {
            // Successful signup
            window.location.href = '/auth/login?registered=true';
        } else {
            // Handle signup error
            showError(data.message || 'Signup failed. Please try again.');
        }
    } catch (error) {
        showError('An error occurred. Please try again later.');
    }
}

function showError(message) {
    // Create or update error message element
    let errorDiv = document.querySelector('.auth-error');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'auth-error';
        const form = document.querySelector('.auth-form');
        form.insertBefore(errorDiv, form.firstChild);
    }
    errorDiv.textContent = message;
    errorDiv.style.opacity = '1';

    // Hide error after 5 seconds
    setTimeout(() => {
        errorDiv.style.opacity = '0';
        setTimeout(() => {
            errorDiv.remove();
        }, 300);
    }, 5000);
}

// Handle Google Sign In
const googleButtons = document.querySelectorAll('.google-login');
googleButtons.forEach(button => {
    button.addEventListener('click', handleGoogleSignIn);
});

function handleGoogleSignIn() {
    // Replace this with your actual Google OAuth implementation
    console.log('Google sign in clicked');
    // Typically, you would redirect to your Google OAuth route here
    // window.location.href = '/api/auth/google';
}