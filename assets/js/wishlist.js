// Navbar Logic
window.addEventListener("scroll", () => {
  document
    .querySelector("#navbar")
    ?.classList.toggle("scrolled", window.scrollY > 10);
});

document.addEventListener("DOMContentLoaded", () => {
  const section = document.getElementById("wishlist-grid");
  if (!section) return;

  renderWishlist();
  initBackToTop();

  window.addEventListener("wishlistUpdated", renderWishlist);

  const checkoutBtn = document.getElementById("checkout");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      window.location.href = "checkout.html";
    });
  }
});

function renderWishlist() {
  try {
    const section = document.getElementById("wishlist-grid");
    const items = window.getWishlist();

    if(!section) return; // Guard clause

    section.innerHTML = "";
    // section.className = "row"; // Removed Bootstrap class

    if (items.length === 0) {
      section.innerHTML = `
            <div class="col-span-full flex flex-col items-center justify-center py-16 text-center">
              <div class="w-20 h-20 bg-gray-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-6">
                 <i class="fa-regular fa-heart text-4xl text-gray-400"></i>
              </div>
              <h2 class="text-2xl font-bold text-coffee-800 dark:text-white mb-2">Your wishlist is empty</h2>
              <p class="text-gray-500 dark:text-gray-400 mb-6">Start saving your favorite coffees now!</p>
              <a href="products.html" class="bg-coffee-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-coffee-700 transition">Go Shopping</a>
            </div>
          `;
      return;
    }

    items.forEach((item) => {
      // In wishlist, item is always "wished", so heart is solid red
      // Create element to append (safer than innerHTML += for big lists, though here strictly string concat is fine)
      const card = document.createElement('div');
      card.className = "bg-white dark:bg-zinc-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 group cursor-pointer border border-gray-100 dark:border-zinc-700";
      card.addEventListener("click", () => {
        saveRecentlyViewed(item.id);
        window.location.href = `product-details.html?id=${item.id}`;
      });

      card.innerHTML = `
          <div class="relative overflow-hidden h-64">
             <img src="${item.image}" class="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt="${item.name}" loading="lazy" decoding="async" />

             <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                <button class="wish-view-btn bg-white text-coffee-800 p-2 rounded-full hover:bg-coffee-600 hover:text-white transition shadow-lg" title="View" data-id="${item.id}">
                  <i class="fa-solid fa-eye"></i>
                </button>
                <button class="wish-remove-btn p-2 rounded-full shadow-lg transition bg-red-500 text-white" title="Remove" data-id="${item.id}">
                  <i class="fa-solid fa-heart"></i>
                </button>
                <button class="wish-cart-btn bg-white text-coffee-800 p-2 rounded-full hover:bg-coffee-600 hover:text-white transition shadow-lg" title="Add to Cart" data-id="${item.id}">
                  <i class="fa-solid fa-cart-plus"></i>
                </button>
             </div>
          </div>

          <div class="p-5">
            <div class="flex justify-between items-start mb-2">
              <h3 class="text-lg font-bold text-coffee-800 dark:text-white truncate pr-2">${escapeHtml(item.name)}</h3>
              <span class="text-coffee-600 dark:text-coffee-400 font-bold">$${item.price.toFixed(2)}</span>
            </div>
            <p class="text-gray-500 dark:text-gray-400 text-sm">Added on ${new Date().toLocaleDateString()}</p>
          </div>
      `;

      card.addEventListener("click", (e) => {
        if (!e.target.closest("button")) {
          saveRecentlyViewed(item.id);
          window.location.href = `product-details.html?id=${item.id}`;
        }
      });

      card.querySelector(".wish-view-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        saveRecentlyViewed(item.id);
        window.location.href = `product-details.html?id=${item.id}`;
      });

      card.querySelector(".wish-remove-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        removeFromWishlist(item.id);
      });

      card.querySelector(".wish-cart-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        addToCartFromWishlist(item.id);
      });

      section.appendChild(card);
    });
  } catch (error) {
    console.error("Failed to render wishlist:", error);
    const section = document.getElementById("wishlist-grid");
    if (section) {
      section.innerHTML = '<p class="text-center text-red-500 py-8">Failed to load wishlist. Please refresh the page.</p>';
    }
  }
}

function removeFromWishlist(id) {
  try {
    let items = window.getWishlist();
    const item = items.find((i) => i.id === id);
    items = items.filter((i) => i.id !== id);
    window.saveWishlist(items);
    renderWishlist();
    showToast(item ? `${escapeHtml(item.name)} removed from wishlist` : "Removed from wishlist", "info");
  } catch (error) {
    console.error("Failed to remove item from wishlist:", error);
    showToast("Failed to remove item", "error");
  }
}

function addToCartFromWishlist(id) {
  try {
    const items = window.getWishlist();
    const product = items.find((i) => i.id == id);
    if (product) {
      window.addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      });
      showToast(`${escapeHtml(product.name)} added to cart!`, "success");
    }
  } catch (error) {
    console.error("Failed to add item to cart from wishlist:", error);
    showToast("Failed to add item to cart", "error");
  }
}
