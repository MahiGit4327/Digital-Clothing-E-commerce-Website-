/**
 * ShopHub - Shared JavaScript Utilities
 * 
 * Purpose: Common functions used across all pages
 * Features: Authentication, state management, utility functions
 */

/**
 * Check if user is authenticated
 * Redirects to login page if not authenticated
 */
function checkAuth() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    
    // If not logged in and not on auth page, redirect to login
    if (!user || !user.isLoggedIn) {
        if (!window.location.pathname.includes('index.html')) {
            window.location.href = 'index.html';
        }
    }
}

/**
 * Get current user data
 * @returns {Object|null} Current user object or null
 */
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser'));
}

/**
 * Log out current user
 * Clears user data and redirects to login
 */
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

/**
 * Get cart items
 * @returns {Array} Array of cart items
 */
function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

/**
 * Save cart to localStorage
 * @param {Array} cart - Cart items array
 */
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

/**
 * Get total cart items count
 * @returns {number} Total number of items in cart
 */
function getCartCount() {
    const cart = getCart();
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}

/**
 * Get orders history
 * @returns {Array} Array of order objects
 */
function getOrders() {
    return JSON.parse(localStorage.getItem('orders') || '[]');
}

/**
 * Save order to history
 * @param {Object} order - Order object
 */
function saveOrder(order) {
    const orders = getOrders();
    orders.unshift(order);
    localStorage.setItem('orders', JSON.stringify(orders));
}

/**
 * Get recently viewed products
 * @returns {Array} Array of product IDs
 */
function getRecentlyViewed() {
    return JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
}

/**
 * Add product to recently viewed
 * @param {number} productId - Product ID
 */
function addToRecentlyViewed(productId) {
    let recentlyViewed = getRecentlyViewed();
    
    // Remove if already exists
    recentlyViewed = recentlyViewed.filter(id => id !== productId);
    
    // Add to beginning
    recentlyViewed.unshift(productId);
    
    // Keep only last 10
    recentlyViewed = recentlyViewed.slice(0, 10);
    
    localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
}

/**
 * Format price to Indian Rupee format
 * @param {number} price - Price value
 * @returns {string} Formatted price string
 */
function formatPrice(price) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(price);
}

/**
 * Format date to readable format
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} Formatted date string
 */
function formatDate(date) {
    const d = new Date(date);
    return d.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });
}

/**
 * Calculate final price after discount
 * @param {number} price - Original price
 * @param {number} discount - Discount percentage
 * @returns {number} Final price
 */
function calculateFinalPrice(price, discount) {
    return price - (price * discount / 100);
}

/**
 * Validate email address
 * @param {string} email - Email address to validate
 * @returns {boolean} True if valid, false otherwise
 */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Validate phone number (Indian format)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid, false otherwise
 */
function validatePhone(phone) {
    const re = /^[6-9]\d{9}$/;
    return re.test(phone.replace(/\s+/g, ''));
}

/**
 * Show toast notification
 * @param {string} message - Message to display
 * @param {string} type - Toast type (success, error, info)
 */
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    
    const icon = type === 'success' ? 'check-circle' : 
                 type === 'error' ? 'exclamation-circle' : 
                 'info-circle';
    
    toast.innerHTML = `<i class="fas fa-${icon}"></i> ${message}`;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/**
 * Debounce function for search and other inputs
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} length - Maximum length
 * @returns {string} Truncated text
 */
function truncateText(text, length) {
    if (text.length <= length) return text;
    return text.substring(0, length) + '...';
}

/**
 * Generate random order ID
 * @returns {string} Random order ID
 */
function generateOrderId() {
    return 'ORD' + Date.now() + Math.floor(Math.random() * 1000);
}

/**
 * Calculate estimated delivery date
 * @param {boolean} freeDelivery - Whether delivery is free
 * @returns {Date} Estimated delivery date
 */
function getEstimatedDeliveryDate(freeDelivery = false) {
    const date = new Date();
    const daysToAdd = freeDelivery ? 3 : 5;
    date.setDate(date.getDate() + daysToAdd);
    return date;
}

/**
 * Filter products by search query
 * @param {Array} products - Products array
 * @param {string} query - Search query
 * @returns {Array} Filtered products
 */
