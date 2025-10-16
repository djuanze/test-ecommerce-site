// Authentication functionality

// Test users database
const testUsers = [
    { email: 'test@testshop.com', password: 'Test123!', name: 'Test User' },
    { email: 'admin@testshop.com', password: 'Admin123!', name: 'Admin User' }
];

// Login Form Handler
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorDiv = document.getElementById('login-error');
        const successDiv = document.getElementById('login-success');
        
        // Clear previous messages
        errorDiv.style.display = 'none';
        successDiv.style.display = 'none';
        
        // Check against test users
        const user = testUsers.find(u => u.email === email && u.password === password);
        
        // Also check registered users
        const registeredUsers = JSON.parse(localStorage.getItem('users') || '[]');
        const registeredUser = registeredUsers.find(u => u.email === email && u.password === password);
        
        const foundUser = user || registeredUser;
        
        if (foundUser) {
            successDiv.textContent = 'Login successful! Redirecting...';
            successDiv.style.display = 'block';
            
            // Store current user
            localStorage.setItem('currentUser', JSON.stringify(foundUser));
            
            // Redirect after delay
            setTimeout(() => {
                window.location.href = 'products.html';
            }, 1500);
        } else {
            errorDiv.textContent = 'Invalid email or password. Try test@testshop.com / Test123!';
            errorDiv.style.display = 'block';
        }
    });
}

// Signup Form Handler
const signupForm = document.getElementById('signup-form');
if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const terms = document.getElementById('terms').checked;
        
        const errorDiv = document.getElementById('signup-error');
        const successDiv = document.getElementById('signup-success');
        
        // Clear previous messages
        errorDiv.style.display = 'none';
        successDiv.style.display = 'none';
        
        // Validation
        if (password !== confirmPassword) {
            errorDiv.textContent = 'Passwords do not match!';
            errorDiv.style.display = 'block';
            return;
        }
        
        if (!terms) {
            errorDiv.textContent = 'You must accept the terms and conditions!';
            errorDiv.style.display = 'block';
            return;
        }
        
        // Check if user already exists
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        if (users.find(u => u.email === email)) {
            errorDiv.textContent = 'An account with this email already exists!';
            errorDiv.style.display = 'block';
            return;
        }
        
        // Create new user
        const newUser = { name, email, password };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        successDiv.textContent = 'Account created successfully! Redirecting to login...';
        successDiv.style.display = 'block';
        
        // Redirect after delay
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    });
}

