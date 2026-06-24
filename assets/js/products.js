const filterButtons = document.querySelectorAll(".btns button");
let products = [];
let currentFilter = "all";
let currentSort = "default";
let searchQuery = "";

(async () => {
  const prodContainer = document.querySelector(".prod");
  if (prodContainer) showSkeleton(prodContainer, 8);
  try {
    const res = await fetch("assets/data/products.json");
    products = await res.json();
    applyFiltersAndDisplay();
  } catch (error) {
    console.error("Failed to load products:", error);
    const prodGrid = document.querySelector(".prod");
    if (prodGrid) {
      prodGrid.innerHTML = '<p class="text-center text-red-500 py-8">Failed to load products. Please refresh the page.</p>';
    }
  }
})();

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active", "bg-coffee-600", "text-white");
      b.classList.add("bg-transparent", "text-coffee-600", "border-coffee-600");
    });

    btn.classList.remove("bg-transparent", "text-coffee-600", "border-coffee-600");
    btn.classList.add("active", "bg-coffee-600", "text-white");

    currentFilter = btn.dataset.category;
    applyFiltersAndDisplay();
  });
});

function goToDetails(id) {
  saveRecentlyViewed(id);
  window.location.href = `product-details.html?id=${id}`;
}

const SIMILAR_PRODUCTS_COUNT = 4;

