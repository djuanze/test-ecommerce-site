// BUGGY VERSION - Products with intentional bugs

const products = [
    { id: 1, name: 'Laptop Pro', price: 999.99, emoji: '💻', category: 'Electronics' },
    { id: 2, name: 'Wireless Mouse', price: 29.99, emoji: '🖱️', category: 'Electronics' },
    { id: 3, name: 'Mechanical Keyboard', price: 149.99, emoji: '⌨️', category: 'Electronics' },
    { id: 4, name: 'USB-C Hub', price: 49.99, emoji: '🔌', category: 'Electronics' },
    { id: 5, name: 'Wireless Headphones', price: 199.99, emoji: '🎧', category: 'Electronics' },
    { id: 6, name: 'Smartphone', price: 799.99, emoji: '📱', category: 'Electronics' },
    { id: 7, name: 'Tablet', price: 499.99, emoji: '📱', category: 'Electronics' },
    { id: 8, name: 'Smart Watch', price: 299.99, emoji: '⌚', category: 'Electronics' },
    { id: 9, name: 'Backpack', price: 79.99, emoji: '🎒', category: 'Accessories' },
    { id: 10, name: 'Water Bottle', price: 24.99, emoji: '💧', category: 'Accessories' },
    { id: 11, name: 'Desk Lamp', price: 39.99, emoji: '💡', category: 'Home' },
    { id: 12, name: 'Office Chair', price: 249.99, emoji: '🪑', category: 'Furniture' }
];

// Display products
function displayProducts(productsToShow = products) {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    productsToShow.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <button class="btn btn-primary" onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;
        grid.appendChild(card);
    });
}

// BUG #1: Add to cart doesn't update the count!
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    // BUG: updateCartCount() is commented out!
    // updateCartCount();  ← BUG: Not calling this function!
    
    alert(`${product.name} added to cart!`);
}

// BUG #2: Search always returns empty results!
function searchProducts() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    // BUG: Filter logic is broken - always returns empty array!
    const filtered = products.filter(p => false); // ← BUG: Always false!
    
    displayProducts(filtered);
    
    // BUG: Shows "no results" for everything
    if (filtered.length === 0) {
        const grid = document.getElementById('products-grid');
        grid.innerHTML = '<p style="text-align: center; grid-column: 1/-1;">No products found. Try another search.</p>';
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchProducts();
            }
        });
    }
});

