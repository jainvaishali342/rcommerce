document.addEventListener('DOMContentLoaded', function() {
    // Initialize the checkout page
    initCheckoutPage();
    
    // Initialize cart count
    updateCartCount();
    
    // Initialize checkout form
    initCheckoutForm();
});

// Function to initialize the checkout page
function initCheckoutPage() {
    const orderSummaryContainer = document.getElementById('order-summary-items');
    const subtotalElement = document.getElementById('checkout-subtotal');
    const shippingElement = document.getElementById('checkout-shipping');
    const taxElement = document.getElementById('checkout-tax');
    const totalElement = document.getElementById('checkout-total');
    
    if (!orderSummaryContainer || !subtotalElement || !totalElement) return;
    
    // Get cart from local storage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if cart is empty
    if (cart.length === 0) {
        // Redirect to cart page if cart is empty
        window.location.href = 'cart.html';
        return;
    }
    
    // Clear order summary container
    orderSummaryContainer.innerHTML = '';
    
    // Add order summary items
    cart.forEach(item => {
        const orderItem = createOrderSummaryItem(item);
        orderSummaryContainer.appendChild(orderItem);
    });
    
    // Calculate totals
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 5;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    // Update elements
    subtotalElement.textContent = formatPrice(subtotal);
    shippingElement.textContent = formatPrice(shipping);
    taxElement.textContent = formatPrice(tax);
    totalElement.textContent = formatPrice(total);
}

// Function to create an order summary item
function createOrderSummaryItem(item) {
    const orderItem = document.createElement('div');
    orderItem.className = 'checkout-item';
    
    orderItem.innerHTML = `
        <div class="checkout-item-image">
            <img src="${item.image}" alt="${item.name}">
            <span class="checkout-item-quantity">${item.quantity}</span>
        </div>
        <div class="checkout-item-details">
            <h4 class="checkout-item-title">${item.name}</h4>
            <div class="checkout-item-price">${formatPrice(item.price)}</div>
        </div>
        <div class="checkout-item-subtotal">
            ${formatPrice(item.price * item.quantity)}
        </div>
    `;
    
    return orderItem;
}

// Function to initialize checkout form
function initCheckoutForm() {
    const checkoutForm = document.getElementById('checkout-form');
    if (!checkoutForm) return;
    
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form
        if (validateCheckoutForm()) {
            // Process order
            processOrder();
        }
    });
    
    // Initialize payment method selection
    initPaymentMethodSelection();
}

// Function to validate checkout form
function validateCheckoutForm() {
    const form = document.getElementById('checkout-form');
    if (!form) return false;
    
    // Get form fields
    const firstName = form.querySelector('#first-name');
    const lastName = form.querySelector('#last-name');
    const email = form.querySelector('#email');
    const phone = form.querySelector('#phone');
    const address = form.querySelector('#address');
    const city = form.querySelector('#city');
    const state = form.querySelector('#state');
    const zip = form.querySelector('#zip');
    const country = form.querySelector('#country');
    const termsCheckbox = form.querySelector('#terms');
    
    // Reset error messages
    const errorElements = form.querySelectorAll('.error-message');
    errorElements.forEach(element => element.remove());
    
    // Validate required fields
    let isValid = true;
    
    if (!firstName.value.trim()) {
        showError(firstName, 'First name is required');
        isValid = false;
    }
    
    if (!lastName.value.trim()) {
        showError(lastName, 'Last name is required');
        isValid = false;
    }
    
    if (!email.value.trim()) {
        showError(email, 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email.value.trim())) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
    }
    
    if (!phone.value.trim()) {
        showError(phone, 'Phone number is required');
        isValid = false;
    }
    
    if (!address.value.trim()) {
        showError(address, 'Address is required');
        isValid = false;
    }
    
    if (!city.value.trim()) {
        showError(city, 'City is required');
        isValid = false;
    }
    
    if (!state.value.trim()) {
        showError(state, 'State is required');
        isValid = false;
    }
    
    if (!zip.value.trim()) {
        showError(zip, 'ZIP code is required');
        isValid = false;
    }
    
    if (!country.value) {
        showError(country, 'Country is required');
        isValid = false;
    }
    
    if (!termsCheckbox.checked) {
        showError(termsCheckbox, 'You must agree to the terms and conditions');
        isValid = false;
    }
    
    // Validate payment method
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked');
    if (!paymentMethod) {
        const paymentMethodsContainer = document.querySelector('.payment-methods');
        showError(paymentMethodsContainer, 'Please select a payment method');
        isValid = false;
    }
    
    return isValid;
}

