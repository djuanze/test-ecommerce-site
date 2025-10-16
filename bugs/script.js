// Global functions and utilities

// Update cart count in header
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const cartCountElements = document.querySelectorAll('#cart-count');
    cartCountElements.forEach(el => el.textContent = count);
}

// Update auth link based on login status
function updateAuthLink() {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    const authLink = document.getElementById('auth-link');
    
    if (authLink && user) {
        authLink.textContent = `Hello, ${user.name}`;
        authLink.href = '#';
        authLink.onclick = (e) => {
            e.preventDefault();
            if (confirm('Do you want to logout?')) {
                localStorage.removeItem('currentUser');
                window.location.href = 'index.html';
            }
        };
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    updateAuthLink();
});

