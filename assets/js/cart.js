// ==========================================
// CART MANAGEMENT SYSTEM
// ==========================================

class ShoppingCart {
  constructor() {
    this.cart = this.loadCart();
    this.products = [];
    this.init();
  }

  // Initialize the cart
  init() {
    this.loadProducts();
    this.setupEventListeners();
    this.updateCartUI();
    // Listen for global updates
    window.addEventListener("cartUpdated", () => {
      this.cart = getCart();
      this.updateCartUI();
    });
  }

  // Load products from JSON
  async loadProducts() {
    try {
      const response = await fetch("assets/data/products.json");
      this.products = await response.json();
      this.displayProducts();
    } catch (error) {
      console.error("Error loading products:", error);
    }
  }

  // Display Recommended products (Matching products.js UI)
  // Display Recommended products (Matching products.js UI)
  displayProducts() {
    const productGrid = document.getElementById("product-grid");
    if (!productGrid) return;

    // Cache for event handlers
    window.allProductsCache = this.products;

    // Filter random products
    const RECOMMENDED_PRODUCTS_COUNT = 4;
    const recommended = this.products
      .sort(() => 0.5 - Math.random()) // Simple shuffle
      .slice(0, RECOMMENDED_PRODUCTS_COUNT);

    productGrid.innerHTML = "";// Clear existing

    recommended.forEach((product) => {
      // Check wishlist status
      const isWished = window.isInWishlist ? window.isInWishlist(product.id) : false;

      const col = document.createElement("div");
      // Tailwind Card Structure
      col.className = "bg-white dark:bg-zinc-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 group cursor-pointer border border-gray-100 dark:border-zinc-700";
      col.innerHTML = `
        <div class="relative overflow-hidden h-64">
           <img src="${product.images[0]}" class="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt="${product.name}" loading="lazy" decoding="async" />
           
           <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
              <button class="bg-white text-coffee-800 p-2 rounded-full hover:bg-coffee-600 hover:text-white transition shadow-lg" onclick="window.location.href='product-details.html?id=${product.id}'; event.stopPropagation();" title="View">
                <i class="fa-solid fa-eye"></i>
              </button>
           </div>
        </div>

        <div class="p-5">
          <div class="flex justify-between items-start mb-2">
            <h3 class="text-lg font-bold text-coffee-800 dark:text-white truncate pr-2">${product.name}</h3>
            <span class="text-coffee-600 dark:text-coffee-400 font-bold">$${product.price ? product.price.toFixed(2) : "0.00"}</span>
          </div>
          <div class="flex justify-between items-center mt-4">
             <button
                id="cart-wish-btn-${product.id}"
                class="p-2 rounded-full shadow-sm border border-red-100 transition ${isWished ? "bg-red-500 text-white" : "bg-white text-red-500 hover:bg-red-50"}"
                onclick="handleCartWishlistClick(event, ${product.id}); event.stopPropagation();">
                <i class="${isWished ? "fa-solid" : "fa-regular"} fa-heart"></i>
              </button>
              
              <button class="bg-coffee-800 text-white px-4 py-2 rounded-lg hover:bg-coffee-900 transition text-sm font-semibold" data-product-id="${product.id}">
                Add to Cart
              </button>
          </div>
        </div>
    `;

      const addToCartBtn = col.querySelector(`button[data-product-id="${product.id}"]`);
      if (addToCartBtn) {
        addToCartBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          this.addToCart(product.id);
        });
      }

      // Add click listener for the entire box
      col.addEventListener("click", () => {
        window.location.href = `product-details.html?id=${product.id}`;
      });

      productGrid.appendChild(col);
    });
  }

  // Stub to handle wishlisting inside cart page if needed
  toggleWish(id, btn) {
    if (typeof showToast === "function") {
      showToast("Please visit product details or shop page to manage wishlist fully.", "info");
    }
  }

  setupEventListeners() {
    const checkoutBtn = document.getElementById("checkout-btn");
    const clearCartBtn = document.getElementById("clear-cart-page");

    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => this.checkout());
    }

    const miniCartCheckoutBtn = document.getElementById("checkout");
    if (miniCartCheckoutBtn) {
      miniCartCheckoutBtn.addEventListener("click", () => {
        window.location.href = "checkout.html";
      });
    }
    if (clearCartBtn) {
      clearCartBtn.addEventListener("click", () => this.clearCart());
    }

    const container = document.getElementById("cart-items-container");
    if (container) {
      container.addEventListener("click", (e) => {
        const target = e.target.closest("button");
        if (!target) return;

        if (target.classList.contains("qty-decrease")) {
          const id = target.dataset.id;
          this.changeQuantity(id, -1);
        } else if (target.classList.contains("qty-increase")) {
          const id = target.dataset.id;
          this.changeQuantity(id, 1);
        } else if (target.classList.contains("cart-remove")) {
          const id = target.dataset.id;
          this.removeFromCart(id);
        }
      });
    }
  }

  // Add item to cart
  addToCart(productId) {
    const product = this.products.find((p) => p.id === productId);
    if (!product) return;

    addItemToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: `${product.images[0]}`,
      quantity: 1,
      maxStock: product.quantity,
    });
  }

  // Remove item from cart
  removeFromCart(productId) {
    let items = getCart();
    items = items.filter((i) => i.id != productId);
    saveCart(items);

    // UI Update: Animate removal
    const row = document.getElementById(`cart-item-${productId}`);
    if (row) {
      row.style.transition = "opacity 0.3s, transform 0.3s";
      row.style.opacity = "0";
      row.style.transform = "translateX(20px)";
      setTimeout(() => {
        row.remove();
        this.cart = items; // Update local state
        this.updateCartSummary();
        this.checkEmptyCart();
      }, 300);
    } else {
      this.cart = items;
      this.updateCartUI(); // Fallback
    }
  }

  // Change quantity (delta: +1 or -1)
  changeQuantity(productId, delta) {
    const item = this.cart.find((i) => i.id == productId);
    if (item) {
      const newQty = Number(item.quantity) + delta;
      this.updateQuantity(productId, newQty);
    }
  }

  // Update item quantity (Absolute value)
  updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    let items = getCart();
    const item = items.find((i) => i.id == productId);

    if (item) {
      item.quantity = Number(newQuantity);
      saveCart(items);
      this.cart = items; // Update local state

      // Targeted DOM Update (Ajax-like feel)
      const qtySpan = document.getElementById(`qty-${productId}`);
      if (qtySpan) {
        qtySpan.textContent = item.quantity;
      }
      this.updateCartSummary();
    }
  }

  // Check if empty and show message
  checkEmptyCart() {
    if (this.cart.length === 0) {
      this.updateCartItems(); // Re-renders the empty state message
    }
  }

  // Update cart UI
  updateCartUI() {
    this.updateCartItems();
    this.updateCartSummary();
  }

  // Update cart items display (Initial Render)
  updateCartItems() {
    const container = document.getElementById("cart-items-container");
    if (!container) return;

    if (this.cart.length === 0) {
      container.innerHTML = `
        <div class="text-center py-12">
            <div class="inline-block p-6 rounded-full bg-coffee-50 dark:bg-zinc-700 mb-4">
               <i class="fa-solid fa-basket-shopping text-4xl text-coffee-300 dark:text-gray-500"></i>
            </div>
            <h3 class="text-xl font-bold text-coffee-800 dark:text-white mb-2">Your cart is empty</h3>
            <p class="text-gray-500 dark:text-gray-400 mb-6">Browse our collection and find your signature coffee.</p>
            <a href="products.html" class="inline-block bg-coffee-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-coffee-700 transition">Start Shopping</a>
          </div>
      `;
      return;
    }

    container.innerHTML = this.cart
      .map(
        (item) => {
          const safeName = escapeHtml(item.name);
          const safeImage = escapeHtml(item.image);
          const safeId = escapeHtml(String(item.id));

          return `
        <div class="flex items-center gap-4 p-4 border-b border-gray-100 dark:border-zinc-700 last:border-0" id="cart-item-${safeId}">
            <div class="w-24 h-24 flex-shrink-0 bg-gray-50 dark:bg-zinc-700 rounded-lg overflow-hidden">
                <img src="${safeImage}" class="w-full h-full object-cover" alt="${safeName}" loading="lazy" decoding="async">
            </div>
            <div class="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-4">
                 <div>
                    <h5 class="font-bold text-lg text-coffee-900 dark:text-white mb-1"><a href="product-details.html?id=${safeId}" class="hover:underline">${safeName}</a></h5>
                    <p class="text-coffee-600 dark:text-coffee-400 font-bold">$${item.price.toFixed(2)}</p>
                 </div>
                 <div class="flex items-center gap-6">
                    <div class="flex items-center border border-gray-200 dark:border-zinc-600 rounded-lg overflow-hidden">
                        <button type="button" class="qty-decrease px-3 py-1 hover:bg-gray-100 dark:hover:bg-zinc-700 transition text-gray-600 dark:text-gray-300" data-id="${safeId}">-</button>
                        <span class="px-3 py-1 font-bold text-coffee-900 dark:text-white w-8 text-center" id="qty-${safeId}">${item.quantity}</span>
                        <button type="button" class="qty-increase px-3 py-1 hover:bg-gray-100 dark:hover:bg-zinc-700 transition text-gray-600 dark:text-gray-300" data-id="${safeId}">+</button>
                    </div>
                    <button class="cart-remove text-gray-400 hover:text-red-500 transition" data-id="${safeId}" title="Remove">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                 </div>
            </div>
        </div>
    `;
        }
      )
      .join("");
  }

  // Update cart summary
  updateCartSummary() {
    const subtotal = this.cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const subtotalElement = document.getElementById("subtotal");
    const totalElement = document.getElementById("total-price");

    if (subtotalElement) {
      subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    }
    if (totalElement) {
      totalElement.textContent = `$${subtotal.toFixed(2)}`;
    }
  }

  saveCart() {
    saveCart(this.cart); // Use common.js function
  }

  loadCart() {
    return getCart(); // Use common.js function
  }

  clearCart() {
    saveCart([]);
    this.cart = [];
    this.updateCartUI();
  }

  checkout() {
    if (this.cart.length === 0) {
      if (typeof showToast === "function") showToast("Your cart is empty!", "error");
      return;
    }
    window.location.href = "checkout.html";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.cart = new ShoppingCart();
  initBackToTop();
});
