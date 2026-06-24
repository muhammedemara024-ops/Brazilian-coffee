const VALID_DISCOUNT_CODES = {
  BRAZILIAN20: 20,
  BRAZILIAN50: 50,
  SAVE10: 10,
  SAVE20: 20,
  LUXURY15: 15,
};

const PaymentService = {
  applyDiscount(code) {
    const upperCode = code.toUpperCase().trim();
    if (VALID_DISCOUNT_CODES[upperCode]) {
      return { success: true, percentage: VALID_DISCOUNT_CODES[upperCode], code: upperCode };
    }
    return { success: false, message: "Invalid discount code" };
  },

  calculateTotals(subtotal, shipping, discountPercentage) {
    const discountAmount = subtotal * ((discountPercentage || 0) / 100);
    const total = subtotal + (shipping || 0) - discountAmount;
    return {
      subtotal,
      shipping: shipping || 0,
      discount: discountAmount,
      total: Math.max(0, total),
    };
  },

  validateCardNumber(number) {
    const cleaned = (number || "").replace(/\s/g, "");
    return cleaned.length === 16 && /^\d+$/.test(cleaned);
  },

  validateExpiry(expiry) {
    const parts = (expiry || "").split("/");
    if (parts.length !== 2) return false;
    const [month, year] = parts;
    return month.length === 2 && year.length === 2 && /^\d+$/.test(month + year);
  },

  validateCVV(cvv) {
    return (cvv || "").length === 3 && /^\d+$/.test(cvv);
  },

  formatCardNumber(value) {
    const cleaned = (value || "").replace(/\s/g, "");
    const formatted = cleaned.match(/.{1,4}/g)?.join(" ") || cleaned;
    return formatted;
  },

  formatExpiry(value) {
    const cleaned = (value || "").replace(/\D/g, "");
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + "/" + cleaned.slice(2, 4);
    }
    return cleaned;
  },

  processPayment(paymentType, paymentData) {
    const errors = [];
    if (paymentType === "card") {
      if (!paymentData.cardNumber || !this.validateCardNumber(paymentData.cardNumber)) {
        errors.push("Valid 16-digit card number is required");
      }
      if (!paymentData.cardName || paymentData.cardName.trim() === "") {
        errors.push("Cardholder name is required");
      }
      if (!paymentData.cardExpiry || !this.validateExpiry(paymentData.cardExpiry)) {
        errors.push("Valid expiry date (MM/YY) is required");
      }
      if (!paymentData.cardCvv || !this.validateCVV(paymentData.cardCvv)) {
        errors.push("Valid 3-digit CVV is required");
      }
    }
    // PayPal and Cash on Delivery require no client-side validation beyond method selection

    if (errors.length > 0) {
      return { success: false, errors };
    }

    return { success: true, transactionId: "TXN-" + Date.now() };
  },
};

window.PaymentService = PaymentService;
