# RCommerce - Static E-commerce Website

## Overview
RCommerce is a static e-commerce website built with vanilla JavaScript, HTML, and CSS. It includes product listing, product detail pages, shopping cart functionality, and a checkout process.

## Features
- **Product Listing**: Browse through various products with filtering options
- **Product Detail**: View detailed information about each product
- **Shopping Cart**: Add products to cart, update quantities, and remove items
- **Checkout Process**: Complete the purchase with a multi-step checkout form
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Project Structure
```
rcommerce/
├── index.html              # Homepage with product listing
├── product-detail.html     # Product detail page
├── cart.html              # Shopping cart page
├── checkout.html          # Checkout page
├── css/
│   └── styles.css         # Main stylesheet
├── js/
│   ├── main.js            # Main JavaScript file
│   ├── products.js        # Product data and functions
│   ├── cart.js            # Cart functionality
│   ├── checkout.js        # Checkout functionality
│   └── product-detail.js  # Product detail functionality
└── assets/                # Images and other assets
```

## How to Use
1. Open `index.html` in your web browser to view the homepage
2. Browse products and click on a product to view its details
3. Add products to your cart from the product detail page or directly from the product listing
4. View your cart by clicking the cart icon in the header
5. Proceed to checkout from the cart page
6. Fill in the checkout form and complete your purchase

## Technical Details
- Built with vanilla JavaScript (no frameworks)
- Uses localStorage for cart persistence
- Responsive design with CSS Grid and Flexbox
- Dummy product data with placeholder images

## Development
This is a static website with no build process. Simply edit the HTML, CSS, and JavaScript files directly.

## License
This project is for demonstration purposes only.