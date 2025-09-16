document.addEventListener('DOMContentLoaded', function() {
    // Initialize the product grid
    initProductGrid();
    
    // Initialize product filters
    initProductFilters();
    
    // Initialize cart count
    updateCartCount();
    
    // Initialize newsletter form
    initNewsletterForm();
});

// Function to initialize the product grid
function initProductGrid() {
    const productGrid = document.getElementById('product-grid');
    if (!productGrid) return;
    
    const products = getAllProducts();
    
    // Clear the product grid
    productGrid.innerHTML = '';
    
    // Add products to the grid
    products.forEach(product => {
        productGrid.appendChild(createProductCard(product));
    });
}

// Function to create a product card
function createProductCard(product) {
    const discountPercentage = calculateDiscountPercentage(product.originalPrice, product.price);
    
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-category', product.category);
    card.setAttribute('data-id', product.id);
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge}</span>` : ''}
            <div class="product-actions">
                <button class="product-action-btn quick-view" title="Quick View" onclick="quickViewProduct(${product.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="product-action-btn add-to-cart" title="Add to Cart" onclick="addToCartFromGrid(${product.id})">
                    <i class="fas fa-shopping-cart"></i>
                </button>
                <button class="product-action-btn add-to-wishlist" title="Add to Wishlist">
                    <i class="far fa-heart"></i>
                </button>
            </div>
        </div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h3 class="product-title"><a href="product-detail.html?id=${product.id}">${product.name}</a></h3>
            <div class="product-rating">
                ${'★'.repeat(Math.floor(product.rating))}${product.rating % 1 >= 0.5 ? '½' : ''}
                <span class="rating-count">(${product.reviewCount})</span>
            </div>
            <div class="product-price">
                <span class="current-price">${formatPrice(product.price)}</span>
                ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
            </div>
        </div>
    `;
    
    return card;
}

// Function to initialize product filters
function initProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    if (!filterButtons.length) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            const filter = this.getAttribute('data-filter');
            
            // Filter products
            filterProducts(filter);
        });
    });
}

// Function to filter products
function filterProducts(category) {
    const productCards = document.querySelectorAll('.product-card');
    if (!productCards.length) return;
    
    productCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Function to add product to cart from product grid
function addToCartFromGrid(productId) {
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

// Function to initialize newsletter form
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        if (email) {
            // In a real application, you would send this to a server
            console.log('Newsletter subscription for:', email);
            
            // Clear input
            emailInput.value = '';
            
            // Show success message
            showNotification('Thank you for subscribing to our newsletter!');
        }
    });
}

// Function for quick view product (modal)
function quickViewProduct(productId) {
    const product = getProductById(productId);
    if (!product) return;
    
    // Check if modal container exists, if not create it
    let modalContainer = document.querySelector('#quick-view-modal');
    
    if (!modalContainer) {
        modalContainer = document.createElement('div');
        modalContainer.id = 'quick-view-modal';
        modalContainer.className = 'modal';
        document.body.appendChild(modalContainer);
    }
    
    // Create modal content
    modalContainer.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <div class="quick-view-container">
                <div class="quick-view-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="quick-view-details">
                    <h2>${product.name}</h2>
                    <div class="product-rating">
                        ${'★'.repeat(Math.floor(product.rating))}${product.rating % 1 >= 0.5 ? '½' : ''}
                        <span class="rating-count">(${product.reviewCount})</span>
                    </div>
                    <div class="product-price">
                        <span class="current-price">${formatPrice(product.price)}</span>
                        ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
                    </div>
                    <div class="product-description">
                        <p>${product.description}</p>
                    </div>
                    <div class="product-actions">
                        <div class="quantity-selector">
                            <button class="quantity-btn minus">-</button>
                            <input type="number" id="quick-view-quantity" value="1" min="1" max="10">
                            <button class="quantity-btn plus">+</button>
                        </div>
                        <button class="btn add-to-cart-btn" onclick="addToCartFromQuickView(${product.id})">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                        <a href="product-detail.html?id=${product.id}" class="btn outline">View Details</a>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add styles for quick view modal
    if (!document.querySelector('#quick-view-styles')) {
        const style = document.createElement('style');
        style.id = 'quick-view-styles';
        style.textContent = `
            .quick-view-container {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 30px;
            }
            
            .quick-view-image img {
                width: 100%;
                height: auto;
                border-radius: 8px;
            }
            
            .quick-view-details h2 {
                font-size: 1.5rem;
                margin-bottom: 15px;
                color: var(--dark-color);
            }
            
            .modal-content {
                max-width: 900px;
                width: 90%;
            }
            
            @media (max-width: 768px) {
                .quick-view-container {
                    grid-template-columns: 1fr;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Show modal
    modalContainer.classList.add('active');
    
    // Add event listeners
    const closeBtn = modalContainer.querySelector('.close-modal');
    closeBtn.addEventListener('click', function() {
        modalContainer.classList.remove('active');
    });
    
    // Close modal when clicking outside content
    modalContainer.addEventListener('click', function(e) {
        if (e.target === modalContainer) {
            modalContainer.classList.remove('active');
        }
    });
    
    // Quantity buttons functionality
    const minusBtn = modalContainer.querySelector('.quantity-btn.minus');
    const plusBtn = modalContainer.querySelector('.quantity-btn.plus');
    const quantityInput = modalContainer.querySelector('#quick-view-quantity');
    
    minusBtn.addEventListener('click', function() {
        if (quantityInput.value > 1) {
            quantityInput.value = parseInt(quantityInput.value) - 1;
        }
    });
    
    plusBtn.addEventListener('click', function() {
        if (quantityInput.value < 10) {
            quantityInput.value = parseInt(quantityInput.value) + 1;
        }
    });
}

// Function to add product to cart from quick view
function addToCartFromQuickView(productId) {
    const product = getProductById(productId);
    if (!product) return;
    
    // Get quantity from input
    const quantityInput = document.querySelector('#quick-view-quantity');
    const quantity = parseInt(quantityInput.value) || 1;
    
    // Get cart from local storage or initialize empty cart
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product already exists in cart
    const existingProductIndex = cart.findIndex(item => item.id === product.id);
    
    if (existingProductIndex !== -1) {
        // Increment quantity if product already in cart
        cart[existingProductIndex].quantity += quantity;
    } else {
        // Add new product to cart
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    // Save cart to local storage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Close modal
    const modal = document.querySelector('#quick-view-modal');
    if (modal) {
        modal.classList.remove('active');
    }
    
    // Show notification
    showNotification(`${product.name} added to cart!`);
}