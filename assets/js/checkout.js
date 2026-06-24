// ==========================================
// CHECKOUT MANAGEMENT SYSTEM
// ==========================================

const FREE_SHIPPING_COST = 0;
const REDIRECT_DELAY_MS = 4000;
const CARD_NUMBER_MAX_LENGTH = 16;
const CARD_CVV_MAX_LENGTH = 3;

// ==========================================
// VALIDATION MODULE
// ==========================================
class CheckoutValidation {
  static validateAddress(address) {
    const errors = [];

    if (!address.fullName || address.fullName.trim() === "") {
      errors.push("Full name is required");
    }
    if (!address.phone || address.phone.trim() === "") {
      errors.push("Phone number is required");
    } else if (!this.validatePhone(address.phone)) {
      errors.push("Phone number must be at least 10 digits");
    }
    if (!address.street || address.street.trim() === "") {
      errors.push("Street address is required");
    }
    if (!address.city || address.city.trim() === "") {
      errors.push("City is required");
    }
    if (!address.postalCode || address.postalCode.trim() === "") {
      errors.push("Postal code is required");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  static validatePhone(phone) {
    const cleaned = phone.replace(/\D/g, "");
    return cleaned.length >= 10;
  }
}

// ==========================================
// UI MODULE
// ==========================================
class CheckoutUI {
  constructor() {
    this.elements = {
      cartContainer: document.getElementById("checkout-cart-items"),
      itemCount: document.getElementById("item-count"),
      subtotal: document.getElementById("summary-subtotal"),
      shipping: document.getElementById("summary-shipping"),
      discount: document.getElementById("discount-amount"),
      total: document.getElementById("summary-total"),
      addressDisplay: document.getElementById("address-display"),
      addressForm: document.getElementById("address-form"),
      discountRow: document.getElementById("discount-row"),
      appliedCode: document.getElementById("applied-code"),
      displayName: document.getElementById("display-name"),
    };
  }

  displayCartItems(cart) {
    const { cartContainer, itemCount } = this.elements;
    if (!cartContainer) return;

    if (cart.length === 0) {
      cartContainer.innerHTML = `
        <div class="text-center py-6 text-gray-500 dark:text-gray-400">
          <p>Your cart is empty</p>
          <a href="products.html" class="text-coffee-600 hover:text-coffee-800 underline mt-2 inline-block">Continue Shopping</a>
        </div>
      `;
      if (itemCount) itemCount.textContent = "0 items";
      return;
    }

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (itemCount) itemCount.textContent = `${totalItems} ${totalItems === 1 ? "item" : "items"}`;

    cartContainer.innerHTML = "";
    cart.forEach((item) => {
      const itemDiv = document.createElement("div");
      itemDiv.className = "flex items-center gap-4 py-4 border-b border-gray-100 last:border-0 dark:border-zinc-700";
      itemDiv.innerHTML = `
        <div class="w-16 h-16 bg-gray-50 dark:bg-zinc-700 rounded-lg overflow-hidden flex-shrink-0">
          <img src="${item.image}" alt="${item.name}" loading="lazy" decoding="async" class="w-full h-full object-cover">
        </div>
        <div class="flex-1">
          <div class="flex justify-between items-start">
            <h4 class="font-bold text-coffee-800 dark:text-white text-sm line-clamp-2">${item.name}</h4>
            <button class="remove-item text-gray-400 hover:text-red-500 transition text-lg leading-none" data-id="${item.id}" title="Remove">×</button>
          </div>
          <p class="text-coffee-600 dark:text-coffee-400 font-bold text-sm">$${item.price.toFixed(2)}</p>
          <div class="flex justify-between items-center mt-2">
            <div class="flex items-center border border-gray-200 dark:border-zinc-600 rounded overflow-hidden">
              <button class="qty-btn px-2 py-0.5 hover:bg-gray-100 dark:hover:bg-zinc-700 transition text-xs" data-id="${item.id}" data-action="decrease">−</button>
              <span class="qty-display px-2 py-0.5 font-bold text-coffee-900 dark:text-white text-xs w-6 text-center">${item.quantity}</span>
              <button class="qty-btn px-2 py-0.5 hover:bg-gray-100 dark:hover:bg-zinc-700 transition text-xs" data-id="${item.id}" data-action="increase">+</button>
            </div>
            <span class="text-sm font-semibold text-gray-700 dark:text-gray-300">$${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        </div>
      `;
      cartContainer.appendChild(itemDiv);
    });
  }

  updateSummary(subtotal, shipping, discount, total, discountCode) {
    const { subtotal: subtotalEl, shipping: shippingEl, discount: discountEl, total: totalEl, discountRow, appliedCode } = this.elements;
    
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`;
    if (discountEl) {
      discountEl.textContent = `-$${discount.toFixed(2)}`;
      discountEl.classList.toggle("hidden", discount === 0);
    }
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
    
    if (discountRow) {
      if (discount > 0) {
        discountRow.classList.remove("hidden");
        if (appliedCode) appliedCode.textContent = `(${discountCode})`;
      } else {
        discountRow.classList.add("hidden");
      }
    }
  }

  displayAddress(address) {
    const { addressDisplay, addressForm } = this.elements;
    if (!addressDisplay) return;

    if (address) {
      addressDisplay.innerHTML = `
        <p class="font-bold text-gray-800">${escapeHtml(address.fullName || "N/A")}</p>
        <p>${escapeHtml(address.street || "N/A")}</p>
        <p>${escapeHtml(address.city || "N/A")}, ${escapeHtml(address.postalCode || "N/A")}</p>
      `;
      if (addressForm) addressForm.classList.add("hidden");
    }
  }

  showDiscountMessage(message, type) {
    const discountMessage = document.getElementById("discount-message");
    if (!discountMessage) return;

    discountMessage.textContent = message;
    discountMessage.className = `discount-message ${type}`;
    discountMessage.classList.remove("hidden");

    setTimeout(() => {
      discountMessage.classList.add("hidden");
    }, REDIRECT_DELAY_MS);
  }
}

// ==========================================
// SUMMARY MODULE
// ==========================================
class CheckoutSummary {
  static generateOrderData(cart, address, paymentType, discountPercentage, discountCode) {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const { discount } = PaymentService.calculateTotals(subtotal, 0, discountPercentage);
    const total = subtotal - discount;

    return {
      id: "ORD-" + Date.now(),
      createdAt: new Date().toISOString(),
      items: cart,
      subtotal,
      discount,
      shipping: 0,
      total,
      shippingAddress: address,
      paymentMethod: paymentType,
      discountCode: discountPercentage > 0 ? discountCode : null,
    };
  }

  static generateOrderPDF(orderData) {
    const receipt = `
=====================================
BRAZILIAN COFFEE - ORDER RECEIPT
=====================================

Order ID: ${orderData.id}
Date: ${new Date(orderData.createdAt).toLocaleString()}

=====================================
ORDER ITEMS
=====================================
${orderData.items.map(item => 
  `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`
).join('\n')}

=====================================
SUMMARY
=====================================
Subtotal: $${orderData.subtotal.toFixed(2)}
Discount: -$${orderData.discount.toFixed(2)}
Shipping: $${orderData.shipping.toFixed(2)}
-------------------------------------
TOTAL: $${orderData.total.toFixed(2)}

=====================================
SHIPPING ADDRESS
=====================================
${orderData.shippingAddress.fullName}
${orderData.shippingAddress.street}
${orderData.shippingAddress.city}, ${orderData.shippingAddress.postalCode}

=====================================
PAYMENT METHOD
=====================================
${orderData.paymentMethod.toUpperCase()}

Thank you for your order!
=====================================
    `;

    const blob = new Blob([receipt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `order-${orderData.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}

// ==========================================
// MAIN CHECKOUT MANAGER
// ==========================================
class CheckoutManager {
  constructor() {
    this.cart = getCart();
    this.discountPercentage = 0;
    this.discountCode = null;
    this.ui = new CheckoutUI();
    this.currentUser = null;
    this.shippingCost = FREE_SHIPPING_COST;
    this.init();
  }

  init() {
    if (!AuthService.requireAuth()) {
      return;
    }

    this.currentUser = AuthService.getCurrentUser();
    this.displayUserName();
    this.displayCartItems();
    this.updateSummary();
    this.setupEventListeners();
    this.loadSavedAddress();
    this.setupInlineEventListeners();
  }

  displayUserName() {
    const { displayName } = this.ui.elements;
    if (displayName && this.currentUser) {
      displayName.textContent = this.currentUser.name || "Customer";
    }
  }

  loadCart() {
    return getCart();
  }

  saveCart() {
    saveCart(this.cart);
  }

  setupEventListeners() {
    const editAddressBtn = document.getElementById("edit-address");
    const addressForm = document.getElementById("address-form");
    const addressDisplay = document.getElementById("address-display");

    if (editAddressBtn) {
      editAddressBtn.addEventListener("click", () => {
        const isHidden = addressForm.classList.contains("hidden");

        if (isHidden) {
          addressDisplay.classList.add("hidden");
          addressForm.classList.remove("hidden");
          editAddressBtn.textContent = "Cancel";
        } else {
          addressForm.classList.add("hidden");
          addressDisplay.classList.remove("hidden");
          editAddressBtn.textContent = "Edit";
        }
      });
    }

    if (addressForm) {
      addressForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.saveAddress();
      });
    }

    const paymentOptions = document.querySelectorAll(".payment-option-compact");
    paymentOptions.forEach((option) => {
      option.addEventListener("click", () => {
        paymentOptions.forEach((opt) => opt.classList.remove("selected"));
        option.classList.add("selected");
        const paymentType = option.getAttribute("data-payment");
        this.showPaymentDetails(paymentType);
      });
    });

    const cardNumberInput = document.getElementById("card-number");
    if (cardNumberInput) {
      cardNumberInput.addEventListener("input", (e) => {
        e.target.value = PaymentService.formatCardNumber(e.target.value);
      });
    }

    const expiryInput = document.getElementById("card-expiry");
    if (expiryInput) {
      expiryInput.addEventListener("input", (e) => {
        e.target.value = PaymentService.formatExpiry(e.target.value);
      });
    }

    const cvvInput = document.getElementById("card-cvv");
    if (cvvInput) {
      cvvInput.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "").slice(0, CARD_CVV_MAX_LENGTH);
      });
    }

