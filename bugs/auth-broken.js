// BUGGY VERSION - Authentication with intentional bugs

// Test users database
const testUsers = [
    { email: 'test@testshop.com', password: 'Test123!', name: 'Test User' },
    { email: 'admin@testshop.com', password: 'Admin123!', name: 'Admin User' }
];

// BUG #1: Login accepts ANY password!
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorDiv = document.getElementById('login-error');
        const successDiv = document.getElementById('login-success');
        
        errorDiv.style.display = 'none';
        successDiv.style.display = 'none';
        
        // BUG: Only checks email, ignores password!
        const user = testUsers.find(u => u.email === email); // ← BUG HERE!
        const registeredUsers = JSON.parse(localStorage.getItem('users') || '[]');
        const registeredUser = registeredUsers.find(u => u.email === email); // ← BUG HERE!
        
        const foundUser = user || registeredUser;
        
        if (foundUser) {
            // BUG: Accepts ANY password as long as email matches!
            successDiv.textContent = 'Login successful! Redirecting...';
            successDiv.style.display = 'block';
            localStorage.setItem('currentUser', JSON.stringify(foundUser));
            setTimeout(() => {
                window.location.href = 'products.html';
            }, 1500);
        } else {
            errorDiv.textContent = 'Invalid email or password.';
            errorDiv.style.display = 'block';
        }
    });
}

// BUG #2: Signup doesn't validate password match!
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
        
        errorDiv.style.display = 'none';
        successDiv.style.display = 'none';
        
        // BUG: Password match validation is commented out!
        // if (password !== confirmPassword) {
        //     errorDiv.textContent = 'Passwords do not match!';
        //     errorDiv.style.display = 'block';
        //     return;
        // }
        
        if (!terms) {
            errorDiv.textContent = 'You must accept the terms and conditions!';
            errorDiv.style.display = 'block';
            return;
        }
        
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        if (users.find(u => u.email === email)) {
            errorDiv.textContent = 'An account with this email already exists!';
            errorDiv.style.display = 'block';
            return;
        }
        
        // BUG: Creates account even with mismatched passwords!
        const newUser = { name, email, password };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        successDiv.textContent = 'Account created successfully! Redirecting to login...';
        successDiv.style.display = 'block';
        
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    });
}

