// BUGGY VERSION - Shopping cart with intentional bugs

// Display cart items
function displayCart() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const cartItems = document.getElementById('cart-items');
    const cartEmpty = document.getElementById('cart-empty');
    const cartSummary = document.getElementById('cart-summary');
    
    // BUG #1: Empty cart still shows summary instead of "empty" message!
    if (cart.length === 0) {
        // BUG: Wrong logic - shows summary even when empty!
        cartEmpty.style.display = 'none';  // ← Should be 'block'!
        cartItems.style.display = 'none';
        cartSummary.style.display = 'block';  // ← BUG: Shows summary when empty!
        
        // BUG: Shows $0.00 instead of empty message
        document.getElementById('subtotal').textContent = '$0.00';
        document.getElementById('shipping').textContent = '$0.00';
        document.getElementById('total').textContent = '$0.00';
        return;
    }
    
    cartEmpty.style.display = 'none';
    cartItems.style.display = 'grid';
    cartSummary.style.display = 'block';
    
    cartItems.innerHTML = '';
    
    cart.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <div class="cart-item-image">${item.emoji}</div>
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>Quantity: ${item.quantity || 1}</p>
            </div>
            <div class="cart-item-price">$${(item.price * (item.quantity || 1)).toFixed(2)}</div>
            <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
        `;
        cartItems.appendChild(itemDiv);
    });
    
    updateCartSummary(cart);
}

// Update cart summary
function updateCartSummary(cart) {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const shipping = subtotal > 100 ? 0 : 10;
    const total = subtotal + shipping;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// BUG #2: Remove from cart doesn't refresh display!
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    // BUG: displayCart() not called - page doesn't refresh!
    // displayCart();  ← BUG: Commented out!
}

// BUG #3: Checkout doesn't check if user is logged in!
function checkout() {
    // BUG: Authentication check is commented out!
    // const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    // if (!user) {
    //     alert('Please login to checkout');
    //     window.location.href = 'login.html';
    //     return;
    // }
    
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const total = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    
    // BUG: Checkout proceeds even without login!
    if (confirm(`Complete purchase for $${total.toFixed(2)}?`)) {
        alert('Order placed successfully! Thank you for your purchase!');
        localStorage.removeItem('cart');
        updateCartCount();
        displayCart();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    displayCart();
});