// Function to show error message
function showError(element, message) {
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    
    // Insert error message after element
    element.parentNode.insertBefore(errorElement, element.nextSibling);
    
    // Add error class to element
    element.classList.add('error');
}

// Function to validate email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Function to initialize payment method selection
function initPaymentMethodSelection() {
    const paymentMethods = document.querySelectorAll('input[name="payment-method"]');
    const paymentDetails = document.querySelectorAll('.payment-details');
    
    if (!paymentMethods.length || !paymentDetails.length) return;
    
    // Hide all payment details initially
    paymentDetails.forEach(details => {
        details.style.display = 'none';
    });
    
    // Show payment details for selected method
    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            const selectedMethod = this.value;
            
            // Hide all payment details
            paymentDetails.forEach(details => {
                details.style.display = 'none';
            });
            
            // Show selected payment details
            const selectedDetails = document.querySelector(`.payment-details[data-method="${selectedMethod}"]`);
            if (selectedDetails) {
                selectedDetails.style.display = 'block';
            }
        });
    });
    
    // Show default payment details (credit card)
    const defaultMethod = document.querySelector('input[name="payment-method"][value="credit-card"]');
    if (defaultMethod) {
        defaultMethod.checked = true;
        const defaultDetails = document.querySelector('.payment-details[data-method="credit-card"]');
        if (defaultDetails) {
            defaultDetails.style.display = 'block';
        }
    }
}

// Function to process order
function processOrder() {
    // In a real application, this would send the order to a server
    // For this demo, we'll just show a success message and clear the cart
    
    // Get order details
    const form = document.getElementById('checkout-form');
    const firstName = form.querySelector('#first-name').value;
    const lastName = form.querySelector('#last-name').value;
    const email = form.querySelector('#email').value;
    
    // Get cart
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Calculate total
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 5;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    // Generate order number
    const orderNumber = generateOrderNumber();
    
    // Show order confirmation
    showOrderConfirmation(orderNumber, firstName, lastName, email, total);
    
    // Clear cart
    localStorage.removeItem('cart');
    
    // Update cart count
    updateCartCount();
}

// Function to generate order number
function generateOrderNumber() {
    const timestamp = new Date().getTime();
    const random = Math.floor(Math.random() * 1000);
    return `ORD-${timestamp}-${random}`;
}

// Function to show order confirmation
function showOrderConfirmation(orderNumber, firstName, lastName, email, total) {
    const modal = document.getElementById('order-confirmation-modal');
    if (!modal) return;
    
    // Update order confirmation details
    const orderNumberElement = modal.querySelector('#confirmation-order-number');
    const nameElement = modal.querySelector('#confirmation-name');
    const emailElement = modal.querySelector('#confirmation-email');
    const totalElement = modal.querySelector('#confirmation-total');
    
    if (orderNumberElement) orderNumberElement.textContent = orderNumber;
    if (nameElement) nameElement.textContent = `${firstName} ${lastName}`;
    if (emailElement) emailElement.textContent = email;
    if (totalElement) totalElement.textContent = formatPrice(total);
    
    // Show modal
    modal.classList.add('active');
    
    // Add event listener to close button
    const closeBtn = modal.querySelector('.close-modal');
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.classList.remove('active');
            // Redirect to home page
            window.location.href = 'index.html';
        });
    }
    
    // Add event listener to continue shopping button
    const continueBtn = modal.querySelector('#continue-shopping');
    if (continueBtn) {
        continueBtn.addEventListener('click', function() {
            modal.classList.remove('active');
            // Redirect to home page
            window.location.href = 'index.html';
        });
    }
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