# 🐛 Testing Guide - Intentional Bugs for Test Validation

This guide contains **buggy versions** of the TestShop site to verify your tests correctly detect failures.

## 📋 Available Bug Scenarios

Each bug scenario tests a specific test case to ensure it properly fails when expected.

### 1. Bug: Broken Login Authentication
**File:** `login-broken.html`
**What's broken:** Login accepts ANY password
**Expected:** `test_login_with_invalid_credentials` should PASS (catches the bug)
**Test:** Login with wrong password succeeds (BUG!)

### 2. Bug: Signup Password Validation Disabled
**File:** `signup-broken.html`
**What's broken:** Password mismatch validation doesn't work
**Expected:** `test_signup_password_mismatch` should FAIL (no error shown)
**Test:** Mismatched passwords accepted (BUG!)

### 3. Bug: Add to Cart Doesn't Update Count
**File:** `products-broken-cart.html`
**What's broken:** Cart count doesn't update
**Expected:** `test_add_product_to_cart` should FAIL (count not updated)
**Test:** Cart count stays 0 after adding items (BUG!)

### 4. Bug: Search Always Returns Empty
**File:** `products-broken-search.html`
**What's broken:** Search always returns 0 results
**Expected:** `test_product_search` should FAIL (no results found)
**Test:** Search returns nothing even for valid queries (BUG!)

### 5. Bug: Checkout Works Without Login
**File:** `cart-broken-auth.html`
**What's broken:** Checkout doesn't check if user is logged in
**Expected:** `test_checkout_requires_login` should FAIL
**Test:** Checkout proceeds without authentication (BUG!)

### 6. Bug: Mobile View Completely Broken
**File:** `index-broken-mobile.html`
**What's broken:** Mobile view has broken CSS
**Expected:** `test_site_works_on_mobile` should FAIL
**Test:** Elements not visible on mobile (BUG!)

### 7. Bug: Navigation Links Point to Wrong Pages
**File:** `index-broken-nav.html`
**What's broken:** Navigation links are broken
**Expected:** `test_navigation_between_pages` should FAIL
**Test:** Clicking links goes to wrong pages (BUG!)

### 8. Bug: Empty Cart Shows Summary
**File:** `cart-broken-empty.html`
**What's broken:** Empty cart doesn't show "empty" message
**Expected:** Empty cart validation should FAIL
**Test:** Cart summary shows when cart is empty (BUG!)

## 🧪 How to Test Each Bug

### Example: Test Broken Login
```bash
# 1. Update test to use buggy version
# In test_testshop.py, change:
TEST_SITE_URL = "file:///.../test-ecommerce-site/bugs"

# 2. Run the specific test
pytest tests/test_testshop.py::test_login_with_invalid_credentials -v

# 3. Expected: Test should FAIL (catches the bug!)
```

## 📊 Validation Matrix

| Bug Scenario | Test That Should Catch It | Expected Result |
|-------------|---------------------------|-----------------|
| Login accepts any password | test_login_with_invalid_credentials | ❌ FAIL |
| No password validation | test_signup_password_mismatch | ❌ FAIL |
| Cart count not updating | test_add_product_to_cart | ❌ FAIL |
| Search returns nothing | test_product_search | ❌ FAIL |
| No auth check on checkout | test_checkout_requires_login | ❌ FAIL |
| Mobile CSS broken | test_site_works_on_mobile | ❌ FAIL |
| Nav links broken | test_navigation_between_pages | ❌ FAIL |
| Empty cart shows summary | (new test needed) | ❌ FAIL |

## 💡 Why This Matters

**Good tests should:**
- ✅ PASS when app works correctly
- ❌ FAIL when app has bugs

**Testing your tests ensures:**
- Your assertions actually check things
- Your locators are correct
- Your waits are sufficient
- Your logic is sound

This is called **"Mutation Testing"** or **"Negative Testing"** - intentionally breaking things to verify tests catch them!

