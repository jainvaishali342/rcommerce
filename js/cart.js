document.addEventListener('DOMContentLoaded', function() {
    // Initialize the cart page
    initCartPage();
    
    // Initialize cart count
    updateCartCount();
});

// Function to initialize the cart page
function initCartPage() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartEmptyMessage = document.getElementById('cart-empty');
    const cartFooter = document.getElementById('cart-footer');
    const recommendedProducts = document.getElementById('recommended-products');
    
    if (!cartItemsContainer) return;
    
    // Get cart from local storage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if cart is empty
    if (cart.length === 0) {
        if (cartEmptyMessage) cartEmptyMessage.style.display = 'block';
        if (cartFooter) cartFooter.style.display = 'none';
        if (recommendedProducts) recommendedProducts.style.display = 'block';
        return;
    }
    
    // Hide empty cart message and show cart footer
    if (cartEmptyMessage) cartEmptyMessage.style.display = 'none';
    if (cartFooter) cartFooter.style.display = 'block';
    
    // Clear cart items container
    cartItemsContainer.innerHTML = '';
    
    // Add cart items to container
    cart.forEach(item => {
        const cartItem = createCartItem(item);
        cartItemsContainer.appendChild(cartItem);
    });
    
    // Update cart totals
    updateCartTotals();
    
    // Initialize recommended products
    initRecommendedProducts();
}

// Function to create a cart item
function createCartItem(item) {
    const product = getProductById(item.id) || item;
    
    // Create cart item element
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.setAttribute('data-id', item.id);
    
    cartItem.innerHTML = `
        <div class="cart-item-image">
            <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-details">
            <h3 class="cart-item-title">${item.name}</h3>
            <div class="cart-item-price">${formatPrice(item.price)}</div>
        </div>
        <div class="cart-item-quantity">
            <button class="quantity-btn minus" data-id="${item.id}">-</button>
            <input type="number" value="${item.quantity}" min="1" max="10" data-id="${item.id}">
            <button class="quantity-btn plus" data-id="${item.id}">+</button>
        </div>
        <div class="cart-item-subtotal">
            ${formatPrice(item.price * item.quantity)}
        </div>
        <button class="cart-item-remove" data-id="${item.id}">
            <i class="fas fa-trash"></i>
        </button>
    `;
    
    // Add event listeners
    const minusBtn = cartItem.querySelector('.quantity-btn.minus');
    const plusBtn = cartItem.querySelector('.quantity-btn.plus');
    const quantityInput = cartItem.querySelector('input[type="number"]');
    const removeBtn = cartItem.querySelector('.cart-item-remove');
    
    minusBtn.addEventListener('click', function() {
        updateCartItemQuantity(item.id, -1);
    });
    
    plusBtn.addEventListener('click', function() {
        updateCartItemQuantity(item.id, 1);
    });
    
    quantityInput.addEventListener('change', function() {
        updateCartItemQuantity(item.id, 0, parseInt(this.value));
    });
    
    removeBtn.addEventListener('click', function() {
        removeCartItem(item.id);
    });
    
    return cartItem;
}

// Function to update cart item quantity
function updateCartItemQuantity(productId, change, newQuantity = null) {
    // Get cart from local storage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Find product in cart
    const productIndex = cart.findIndex(item => item.id === productId);
    
    if (productIndex === -1) return;
    
    if (newQuantity !== null) {
        // Set new quantity directly
        cart[productIndex].quantity = Math.max(1, Math.min(10, newQuantity));
    } else {
        // Update quantity based on change
        cart[productIndex].quantity = Math.max(1, Math.min(10, cart[productIndex].quantity + change));
    }
    
    // Save cart to local storage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart UI
    updateCartUI();
}

// Function to remove cart item
function removeCartItem(productId) {
    // Get cart from local storage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Remove product from cart
    cart = cart.filter(item => item.id !== productId);
    
    // Save cart to local storage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart UI
    updateCartUI();
    
    // Show notification
    showNotification('Item removed from cart!');
}

// Function to update cart UI
function updateCartUI() {
    // Update cart count
    updateCartCount();
    
    // Reinitialize cart page
    initCartPage();
}

// Function to update cart totals
function updateCartTotals() {
    const subtotalElement = document.getElementById('cart-subtotal');
    const shippingElement = document.getElementById('cart-shipping');
    const taxElement = document.getElementById('cart-tax');
    const totalElement = document.getElementById('cart-total');
    
    if (!subtotalElement || !totalElement) return;
    
    // Get cart from local storage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Calculate subtotal
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    // Calculate shipping (free over $50, otherwise $5)
    const shipping = subtotal > 50 ? 0 : 5;
    
    // Calculate tax (8%)
    const tax = subtotal * 0.08;
    
    // Calculate total
    const total = subtotal + shipping + tax;
    
    // Update elements
    subtotalElement.textContent = formatPrice(subtotal);
    if (shippingElement) shippingElement.textContent = formatPrice(shipping);
    if (taxElement) taxElement.textContent = formatPrice(tax);
    totalElement.textContent = formatPrice(total);
}