function filterProducts(products, query) {
    const searchLower = query.toLowerCase().trim();
    
    if (!searchLower) return products;
    
    return products.filter(product => {
        return product.name.toLowerCase().includes(searchLower) ||
               product.category.toLowerCase().includes(searchLower) ||
               product.description.toLowerCase().includes(searchLower) ||
               product.keywords.some(keyword => 
                   keyword.toLowerCase().includes(searchLower)
               );
    });
}

/**
 * Sort products by various criteria
 * @param {Array} products - Products array
 * @param {string} sortBy - Sort criteria (price-low, price-high, discount, popular)
 * @returns {Array} Sorted products
 */
function sortProducts(products, sortBy) {
    const sorted = [...products];
    
    switch(sortBy) {
        case 'price-low':
            return sorted.sort((a, b) => {
                const priceA = calculateFinalPrice(a.price, a.discount);
                const priceB = calculateFinalPrice(b.price, b.discount);
                return priceA - priceB;
            });
        
        case 'price-high':
            return sorted.sort((a, b) => {
                const priceA = calculateFinalPrice(a.price, a.discount);
                const priceB = calculateFinalPrice(b.price, b.discount);
                return priceB - priceA;
            });
        
        case 'discount':
            return sorted.sort((a, b) => b.discount - a.discount);
        
        case 'popular':
            return sorted.sort((a, b) => {
                if (a.popular && !b.popular) return -1;
                if (!a.popular && b.popular) return 1;
                return 0;
            });
        
        default:
            return sorted;
    }
}

/**
 * Get product by ID
 * @param {number} productId - Product ID
 * @returns {Object|null} Product object or null
 */
function getProductById(productId) {
    if (typeof products === 'undefined') {
        console.error('Products data not loaded');
        return null;
    }
    return products.find(p => p.id === productId) || null;
}

/**
 * Initialize page with common setup
 */
function initializePage() {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Log page view (for analytics simulation)
    const currentUser = getCurrentUser();
    if (currentUser) {
        console.log(`Page view by: ${currentUser.email}`);
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePage);
} else {
    initializePage();
}

/**
 * Local Storage Management
 * Helper functions for managing localStorage data
 */

const StorageKeys = {
    USER: 'currentUser',
    CART: 'cart',
    ORDERS: 'orders',
    RECENTLY_VIEWED: 'recentlyViewed',
    TEMP_EMAIL: 'tempEmail'
};

/**
 * Clear all app data from localStorage
 * Useful for testing and debugging
 */
function clearAllData() {
    if (confirm('This will clear all your data including cart and orders. Continue?')) {
        Object.values(StorageKeys).forEach(key => {
            localStorage.removeItem(key);
        });
        window.location.href = 'index.html';
    }
}

/**
 * Export user data as JSON
 * @returns {Object} User data object
 */
function exportUserData() {
    return {
        user: getCurrentUser(),
        cart: getCart(),
        orders: getOrders(),
        recentlyViewed: getRecentlyViewed()
    };
}

/**
 * Get cart summary
 * @returns {Object} Cart summary with totals
 */
function getCartSummary() {
    const cart = getCart();
    let subtotal = 0;
    let totalDiscount = 0;
    let deliveryCharge = 0;
    
    cart.forEach(item => {
        const product = getProductById(item.id);
        if (product) {
            const itemPrice = product.price * item.quantity;
            const itemDiscount = (product.price * product.discount / 100) * item.quantity;
            
            subtotal += itemPrice;
            totalDiscount += itemDiscount;
            
            if (!product.freeDelivery) {
                deliveryCharge += 40;
            }
        }
    });
    
    const total = subtotal - totalDiscount + deliveryCharge;
    
    return {
        subtotal,
        discount: totalDiscount,
        deliveryCharge,
        total,
        itemCount: cart.reduce((sum, item) => sum + item.quantity, 0)
    };
}

// Export functions for use in modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        checkAuth,
        getCurrentUser,
        logout,
        getCart,
        saveCart,
        getCartCount,
        getOrders,
        saveOrder,
        getRecentlyViewed,
        addToRecentlyViewed,
        formatPrice,
        formatDate,
        calculateFinalPrice,
        validateEmail,
        validatePhone,
        showToast,
        debounce,
        truncateText,
        generateOrderId,
        getEstimatedDeliveryDate,
        filterProducts,
        sortProducts,
        getProductById,
        clearAllData,
        exportUserData,
        getCartSummary,
        StorageKeys
    };
}