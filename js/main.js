// Planet Beauty Clone - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Toast notification helper
    function showToast(message, duration = 3000) {
        // Remove existing toast if present
        const existingToast = document.querySelector('.toast-notification');
        if (existingToast) {
            existingToast.remove();
        }

        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background-color: #333;
            color: white;
            padding: 15px 30px;
            border-radius: 8px;
            z-index: 10000;
            font-size: 14px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            animation: slideUp 0.3s ease;
        `;
        
        // Add animation keyframes if not exists
        if (!document.querySelector('#toast-styles')) {
            const style = document.createElement('style');
            style.id = 'toast-styles';
            style.textContent = `
                @keyframes slideUp {
                    from { opacity: 0; transform: translateX(-50%) translateY(20px); }
                    to { opacity: 1; transform: translateX(-50%) translateY(0); }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }

    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            this.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-list a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        });
    });

    // Cart functionality
    let cartCount = 0;
    const cartCountElement = document.querySelector('.cart-count');
    const addToCartButtons = document.querySelectorAll('.btn-add-cart');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            cartCount++;
            if (cartCountElement) {
                cartCountElement.textContent = cartCount;
            }
            
            // Button feedback
            const originalText = this.textContent;
            this.textContent = 'Added!';
            this.style.backgroundColor = '#4caf50';
            
            // Show toast notification
            const productName = this.closest('.product-card').querySelector('.product-name').textContent;
            showToast(`${productName} added to cart!`);
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
            }, 1500);
        });
    });

    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            if (emailInput && emailInput.value) {
                showToast('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            }
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Search button functionality - toggle search overlay
    const searchBtn = document.querySelector('.search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            // Create and show search overlay
            let searchOverlay = document.querySelector('.search-overlay');
            if (!searchOverlay) {
                searchOverlay = document.createElement('div');
                searchOverlay.className = 'search-overlay';
                searchOverlay.innerHTML = `
                    <div class="search-modal">
                        <button class="search-close" aria-label="Close search">&times;</button>
                        <h3>Search Products</h3>
                        <form class="search-form">
                            <input type="text" placeholder="Search for products..." autofocus>
                            <button type="submit">Search</button>
                        </form>
                        <p class="search-hint">Try: "vitamin c serum", "foundation", "shampoo"</p>
                    </div>
                `;
                searchOverlay.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0,0,0,0.7);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10001;
                `;
                
                const modalStyle = `
                    background: white;
                    padding: 40px;
                    border-radius: 12px;
                    max-width: 500px;
                    width: 90%;
                    text-align: center;
                `;
                
                document.body.appendChild(searchOverlay);
                searchOverlay.querySelector('.search-modal').style.cssText = modalStyle;
                searchOverlay.querySelector('.search-close').style.cssText = `
                    position: absolute;
                    top: 10px;
                    right: 15px;
                    border: none;
                    background: none;
                    font-size: 28px;
                    cursor: pointer;
                    color: #666;
                `;
                searchOverlay.querySelector('.search-modal').style.position = 'relative';
                searchOverlay.querySelector('h3').style.cssText = 'margin-bottom: 20px; font-family: "Playfair Display", serif;';
                searchOverlay.querySelector('input').style.cssText = `
                    width: 100%;
                    padding: 15px;
                    font-size: 16px;
                    border: 2px solid #ddd;
                    border-radius: 8px;
                    margin-bottom: 15px;
                `;
                searchOverlay.querySelector('button[type="submit"]').style.cssText = `
                    padding: 12px 30px;
                    background: #d4a574;
                    color: white;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    font-weight: 600;
                `;
                searchOverlay.querySelector('.search-hint').style.cssText = 'color: #888; font-size: 13px; margin-top: 15px;';

                // Close handlers
                searchOverlay.querySelector('.search-close').addEventListener('click', () => searchOverlay.remove());
                searchOverlay.addEventListener('click', (e) => {
                    if (e.target === searchOverlay) searchOverlay.remove();
                });
                
                // Search form handler
                searchOverlay.querySelector('.search-form').addEventListener('submit', (e) => {
                    e.preventDefault();
                    const query = searchOverlay.querySelector('input').value;
                    if (query) {
                        searchOverlay.remove();
                        showToast(`Searching for: "${query}" (Demo mode)`);
                    }
                });
            }
        });
    }

    // Account button functionality - show login modal
    const accountBtn = document.querySelector('.account-btn');
    if (accountBtn) {
        accountBtn.addEventListener('click', function() {
            let accountOverlay = document.querySelector('.account-overlay');
            if (!accountOverlay) {
                accountOverlay = document.createElement('div');
                accountOverlay.className = 'account-overlay';
                accountOverlay.innerHTML = `
                    <div class="account-modal">
                        <button class="account-close" aria-label="Close">&times;</button>
                        <h3>Welcome Back</h3>
                        <form class="login-form">
                            <input type="email" placeholder="Email address" required>
                            <input type="password" placeholder="Password" required>
                            <button type="submit">Sign In</button>
                        </form>
                        <p class="account-divider">or</p>
                        <button class="create-account-btn">Create Account</button>
                    </div>
                `;
                accountOverlay.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0,0,0,0.7);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10001;
                `;
                
                document.body.appendChild(accountOverlay);
                accountOverlay.querySelector('.account-modal').style.cssText = `
                    background: white;
                    padding: 40px;
                    border-radius: 12px;
                    max-width: 400px;
                    width: 90%;
                    text-align: center;
                    position: relative;
                `;
                accountOverlay.querySelector('.account-close').style.cssText = `
                    position: absolute;
                    top: 10px;
                    right: 15px;
                    border: none;
                    background: none;
                    font-size: 28px;
                    cursor: pointer;
                    color: #666;
                `;
                accountOverlay.querySelector('h3').style.cssText = 'margin-bottom: 25px; font-family: "Playfair Display", serif;';
                accountOverlay.querySelectorAll('input').forEach(input => {
                    input.style.cssText = `
                        width: 100%;
                        padding: 15px;
                        font-size: 14px;
                        border: 2px solid #ddd;
                        border-radius: 8px;
                        margin-bottom: 15px;
                    `;
                });
                accountOverlay.querySelector('button[type="submit"]').style.cssText = `
                    width: 100%;
                    padding: 15px;
                    background: #d4a574;
                    color: white;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    font-weight: 600;
                    font-size: 14px;
                `;
                accountOverlay.querySelector('.account-divider').style.cssText = 'color: #888; margin: 20px 0;';
                accountOverlay.querySelector('.create-account-btn').style.cssText = `
                    width: 100%;
                    padding: 15px;
                    background: white;
                    color: #333;
                    border: 2px solid #333;
                    border-radius: 8px;
                    cursor: pointer;
                    font-weight: 600;
                    font-size: 14px;
                `;

                // Close handlers
                accountOverlay.querySelector('.account-close').addEventListener('click', () => accountOverlay.remove());
                accountOverlay.addEventListener('click', (e) => {
                    if (e.target === accountOverlay) accountOverlay.remove();
                });
                
                // Form handlers
                accountOverlay.querySelector('.login-form').addEventListener('submit', (e) => {
                    e.preventDefault();
                    accountOverlay.remove();
                    showToast('Welcome back! (Demo mode)');
                });
                accountOverlay.querySelector('.create-account-btn').addEventListener('click', () => {
                    accountOverlay.remove();
                    showToast('Create account feature coming soon!');
                });
            }
        });
    }

    // Cart button functionality - show cart drawer
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', function() {
            let cartOverlay = document.querySelector('.cart-overlay');
            if (!cartOverlay) {
                cartOverlay = document.createElement('div');
                cartOverlay.className = 'cart-overlay';
                
                const cartContent = cartCount === 0 
                    ? `<p class="empty-cart">Your cart is empty</p><a href="#featured" class="shop-now-link">Start Shopping</a>`
                    : `<p class="cart-items">You have ${cartCount} item(s) in your cart</p><button class="checkout-btn">Proceed to Checkout</button>`;
                
                cartOverlay.innerHTML = `
                    <div class="cart-drawer">
                        <div class="cart-header">
                            <h3>Your Cart</h3>
                            <button class="cart-close" aria-label="Close cart">&times;</button>
                        </div>
                        <div class="cart-content">
                            ${cartContent}
                        </div>
                    </div>
                `;
                cartOverlay.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0,0,0,0.5);
                    z-index: 10001;
                `;
                
                document.body.appendChild(cartOverlay);
                cartOverlay.querySelector('.cart-drawer').style.cssText = `
                    position: absolute;
                    right: 0;
                    top: 0;
                    bottom: 0;
                    width: 350px;
                    max-width: 100%;
                    background: white;
                    padding: 20px;
                    box-shadow: -5px 0 15px rgba(0,0,0,0.1);
                    animation: slideIn 0.3s ease;
                `;
                cartOverlay.querySelector('.cart-header').style.cssText = `
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border-bottom: 1px solid #eee;
                    padding-bottom: 15px;
                    margin-bottom: 20px;
                `;
                cartOverlay.querySelector('h3').style.cssText = 'font-family: "Playfair Display", serif; margin: 0;';
                cartOverlay.querySelector('.cart-close').style.cssText = `
                    border: none;
                    background: none;
                    font-size: 28px;
                    cursor: pointer;
                    color: #666;
                `;
                cartOverlay.querySelector('.cart-content').style.cssText = 'text-align: center; padding-top: 40px;';
                
                if (cartCount === 0) {
                    cartOverlay.querySelector('.empty-cart').style.cssText = 'color: #888; margin-bottom: 20px;';
                    cartOverlay.querySelector('.shop-now-link').style.cssText = `
                        display: inline-block;
                        padding: 12px 30px;
                        background: #d4a574;
                        color: white;
                        border-radius: 8px;
                        text-decoration: none;
                        font-weight: 600;
                    `;
                } else {
                    cartOverlay.querySelector('.cart-items').style.cssText = 'margin-bottom: 20px;';
                    cartOverlay.querySelector('.checkout-btn').style.cssText = `
                        width: 100%;
                        padding: 15px;
                        background: #2c2c2c;
                        color: white;
                        border: none;
                        border-radius: 8px;
                        cursor: pointer;
                        font-weight: 600;
                    `;
                }

                // Add slide animation
                if (!document.querySelector('#cart-styles')) {
                    const style = document.createElement('style');
                    style.id = 'cart-styles';
                    style.textContent = `
                        @keyframes slideIn {
                            from { transform: translateX(100%); }
                            to { transform: translateX(0); }
                        }
                    `;
                    document.head.appendChild(style);
                }

                // Close handlers
                cartOverlay.querySelector('.cart-close').addEventListener('click', () => cartOverlay.remove());
                cartOverlay.addEventListener('click', (e) => {
                    if (e.target === cartOverlay) cartOverlay.remove();
                });
                
                // Shop now link handler
                const shopNowLink = cartOverlay.querySelector('.shop-now-link');
                if (shopNowLink) {
                    shopNowLink.addEventListener('click', () => cartOverlay.remove());
                }
                
                // Checkout button handler
                const checkoutBtn = cartOverlay.querySelector('.checkout-btn');
                if (checkoutBtn) {
                    checkoutBtn.addEventListener('click', () => {
                        cartOverlay.remove();
                        showToast('Checkout feature coming soon!');
                    });
                }
            }
        });
    }

    console.log('Planet Beauty Clone website loaded successfully!');
});
