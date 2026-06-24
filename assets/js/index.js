document.addEventListener("DOMContentLoaded", () => {
  initHomePage();
  initBackToTop();
});

async function initHomePage() {
  try {
    const res = await fetch("assets/data/products.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const products = await res.json();
    const featured = products.filter(p => p.featured).slice(0, 4);
    displayFeaturedProducts(featured);
    displayRecentlyViewedProducts(products);
  } catch (error) {
    console.error("Failed to load featured products:", error);
  }
}

function displayFeaturedProducts(products) {
  const container = document.getElementById("featured-products");
  if (!container) return;

  container.innerHTML = "";

  products.forEach((product) => {
    const safeName = escapeHtml(product.name);
    const safeImage = escapeHtml(product.images[0]);

    const col = document.createElement("div");
    col.className = "bg-white dark:bg-zinc-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group cursor-pointer";
    col.addEventListener("click", () => {
      saveRecentlyViewed(product.id);
      window.location.href = `product-details.html?id=${product.id}`;
    });

    col.innerHTML = `
      <div class="overflow-hidden h-64">
        <img src="${safeImage}" alt="${safeName}" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-110 transition duration-500">
      </div>
      <div class="p-6 text-center">
        <h5 class="text-xl font-bold text-coffee-800 dark:text-white mb-2">${safeName}</h5>
        <p class="text-coffee-600 dark:text-coffee-400 font-semibold">$${product.price}</p>
      </div>
    `;
    container.appendChild(col);
  });
}

function displayRecentlyViewedProducts(allProducts) {
  const container = document.getElementById("recently-viewed");
  if (!container) return;

  const viewedIds = getRecentlyViewed();
  if (viewedIds.length === 0) {
    container.parentElement.classList.add("hidden");
    return;
  }

  container.parentElement.classList.remove("hidden");
  container.innerHTML = "";

  viewedIds.slice(0, 4).forEach((id) => {
    const product = allProducts.find(p => p.id == id);
    if (!product) return;

    const safeName = escapeHtml(product.name);
    const safeImage = escapeHtml(product.images[0]);

    const col = document.createElement("div");
    col.className = "bg-white dark:bg-zinc-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group cursor-pointer";
    col.addEventListener("click", () => {
      saveRecentlyViewed(product.id);
      window.location.href = `product-details.html?id=${product.id}`;
    });

    col.innerHTML = `
      <div class="overflow-hidden h-48">
        <img src="${safeImage}" alt="${safeName}" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-110 transition duration-500">
      </div>
      <div class="p-4 text-center">
        <h5 class="font-bold text-coffee-800 dark:text-white mb-1">${safeName}</h5>
        <p class="text-coffee-600 dark:text-coffee-400 font-semibold text-sm">$${product.price}</p>
      </div>
    `;
    container.appendChild(col);
  });
}