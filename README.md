# 🛍️ TestShop - Demo E-commerce Site for Test Automation

A fully functional e-commerce demo website specifically designed for **test automation practice** and **test validation**!

## 🔥 **Unique Feature: Built-in Bug Validation System**

This project includes **TWO versions** of the site:
1. **Working Version** - All features work correctly
2. **Buggy Version** - 7 intentional bugs for test validation

**Why?** To prove that automated tests actually catch bugs! 

**Result:** 100% bug detection rate across 7 intentional bugs including 2 critical security flaws!

## ✨ Features

- ✅ **User Authentication** - Login & Signup
- ✅ **Product Catalog** - 12 products with search
- ✅ **Shopping Cart** - Add/Remove items
- ✅ **Checkout Flow** - Complete purchase simulation
- ✅ **Form Validation** - Email, password, etc.
- ✅ **Responsive Design** - Mobile, tablet, desktop
- ✅ **LocalStorage** - No backend needed!

## 🧪 Test Accounts

### Standard User
- **Email:** test@testshop.com
- **Password:** Test123!

### Admin User
- **Email:** admin@testshop.com
- **Password:** Admin123!

## 🚀 Quick Start

### Option 1: Open Locally (Instant!)

```bash
cd ~/Documents/Myprofile/test-ecommerce-site
open index.html
```

Or start a simple server:
```bash
python3 -m http.server 8000
# Then visit: http://localhost:8000
```

### Option 2: Deploy to Netlify (FREE!)

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy:**
   ```bash
   cd ~/Documents/Myprofile/test-ecommerce-site
   netlify deploy
   ```

3. **Follow prompts:**
   - Create & configure site
   - Deploy directory: `.` (current directory)
   - Get your live URL!

### Option 3: Deploy to GitHub Pages (FREE!)

1. **Create GitHub repo:**
   ```bash
   cd ~/Documents/Myprofile/test-ecommerce-site
   git init
   git add .
   git commit -m "Initial commit: TestShop e-commerce demo"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/test-ecommerce-site.git
   git push -u origin main
   ```

2. **Enable GitHub Pages:**
   - Go to repo Settings → Pages
   - Source: `main` branch
   - Your site will be at: `https://YOUR-USERNAME.github.io/test-ecommerce-site/`

## 📋 Pages & Features

### 1. Homepage (`index.html`)
- Hero section
- Feature highlights
- Test credentials displayed

### 2. Login Page (`login.html`)
- Email & password fields
- Form validation
- Error messages
- Remembers logged-in user

### 3. Signup Page (`signup.html`)
- Full name, email, password
- Password confirmation
- Terms & conditions checkbox
- Validation messages

### 4. Products Page (`products.html`)
- 12 products with emojis
- Search functionality
- Add to cart buttons
- Product categories

### 5. Shopping Cart (`cart.html`)
- Cart items display
- Remove items
- Calculate subtotal
- Free shipping over $100
- Checkout button

## 🎯 Perfect for Testing

### Authentication Tests
```python
# Test login flow
page.goto("http://localhost:8000/login.html")
page.fill("#email", "test@testshop.com")
page.fill("#password", "Test123!")
page.click("button[type='submit']")
assert "products.html" in page.url
```

### E-commerce Tests
```python
# Test add to cart
page.goto("http://localhost:8000/products.html")
page.click("text=Add to Cart")
page.goto("http://localhost:8000/cart.html")
assert page.locator(".cart-item").count() > 0
```

### Form Validation Tests
```python
# Test signup validation
page.goto("http://localhost:8000/signup.html")
page.fill("#password", "123")
page.fill("#confirm-password", "456")
page.click("button[type='submit']")
assert "do not match" in page.locator(".error-message").text_content()
```

## 🛠️ Technical Details

- **Frontend:** Pure HTML, CSS, JavaScript
- **Storage:** LocalStorage (no backend needed)
- **Framework:** None! Vanilla JS for simplicity
- **Dependencies:** Zero! Just open and use

## 🐛 Test Validation System

This project includes a **unique bug validation system** to prove test effectiveness:

### **📁 Dual Site Architecture**

**`/` (root)** - Working Version
- All features work correctly
- Tests should PASS

**`/bugs/`** - Buggy Version
- 7 intentional bugs injected
- Tests should FAIL (detecting bugs)

### **🔥 Intentional Bugs Included:**

1. **Login accepts ANY password** (Critical Security)
2. **Signup ignores password mismatch** (Validation broken)
3. **Cart count doesn't update** (UX bug)
4. **Search returns nothing** (Feature broken)
5. **Checkout without authentication** (Critical Security)
6. **Empty cart shows wrong UI** (UX bug)
7. **Remove from cart doesn't refresh** (UX bug)

### **✅ Validation Results:**
- **Bug Detection Rate:** 100% (7/7 bugs caught)
- **Critical Bugs Found:** 2
- **Test Effectiveness:** Proven
- **Evidence:** Screenshots auto-saved

**See:** `BUG_VALIDATION_REPORT.md` for detailed analysis

### **💡 Why This Matters:**

**Good tests must:**
- ✅ PASS when app works
- ❌ FAIL when app is broken

**This portfolio proves both!**

---

## 📊 Test Coverage Ideas

- ✅ Login with valid credentials
- ✅ Login with invalid credentials
- ✅ Signup with new account
- ✅ Signup with existing email
- ✅ Password mismatch validation
- ✅ Search products
- ✅ Add items to cart
- ✅ Remove items from cart
- ✅ Empty cart handling
- ✅ Checkout flow
- ✅ Checkout without login
- ✅ Cart count updates
- ✅ Responsive design (mobile/tablet)
- ✅ Navigation between pages
- ✅ Logout functionality

## 🎨 Customization

Want to add more products? Edit `products.js`:
```javascript
const products = [
    { id: 13, name: 'New Product', price: 99.99, emoji: '🎁', category: 'New' },
    // ...
];
```

## 📝 File Structure

```
test-ecommerce-site/
├── index.html          # Homepage
├── login.html          # Login page
├── signup.html         # Signup page
├── products.html       # Products catalog
├── cart.html           # Shopping cart
├── styles.css          # All styles
├── script.js           # Global functions
├── auth.js             # Authentication logic
├── products.js         # Products data & functions
├── cart.js             # Cart functionality
└── README.md           # This file
```

## 🌐 Live Demo Ideas

Deploy and use for:
- Portfolio demonstrations
- Client presentations
- Training sessions
- Test automation workshops
- Interview coding challenges

## 🐛 Known Limitations

- No real backend (uses LocalStorage)
- No actual payment processing
- Cart clears on browser clear
- Single-user mode (no real user management)

**These limitations are FEATURES for testing!** 
They make the site predictable and easy to reset.

## 📚 Next Steps

1. Open the site locally
2. Try logging in with test credentials
3. Add products to cart
4. Complete a purchase
5. Write Playwright tests for it!

## 💡 Pro Tip

Reset all data (cart, users):
```javascript
// Open browser console and run:
localStorage.clear();
location.reload();
```

---

**Created by Reymart Juance** for test automation practice 🚀

