# Brazilian Coffee - Premium Artisanal Coffee E-Commerce Website

## Project Overview

A static e-commerce website for Brazilian Coffee, featuring product browsing, shopping cart, wishlist, user authentication, and checkout functionality. The project has been refactored following Clean Code, DRY, KISS, and SOLID principles.

## Project Structure

```
Brazilian Coffe Project/
├── assets/
│   ├── css/              # (Empty - using Tailwind CSS)
│   ├── data/
│   │   └── products.json # Product data
│   ├── images/           # All product and UI images
│   ├── js/
│   │   ├── common.js      # Shared utilities (cart, wishlist, localStorage)
│   │   ├── components.js  # Dynamic navbar/footer loading
│   │   ├── tailwind-config.js # Centralized Tailwind configuration
│   │   ├── cart.js        # Shopping cart functionality
│   │   ├── checkout.js    # Checkout process with PDF generation
│   │   ├── contact.js     # Contact form handling
│   │   ├── login.js       # User authentication
│   │   ├── product-details.js # Product detail page logic
│   │   ├── products.js    # Product listing and filtering
│   │   ├── script.js      # Homepage slider and mini-cart
│   │   └── wishlist.js    # Wishlist management
│   ├── videos/           # (Empty)
│   └── webfonts/         # Font Awesome font files
├── index.html             # Homepage
├── about.html             # About Us page
├── products.html         # Product catalog
├── product-details.html  # Individual product page
├── cart.html             # Shopping cart
├── checkout.html         # Checkout process
├── contact.html          # Contact form
├── login.html            # Login/Register
└── wishlist.html         # User wishlist
```

## Key Features

### Architecture
- **Component-Based**: Navbar and footer loaded dynamically via `components.js`
- **Centralized Configuration**: Tailwind config in `tailwind-config.js`
- **Shared Utilities**: Common functions in `common.js` for cart/wishlist management
- **User-Specific Data**: Cart, wishlist, and orders tied to user accounts

### Functionality
- **Product Browsing**: Filter by category (Hot/Cold coffee)
- **Shopping Cart**: Add/remove items, quantity adjustment, persistent storage
- **Wishlist**: Save favorite products for later
- **User Authentication**: Registration and login with localStorage
- **Checkout**: Address management, payment processing, PDF receipt generation
- **Dark Mode**: Theme toggle with localStorage persistence
- **Responsive Design**: Mobile-friendly with hamburger menu

### Security & Performance
- **XSS Prevention**: HTML escaping for user-provided data
- **Error Handling**: Try-catch blocks for localStorage and fetch operations
- **Lazy Loading**: Images load only when needed
- **Accessibility**: Skip-to-content links, ARIA labels, semantic HTML
- **SEO**: Meta descriptions on all pages

## Technology Stack

- **HTML5**: Semantic markup
- **Tailwind CSS**: Utility-first CSS framework (via CDN)
- **Vanilla JavaScript**: ES6+ features, no frameworks
- **Font Awesome**: Icons (CDN + local fonts)
- **jsPDF**: PDF generation for order receipts
- **LocalStorage**: Client-side data persistence

## How to Edit

### Modify Navbar/Footer
Edit `assets/js/components.js` - the navbar and footer HTML strings are defined there and loaded dynamically into all pages.

### Add New Pages
1. Create a new HTML file in the root
2. Add the following structure:
```html
<div id="navbar-placeholder"></div>
<main id="main-content">
  <!-- Your content -->
</main>
<footer id="footer-placeholder"></footer>
<script src="assets/js/components.js"></script>
<script src="assets/js/common.js"></script>
```

### Modify Products
Edit `assets/data/products.json` - all product data is stored there.

### Styles
All styling uses Tailwind CSS utility classes. Custom configuration is in `assets/js/tailwind-config.js`.

## Setup

Simply open `index.html` in your browser. No server required (static site).

## Recent Refactoring Improvements

1. **Removed Dead Code**: Deleted unused files and empty directories
2. **Centralized Configuration**: Extracted Tailwind config to shared file
3. **Eliminated Duplicates**: Removed inline scripts, unified navbar/footer loading
4. **Enhanced Security**: Added XSS prevention and error handling
5. **Improved Accessibility**: Added skip links, ARIA labels, semantic HTML
6. **Performance**: Added lazy loading to images
7. **SEO**: Added meta descriptions to all pages

## Security Notes

- Passwords are stored in plain text in localStorage (static site limitation)
- For production, implement server-side authentication with password hashing
- XSS vulnerabilities have been mitigated with HTML escaping

## Browser Compatibility

Modern browsers (Chrome, Firefox, Safari, Edge) with ES6+ support.
