document.addEventListener('DOMContentLoaded', function() {
    // Initialize the product detail page
    initProductDetailPage();
    
    // Initialize cart count
    updateCartCount();
});

// Function to initialize the product detail page
function initProductDetailPage() {
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (!productId) {
        // Redirect to home page if no product ID
        window.location.href = 'index.html';
        return;
    }
    
    // Get product data
    const product = getProductById(productId);
    
    if (!product) {
        // Redirect to home page if product not found
        window.location.href = 'index.html';
        return;
    }
    
    // Update page title
    document.title = `${product.name} - RCommerce`;
    
    // Update product details
    updateProductDetails(product);
    
    // Initialize product tabs
    initProductTabs();
    
    // Initialize related products
    initRelatedProducts(product.category);
}

// Function to update product details
function updateProductDetails(product) {
    // Update product images
    const mainImage = document.getElementById('main-product-image');
    const thumbnailContainer = document.getElementById('product-thumbnails');
    
    if (mainImage) {
        mainImage.src = product.image;
        mainImage.alt = product.name;
    }
    
    if (thumbnailContainer) {
        // Clear thumbnails
        thumbnailContainer.innerHTML = '';
        
        // Add main image as first thumbnail
        const mainThumbnail = document.createElement('div');
        mainThumbnail.className = 'product-thumbnail active';
        mainThumbnail.innerHTML = `<img src="${product.image}" alt="${product.name}">`;
        thumbnailContainer.appendChild(mainThumbnail);
        
        // Add additional thumbnails (in a real app, product would have multiple images)
        // For this demo, we'll create dummy thumbnails using the same image
        for (let i = 0; i < 3; i++) {
            const thumbnail = document.createElement('div');
            thumbnail.className = 'product-thumbnail';
            thumbnail.innerHTML = `<img src="${product.image}" alt="${product.name}">`;
            thumbnailContainer.appendChild(thumbnail);
        }
        
        // Add click event to thumbnails
        const thumbnails = document.querySelectorAll('.product-thumbnail');
        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', function() {
                // Remove active class from all thumbnails
                thumbnails.forEach(t => t.classList.remove('active'));
                
                // Add active class to clicked thumbnail
                this.classList.add('active');
                
                // Update main image
                if (mainImage) {
                    mainImage.src = this.querySelector('img').src;
                }
            });
        });
    }
    
    // Update product info
    const productTitle = document.getElementById('product-title');
    const productRating = document.getElementById('product-rating');
    const productPrice = document.getElementById('product-price');
    const productDescription = document.getElementById('product-description');
    const productCategory = document.getElementById('product-category');
    const productSku = document.getElementById('product-sku');
    const productStock = document.getElementById('product-stock');
    
    if (productTitle) productTitle.textContent = product.name;
    
    if (productRating) {
        productRating.innerHTML = `
            ${'★'.repeat(Math.floor(product.rating))}${product.rating % 1 >= 0.5 ? '½' : ''}
            <span class="rating-count">(${product.reviewCount} reviews)</span>
        `;
    }
    
    if (productPrice) {
        productPrice.innerHTML = `
            <span class="current-price">${formatPrice(product.price)}</span>
            ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
        `;
    }
    
    if (productDescription) productDescription.textContent = product.description;
    if (productCategory) productCategory.textContent = product.category;
    if (productSku) productSku.textContent = `SKU-${product.id}${product.name.substring(0, 3).toUpperCase()}`;
    if (productStock) productStock.textContent = product.inStock ? 'In Stock' : 'Out of Stock';
    
    // Initialize quantity selector
    initQuantitySelector();
    
    // Initialize add to cart button
    initAddToCartButton(product);
}

// Function to initialize quantity selector
function initQuantitySelector() {
    const minusBtn = document.querySelector('.quantity-btn.minus');
    const plusBtn = document.querySelector('.quantity-btn.plus');
    const quantityInput = document.querySelector('#product-quantity');
    
    if (!minusBtn || !plusBtn || !quantityInput) return;
    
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

// Function to initialize add to cart button
function initAddToCartButton(product) {
    const addToCartBtn = document.querySelector('#add-to-cart-btn');
    if (!addToCartBtn) return;
    
    addToCartBtn.addEventListener('click', function() {
        // Get quantity
        const quantityInput = document.querySelector('#product-quantity');
        const quantity = parseInt(quantityInput.value) || 1;
        
        // Add to cart
        addToCart(product, quantity);
    });
}

// Function to add product to cart
function addToCart(product, quantity) {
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
    
    // Show notification
    showNotification(`${product.name} added to cart!`);
}

// Function to initialize product tabs
function initProductTabs() {
    const tabButtons = document.querySelectorAll('.product-tab-btn');
    const tabContents = document.querySelectorAll('.product-tab-content');
    
    if (!tabButtons.length || !tabContents.length) return;
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get tab ID
            const tabId = this.getAttribute('data-tab');
            
            // Hide all tab contents
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Show selected tab content
            const selectedTab = document.getElementById(tabId);
            if (selectedTab) selectedTab.classList.add('active');
        });
    });
}

// Function to initialize related products
function initRelatedProducts(category) {
    const relatedProductsContainer = document.getElementById('related-products-grid');
    if (!relatedProductsContainer) return;
    
    // Get all products
    const allProducts = getAllProducts();
    
    // Filter products by category
    const relatedProducts = allProducts.filter(product => product.category === category);
    
    // Limit to 4 products
    const limitedProducts = relatedProducts.slice(0, 4);
    
    // Clear container
    relatedProductsContainer.innerHTML = '';
    
    // Add products to container
    limitedProducts.forEach(product => {
        relatedProductsContainer.appendChild(createProductCard(product));
    });
}

// Function to create a product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-id', product.id);
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-actions">
                <button class="product-action-btn add-to-cart" title="Add to Cart" onclick="addToCartFromRelated(${product.id})">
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

// Function to add product to cart from related products
function addToCartFromRelated(productId) {
    const product = getProductById(productId);
    if (!product) return;
    
    // Add to cart with quantity 1
    addToCart(product, 1);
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