// Function to initialize recommended products
function initRecommendedProducts() {
    const recommendedContainer = document.getElementById('recommended-products-grid');
    if (!recommendedContainer) return;
    
    // Get all products
    const allProducts = getAllProducts();
    
    // Get random products (4)
    const randomProducts = getRandomProducts(allProducts, 4);
    
    // Clear container
    recommendedContainer.innerHTML = '';
    
    // Add products to container
    randomProducts.forEach(product => {
        recommendedContainer.appendChild(createProductCard(product));
    });
}

// Function to get random products
function getRandomProducts(products, count) {
    const shuffled = [...products].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

// Function to create a product card (simplified version for recommended products)
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-id', product.id);
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-actions">
                <button class="product-action-btn add-to-cart" title="Add to Cart" onclick="addToCartFromRecommended(${product.id})">
                    <i class="fas fa-shopping-cart"></i>
                </button>
            </div>
        </div>
        <div class="product-info">
            <h3 class="product-title"><a href="product-detail.html?id=${product.id}">${product.name}</a></h3>
            <div class="product-price">
                <span class="current-price">${formatPrice(product.price)}</span>
                ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
            </div>
        </div>
    `;
    
    return card;
}

// Function to add product to cart from recommended products
function addToCartFromRecommended(productId) {
    const product = getProductById(productId);
    if (!product) return;
    
    // Get cart from local storage or initialize empty cart
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product already exists in cart
    const existingProductIndex = cart.findIndex(item => item.id === product.id);
    
    if (existingProductIndex !== -1) {
        // Increment quantity if product already in cart
        cart[existingProductIndex].quantity += 1;
    } else {
        // Add new product to cart
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    // Save cart to local storage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Update cart UI if on cart page
    if (document.getElementById('cart-items')) {
        updateCartUI();
    }
    
    // Show notification
    showNotification(`${product.name} added to cart!`);
}

// Function to update cart count
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    if (!cartCountElements.length) return;
    
    // Get cart from local storage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Calculate total quantity
    const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);
    
    // Update cart count elements
    cartCountElements.forEach(element => {
        element.textContent = totalQuantity;
    });
}

// Function to clear cart
function clearCart() {
    // Clear cart in local storage
    localStorage.removeItem('cart');
    
    // Update cart UI
    updateCartUI();
    
    // Show notification
    showNotification('Cart cleared!');
}

// Function to proceed to checkout
function proceedToCheckout() {
    // Get cart from local storage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if cart is empty
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    // Redirect to checkout page
    window.location.href = 'checkout.html';
}

// Function to show notification
function showNotification(message) {
    // Check if notification container exists, if not create it
    let notificationContainer = document.querySelector('.notification-container');
    
    if (!notificationContainer) {
        notificationContainer = document.createElement('div');
        notificationContainer.className = 'notification-container';
        document.body.appendChild(notificationContainer);
        
        // Add styles for notification container
        const style = document.createElement('style');
        style.textContent = `
            .notification-container {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 1000;
            }
            
            .notification {
                background-color: #2ecc71;
                color: white;
                padding: 15px 20px;
                margin-bottom: 10px;
                border-radius: 4px;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
                display: flex;
                justify-content: space-between;
                align-items: center;
                min-width: 300px;
                transform: translateX(100%);
                opacity: 0;
                transition: transform 0.3s ease, opacity 0.3s ease;
            }
            
            .notification.show {
                transform: translateX(0);
                opacity: 1;
            }
            
            .notification .close-btn {
                background: none;
                border: none;
                color: white;
                cursor: pointer;
                font-size: 1.2rem;
                margin-left: 10px;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <span>${message}</span>
        <button class="close-btn">&times;</button>
    `;
    
    // Add notification to container
    notificationContainer.appendChild(notification);
    
    // Show notification with animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Add event listener to close button
    notification.querySelector('.close-btn').addEventListener('click', function() {
        closeNotification(notification);
    });
    
    // Auto close notification after 3 seconds
    setTimeout(() => {
        closeNotification(notification);
    }, 3000);
}

// Function to close notification
function closeNotification(notification) {
    notification.classList.remove('show');
    
    // Remove notification from DOM after animation
    setTimeout(() => {
        notification.remove();
    }, 300);
}

// Add event listeners to cart buttons
document.addEventListener('DOMContentLoaded', function() {
    const clearCartBtn = document.getElementById('clear-cart');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', proceedToCheckout);
    }
});