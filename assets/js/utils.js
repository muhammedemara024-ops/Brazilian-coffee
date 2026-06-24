const TOAST_DURATION_MS = 3500;
const RECENTLY_VIEWED_MAX = 8;

function showToast(message, type) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  const bgColor = type === "success" ? "bg-green-600" : type === "error" ? "bg-red-600" : "bg-coffee-600";
  const icon = type === "success" ? "fa-check-circle" : type === "error" ? "fa-exclamation-circle" : "fa-info-circle";

  toast.className = `${bgColor} text-white px-5 py-3 rounded-lg shadow-lg flex items-center gap-3 transform translate-x-[400px] opacity-0 transition-all duration-400`;
  toast.innerHTML = `<i class="fas ${icon}"></i><span>${message}</span>`;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.remove("translate-x-[400px]", "opacity-0");
    toast.classList.add("translate-x-0", "opacity-100");
  });

  setTimeout(() => {
    toast.classList.remove("translate-x-0", "opacity-100");
    toast.classList.add("translate-x-[400px]", "opacity-0");
    setTimeout(() => toast.remove(), 400);
  }, TOAST_DURATION_MS);
}

function saveRecentlyViewed(productId) {
  try {
    let viewed = Storage.get(StorageKeys.RECENTLY_VIEWED) || [];
    viewed = viewed.filter(id => id !== productId);
    viewed.unshift(productId);
    if (viewed.length > RECENTLY_VIEWED_MAX) {
      viewed = viewed.slice(0, RECENTLY_VIEWED_MAX);
    }
    Storage.set(StorageKeys.RECENTLY_VIEWED, viewed);
  } catch (error) {
    console.error("Failed to save recently viewed:", error);
  }
}

function getRecentlyViewed() {
  try {
    return Storage.get(StorageKeys.RECENTLY_VIEWED) || [];
  } catch (error) {
    console.error("Failed to get recently viewed:", error);
    return [];
  }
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

function showSkeleton(container, count) {
  if (!container) return;
  container.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const skeleton = document.createElement("div");
    skeleton.className = "bg-white dark:bg-zinc-800 rounded-xl overflow-hidden shadow-sm animate-pulse";
    skeleton.innerHTML = `
      <div class="h-64 bg-gray-200 dark:bg-zinc-700"></div>
      <div class="p-5 space-y-3">
        <div class="h-5 bg-gray-200 dark:bg-zinc-700 rounded w-3/4"></div>
        <div class="h-4 bg-gray-200 dark:bg-zinc-700 rounded w-1/4"></div>
        <div class="h-3 bg-gray-200 dark:bg-zinc-700 rounded w-full"></div>
        <div class="h-3 bg-gray-200 dark:bg-zinc-700 rounded w-2/3"></div>
      </div>
    `;
    container.appendChild(skeleton);
  }
}

function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      btn.classList.remove("opacity-0", "pointer-events-none");
      btn.classList.add("opacity-100", "pointer-events-auto");
    } else {
      btn.classList.remove("opacity-100", "pointer-events-auto");
      btn.classList.add("opacity-0", "pointer-events-none");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function shareProduct(name, url) {
  if (navigator.share) {
    navigator.share({ title: name, url: url }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => {
      showToast("Link copied to clipboard!", "success");
    }).catch(() => {
      prompt("Copy this link:", url);
    });
  } else {
    prompt("Copy this link:", url);
  }
}

function showLoading(container) {
  if (!container) return;
  container.innerHTML = '<div class="col-span-full text-center py-12"><i class="fas fa-spinner fa-spin text-3xl text-coffee-600"></i><p class="mt-2 text-gray-500">Loading...</p></div>';
}

window.showToast = showToast;
window.saveRecentlyViewed = saveRecentlyViewed;
window.getRecentlyViewed = getRecentlyViewed;
window.getStarHTML = getStarHTML;
window.showSkeleton = showSkeleton;
window.initBackToTop = initBackToTop;
window.shareProduct = shareProduct;
window.showLoading = showLoading;