function applyFiltersAndDisplay() {
  let filtered = [...products];

  if (currentFilter !== "all") {
    filtered = filtered.filter(p => p.category === currentFilter);
  }

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  if (currentSort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (currentSort === "rating") {
    filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  } else if (currentSort === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  displayProducts(filtered);
}

function getStarHTML(rating) {
  const full = Math.floor(rating || 0);
  const half = (rating % 1) >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return (
    '<i class="fa-solid fa-star text-yellow-400"></i>'.repeat(full) +
    (half ? '<i class="fa-solid fa-star-half-alt text-yellow-400"></i>' : '') +
    '<i class="fa-regular fa-star text-yellow-400"></i>'.repeat(empty)
  );
}

function displayProducts(productsToShow) {
  const container = document.querySelector(".prod");
  if (!container) return;

  container.innerHTML = "";
  container.className = "prod grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8";

  if (productsToShow.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-16">
        <i class="fa-solid fa-mug-saucer text-5xl text-gray-300 dark:text-gray-600 mb-4"></i>
        <h3 class="text-xl font-bold text-coffee-800 dark:text-white mb-2">No products found</h3>
        <p class="text-gray-500 dark:text-gray-400 mb-4">Try adjusting your search or filter.</p>
        <button onclick="resetFilters()" class="bg-coffee-600 text-white px-6 py-2 rounded-full hover:bg-coffee-700 transition">Reset Filters</button>
      </div>
    `;
    return;
  }

  productsToShow.forEach((product) => {
    const isWished = window.isInWishlist ? window.isInWishlist(product.id) : false;
    const safeName = escapeHtml(product.name);
    const safeDescription = escapeHtml(product.description);
    const safeImage = escapeHtml(product.images[0]);
    const stars = getStarHTML(product.rating);

    const card = document.createElement("div");
    card.className = "bg-white dark:bg-zinc-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 group cursor-pointer border border-gray-100 dark:border-zinc-700";

    card.innerHTML = `
      <div class="relative overflow-hidden h-64">
        <img src="${safeImage}" class="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt="${safeName}" loading="lazy" decoding="async" />
        ${product.badge ? `<span class="absolute top-3 left-3 bg-coffee-600 text-white text-xs font-bold px-3 py-1 rounded-full">${escapeHtml(product.badge)}</span>` : ''}
        <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <button class="view-btn bg-white text-coffee-800 p-2 rounded-full hover:bg-coffee-600 hover:text-white transition shadow-lg" title="View" data-id="${product.id}">
            <i class="fa-solid fa-eye"></i>
          </button>
          <button class="wish-btn p-2 rounded-full shadow-lg transition ${isWished ? 'bg-red-500 text-white' : 'bg-white text-red-500 hover:bg-red-500 hover:text-white'}" title="Wishlist" data-id="${product.id}">
            <i class="${isWished ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
          <button class="cart-btn bg-white text-coffee-800 p-2 rounded-full hover:bg-coffee-600 hover:text-white transition shadow-lg" title="Add to Cart" data-id="${product.id}">
            <i class="fa-solid fa-cart-plus"></i>
          </button>
        </div>
      </div>
      <div class="p-5">
        <div class="flex justify-between items-start mb-2">
          <h3 class="text-lg font-bold text-coffee-800 dark:text-white truncate pr-2">${safeName}</h3>
          <span class="text-coffee-600 dark:text-coffee-400 font-bold">$${product.price}</span>
        </div>
        <div class="text-sm mb-2">${stars} <span class="text-gray-500 dark:text-gray-400 ml-1">(${product.rating})</span></div>
        <p class="text-gray-500 dark:text-gray-400 text-sm line-clamp-2">${safeDescription}</p>
      </div>
    `;

    card.addEventListener("click", (e) => {
      if (!e.target.closest("button")) {
        goToDetails(product.id);
      }
    });

    card.querySelector(".view-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      goToDetails(product.id);
    });

    card.querySelector(".wish-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      handleWishlistClick(product.id);
    });

    card.querySelector(".cart-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      addToCartHandler(product.id);
    });

    container.appendChild(card);
  });
}

function resetFilters() {
  currentFilter = "all";
  currentSort = "default";
  searchQuery = "";
  const searchInput = document.getElementById("product-search");
  if (searchInput) searchInput.value = "";
  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) sortSelect.value = "default";
  filterButtons.forEach((b) => {
    b.classList.remove("active", "bg-coffee-600", "text-white");
    b.classList.add("bg-transparent", "text-coffee-600", "border-coffee-600");
  });
  const allBtn = document.querySelector('.btns button[data-category="all"]');
  if (allBtn) {
    allBtn.classList.remove("bg-transparent", "text-coffee-600", "border-coffee-600");
    allBtn.classList.add("active", "bg-coffee-600", "text-white");
  }
  applyFiltersAndDisplay();
}

function addToCartHandler(id) {
  const p = products.find((x) => x.id == id);
  if (p) {
    const cartItem = {
      id: p.id,
      name: p.name,
      price: p.price,
      image: p.images && p.images.length > 0 ? p.images[0] : (p.image || ""),
      quantity: 1,
    };
    if (window.addToCart) {
      window.addToCart(cartItem);
      showToast(`${escapeHtml(p.name)} added to cart!`, "success");
    } else {
      console.warn("addToCart function not found globally");
    }
  }
}

function handleWishlistClick(id) {
  const product = products.find((p) => p.id == id);
  if (product && window.toggleWishlist) {
    const added = window.toggleWishlist(product);
    const btn = document.querySelector(`.wish-btn[data-id="${id}"]`);
    if (btn) {
      if (added) {
        btn.className = "p-2 rounded-full shadow-lg transition bg-red-500 text-white";
        btn.querySelector("i").classList.replace("fa-regular", "fa-solid");
        showToast(`${escapeHtml(product.name)} added to wishlist!`, "success");
      } else {
        btn.className = "p-2 rounded-full shadow-lg transition bg-white text-red-500 hover:bg-red-500 hover:text-white";
        btn.querySelector("i").classList.replace("fa-solid", "fa-regular");
        showToast(`${escapeHtml(product.name)} removed from wishlist`, "info");
      }
    }
  } else {
    console.warn("toggleWishlist function not found or product invalid");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("product-search");
  const sortSelect = document.getElementById("sort-select");

  if (searchInput) {
    let debounceTimer;
    searchInput.addEventListener("input", () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        searchQuery = searchInput.value.trim();
        applyFiltersAndDisplay();
      }, 300);
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      currentSort = sortSelect.value;
      applyFiltersAndDisplay();
    });
  }
});

window.resetFilters = resetFilters;
