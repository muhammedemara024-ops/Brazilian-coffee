let products = null;

fetch("assets/data/products.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  })
  .then((data) => {
    products = data;
    showDetail();
    showSimilarProducts();
  })
  .catch((error) => {
    console.error("Failed to load products:", error);
    const mainImgContainer = document.querySelector(".main-image");
    if (mainImgContainer) {
      mainImgContainer.innerHTML = '<p class="text-center text-red-500 py-8">Failed to load product details. Please refresh the page.</p>';
    }
  });

const productId = new URLSearchParams(window.location.search).get("id");

document.addEventListener("DOMContentLoaded", initBackToTop);

const REDIRECT_DELAY_MS = 4000;

function showDetail() {
  try {
    const mainImgContainer = document.querySelector(".main-image");
    const subImgContainer = document.querySelector(".sub-images"); // Select the new sub-images container
    const nameEl = document.querySelector(".name");
    const priceEl = document.querySelector(".price");
    const descEl = document.querySelector(".description");
    const wishBtn = document.querySelector(".add-to-wishlist");

    const product = products.find((p) => p.id == productId);

    if (product) {
      // 1. Handle Images (Array logic)
      // Check if 'images' array exists and has items, otherwise fallback to single 'image' or placeholder
      let imageList = product.images && product.images.length > 0 ? product.images : (product.image ? [product.image] : ['assets/images/placeholder.png']);

      // Set Main Image (First one by default)
      mainImgContainer.innerHTML = `<img src="${imageList[0]}" id="mainImgDisplay" alt="${product.name}" class="w-full h-full object-contain transition-transform duration-500 hover:scale-110 cursor-zoom-in">`;

      // Clear previous sub-images
      subImgContainer.innerHTML = "";

      // Generate Sub Images
      imageList.forEach((imgSrc, index) => {
        const imgEl = document.createElement("img");
        imgEl.src = imgSrc;
        // Tailwind classes for thumbnails
        imgEl.className = "sub-thumb w-20 h-20 object-cover rounded-lg cursor-pointer border-2 transition-all hover:opacity-100";

        if (index === 0) {
            imgEl.classList.add("border-coffee-600", "opacity-100", "scale-105");
            imgEl.classList.remove("border-transparent", "opacity-70");
        } else {
            imgEl.classList.add("border-transparent", "opacity-70");
        }

        imgEl.addEventListener("mouseover", function () {
          const mainImg = document.getElementById("mainImgDisplay");
          if (mainImg) mainImg.src = this.src;

          document.querySelectorAll(".sub-thumb").forEach((el) => {
              el.classList.remove("border-coffee-600", "opacity-100", "scale-105");
              el.classList.add("border-transparent", "opacity-70");
          });

          this.classList.remove("border-transparent", "opacity-70");
          this.classList.add("border-coffee-600", "opacity-100", "scale-105");
        });

        subImgContainer.appendChild(imgEl);
      });

      saveRecentlyViewed(product.id);

      const rateEl = document.querySelector(".rate");
      if (rateEl && product.rating) {
        rateEl.innerHTML = getStarHTML(product.rating);
      }

      nameEl.innerText = product.name;
      priceEl.innerText = `$${product.price}`;
      descEl.innerText = product.description;

      const stockEl = document.querySelector(".stock-info");
      if (stockEl && product.stock !== undefined) {
        stockEl.textContent = product.stock > 0 ? `In Stock (${product.stock} available)` : "Out of Stock";
        stockEl.className = `stock-info text-sm font-semibold ${product.stock > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`;
      }

      const badgeEl = document.querySelector(".product-badge");
      if (badgeEl && product.badge) {
        badgeEl.textContent = product.badge;
        badgeEl.classList.remove("hidden");
      } else if (badgeEl) {
        badgeEl.classList.add("hidden");
      }

      const shareBtn = document.getElementById("share-product-btn");
      if (shareBtn) {
        shareBtn.addEventListener("click", () => {
          const url = `${window.location.origin}${window.location.pathname}?id=${product.id}`;
          shareProduct(product.name, url);
        });
      }

      // 3. Wishlist Logic
      let wishlist = getWishlist();
      let isInWishlist = wishlist.some((item) => item.id == product.id);

      function updateButtonState() {
        if (isInWishlist) {
          wishBtn.innerHTML = '<i class="fa-solid fa-heart"></i> Wishlisted';
          wishBtn.classList.add("active");
        } else {
          wishBtn.innerHTML =
            '<i class="fa-regular fa-heart"></i> Add to Wishlist';
          wishBtn.classList.remove("active");
        }
      }
      updateButtonState();

      wishBtn.addEventListener("click", () => {
        try {
          wishlist = getWishlist();
          if (isInWishlist) {
            wishlist = wishlist.filter((item) => item.id != product.id);
            isInWishlist = false;
            showToast("Removed from wishlist", "info");
          } else {
            wishlist.push({
              id: product.id,
              name: product.name,
              price: product.price,
              image: imageList[0],
            });
            isInWishlist = true;
            showToast("Added to wishlist!", "success");
          }
          saveWishlist(wishlist);
          updateButtonState();
        } catch (error) {
          console.error("Failed to update wishlist:", error);
          showToast("Failed to update wishlist", "error");
        }
      });

      const cartBtn = document.querySelector(".add-to-cart-btn");
      if (cartBtn) {
        cartBtn.addEventListener("click", () => {
          try {
            const validImage = imageList && imageList.length > 0 ? imageList[0] : (product.image || 'assets/images/placeholder.jpg');

            addItemToCart({
              id: product.id,
              name: product.name,
              price: product.price,
              image: validImage,
              quantity: 1,
              maxStock: product.quantity,
              description: product.description
            });

            showToast(`${escapeHtml(product.name)} added to cart!`, "success");
          } catch (error) {
            console.error("Failed to add item to cart:", error);
            showToast("Failed to add item to cart", "error");
          }
        });
      }
    } else {
      const mainImgContainer = document.querySelector(".main-image");
      if (mainImgContainer) {
        mainImgContainer.innerHTML = '<p class="text-center text-red-500 py-8">Product not found.</p>';
      }
    }
  } catch (error) {
    console.error("Failed to show product details:", error);
    const mainImgContainer = document.querySelector(".main-image");
    if (mainImgContainer) {
      mainImgContainer.innerHTML = '<p class="text-center text-red-500 py-8">Failed to load product details. Please refresh the page.</p>';
    }
  }
}

function showSimilarProducts() {
  try {
    const simContainer = document.querySelector(".simImages");
    if (!products) return;

    const SIMILAR_PRODUCTS_COUNT = 4;
    const similarProducts = products
      .filter((p) => p.id != productId)
      .sort(() => 0.5 - Math.random()) // Randomize
      .slice(0, SIMILAR_PRODUCTS_COUNT); // Take 4

    simContainer.innerHTML = "";

    similarProducts.forEach((product) => {
      let imageSrc =
        product.images && product.images.length > 0
          ? product.images[0]
          : product.image;

      let newProduct = document.createElement("div");
      // Tailwind classes for similar product card
      newProduct.className = "bg-white dark:bg-zinc-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 cursor-pointer border border-gray-100 dark:border-zinc-700 group";
      newProduct.innerHTML = `
              <a href="product-details.html?id=${product.id}" class="block h-full">
                  <div class="overflow-hidden h-48 relative">
                     <img src="${imageSrc}" alt="${product.name}" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-110 transition duration-500">
                     <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <div class="p-4">
                     <h3 class="text-md font-bold text-coffee-800 dark:text-white mb-1 truncate">${escapeHtml(product.name)}</h3>
                     <div class="text-coffee-600 dark:text-coffee-400 font-bold">$${product.price ? product.price.toFixed(2) : "0.00"}</div>
                  </div>
              </a>
          `;
      simContainer.appendChild(newProduct);
    });
  } catch (error) {
    console.error("Failed to show similar products:", error);
  }
}