    const applyDiscountBtn = document.getElementById("apply-discount");
    if (applyDiscountBtn) {
      applyDiscountBtn.addEventListener("click", () => this.applyDiscount());
    }

    const placeOrderBtn = document.getElementById("place-order-btn");
    if (placeOrderBtn) {
      placeOrderBtn.addEventListener("click", () => this.placeOrder());
    }

    const checkoutCartItems = document.getElementById("checkout-cart-items");
    if (checkoutCartItems) {
      checkoutCartItems.addEventListener("click", (e) => {
        if (e.target.classList.contains("qty-btn")) {
          const itemId = e.target.getAttribute("data-id");
          const action = e.target.getAttribute("data-action");
          this.updateQuantity(itemId, action);
        }
        if (e.target.classList.contains("remove-item")) {
          const itemId = e.target.getAttribute("data-id");
          this.removeItem(itemId);
        }
      });
    }
  }

  setupInlineEventListeners() {
    const paymentRadios = document.querySelectorAll('input[name="payment"]');
    const cardDetails = document.getElementById('card-details');

    if (paymentRadios.length && cardDetails) {
      paymentRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
          if (e.target.value === 'card') {
            cardDetails.classList.remove('hidden');
          } else {
            cardDetails.classList.add('hidden');
          }
        });
      });
    }
  }

  showPaymentDetails(paymentType) {
    const cardDetails = document.getElementById("card-details");
    const paypalDetails = document.getElementById("paypal-details");
    const cashDetails = document.getElementById("cash-details");

    if (cardDetails) cardDetails.classList.add("hidden");
    if (paypalDetails) paypalDetails.classList.add("hidden");
    if (cashDetails) cashDetails.classList.add("hidden");

    if (paymentType === "card" && cardDetails) {
      cardDetails.classList.remove("hidden");
    } else if (paymentType === "paypal" && paypalDetails) {
      paypalDetails.classList.remove("hidden");
    } else if (paymentType === "cash" && cashDetails) {
      cashDetails.classList.remove("hidden");
    }
  }

  displayCartItems() {
    this.ui.displayCartItems(this.cart);
  }

  updateQuantity(itemId, action) {
    const item = this.cart.find((i) => i.id == itemId);
    if (!item) return;

    if (action === "increase") {
      if (item.maxStock && item.quantity >= item.maxStock) {
        showToast("Maximum stock reached", "warning");
        return;
      }
      item.quantity++;
    } else if (action === "decrease") {
      if (item.quantity > 1) {
        item.quantity--;
      } else {
        this.removeItem(itemId);
        return;
      }
    }

    this.saveCart();
    this.displayCartItems();
    this.updateSummary();
  }

  removeItem(itemId) {
    this.cart = this.cart.filter((i) => i.id != itemId);
    this.saveCart();
    this.displayCartItems();
    this.updateSummary();
  }

  calculateTotals() {
    const subtotal = this.cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    return PaymentService.calculateTotals(subtotal, this.shippingCost, this.discountPercentage);
  }

  updateSummary() {
    const { subtotal, shipping, discount, total } = this.calculateTotals();
    this.ui.updateSummary(subtotal, shipping, discount, total, this.discountCode);
  }

  applyDiscount() {
    const discountInput = document.getElementById("discount-code");
    if (!discountInput) return;

    const code = discountInput.value.trim();

    if (!code) {
      this.ui.showDiscountMessage("Please enter a discount code", "error");
      return;
    }

    const result = PaymentService.applyDiscount(code);
    if (result.success) {
      this.discountPercentage = result.percentage;
      this.discountCode = result.code;
      this.updateSummary();
      this.ui.showDiscountMessage(
        `${result.percentage}% discount applied!`,
        "success",
      );
      discountInput.value = "";
      discountInput.disabled = true;
    } else {
      this.ui.showDiscountMessage(result.message, "error");
    }
  }

  saveAddress() {
    const fullName = document.getElementById("full-name").value;
    const phone = document.getElementById("phone").value;
    const street = document.getElementById("address").value;
    const city = document.getElementById("city").value;
    const postalCode = document.getElementById("postal").value;

    const addressData = {
      fullName,
      phone,
      street,
      city,
      postalCode,
    };

    const validation = CheckoutValidation.validateAddress(addressData);
    if (!validation.isValid) {
      showToast(validation.errors[0], "error");
      return;
    }

    AuthService.updateCurrentUser({ shippingAddress: addressData });
    this.currentUser = AuthService.getCurrentUser();

    this.ui.displayAddress(addressData);
    showToast("Address saved successfully", "success");
  }

  loadSavedAddress() {
    if (this.currentUser && this.currentUser.shippingAddress) {
      this.ui.displayAddress(this.currentUser.shippingAddress);
    }
  }

  placeOrder() {
    if (this.cart.length === 0) {
      showToast("Your cart is empty", "error");
      return;
    }

    const selectedPayment = document.querySelector('input[name="payment"]:checked');
    if (!selectedPayment) {
      showToast("Please select a payment method", "error");
      return;
    }

    const paymentType = selectedPayment.value;

    let paymentData = {};
    if (paymentType === "card") {
      paymentData = {
        cardNumber: document.getElementById("card-number")?.value,
        cardName: document.getElementById("card-name")?.value,
        cardExpiry: document.getElementById("card-expiry")?.value,
        cardCvv: document.getElementById("card-cvv")?.value,
      };

      const result = PaymentService.processPayment("card", paymentData);
      if (!result.success) {
        showToast(result.errors[0], "error");
        return;
      }
    }

    const user = AuthService.getCurrentUser();
    if (!user || !user.shippingAddress) {
      showToast("Please add a shipping address", "error");
      return;
    }

    const orderData = CheckoutSummary.generateOrderData(
      this.cart,
      user.shippingAddress,
      paymentType,
      this.discountPercentage,
      this.discountCode,
    );

    const orders = user.orders || [];
    orders.push(orderData);
    AuthService.updateCurrentUser({ orders });

    CheckoutSummary.generateOrderPDF(orderData);

    saveCart([]);
    this.cart = [];

    showToast("Order placed successfully! Redirecting...", "success");

    setTimeout(() => {
      window.location.href = "index.html";
    }, REDIRECT_DELAY_MS);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new CheckoutManager();
});
