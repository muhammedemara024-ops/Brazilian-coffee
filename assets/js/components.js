const navbarHTML = `
  <nav class="fixed w-full top-0 z-50 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm shadow-sm py-4 transition-all duration-300" id="navbar" role="navigation" aria-label="Main navigation">
    <div class="container mx-auto px-6 flex justify-between items-center">
      <a href="index.html" class="text-2xl font-bold text-coffee-800 dark:text-coffee-400 brand flex items-center gap-2" aria-label="Brazilian Coffee - Home">
        <i class="fas fa-coffee"></i> Brazilian Coffee
      </a>
      
      <button id="mobile-menu-btn" class="lg:hidden text-coffee-800 dark:text-coffee-200" aria-label="Toggle mobile menu" aria-expanded="false" aria-controls="mobile-menu">
        <i class="fas fa-bars text-2xl"></i>
      </button>

      <div class="hidden lg:flex items-center gap-8" id="nav-links">
        <div class="flex gap-6 font-semibold">
          <a href="index.html" class="nav-link text-coffee-600 dark:text-coffee-300 hover:text-coffee-800 dark:hover:text-white transition" data-page="index.html" aria-current="page">Home</a>
          <a href="products.html" class="nav-link text-coffee-800 dark:text-gray-300 hover:text-coffee-600 dark:hover:text-white transition" data-page="products.html">Shop</a>
          <a href="about.html" class="nav-link text-coffee-800 dark:text-gray-300 hover:text-coffee-600 dark:hover:text-white transition" data-page="about.html">About Us</a>
          <a href="contact.html" class="nav-link text-coffee-800 dark:text-gray-300 hover:text-coffee-600 dark:hover:text-white transition" data-page="contact.html">Contact</a>
        </div>
        
        <div class="flex items-center gap-4" id="nav-actions">
           <a href="wishlist.html" class="relative text-coffee-600 dark:text-coffee-400 hover:text-coffee-800 transition" aria-label="Wishlist">
               <i class="fas fa-heart text-xl" aria-hidden="true"></i>
               <span id="wishlist-count-badge" class="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full hidden" aria-live="polite">0</span>
           </a>
           <a href="cart.html" class="relative text-coffee-600 dark:text-coffee-400 hover:text-coffee-800 transition" aria-label="Shopping Cart">
               <i class="fas fa-shopping-bag text-xl" aria-hidden="true"></i>
               <span id="cart-count-badge" class="absolute -top-2 -right-2 bg-coffee-700 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full hidden" aria-live="polite">0</span>
           </a>

          <button id="toggle-mode" class="ml-2 border-2 border-coffee-600 text-coffee-600 dark:border-coffee-400 dark:text-coffee-400 px-4 py-1 rounded-full hover:bg-coffee-600 hover:text-white transition font-medium text-sm" aria-label="Toggle dark mode">
            <i class="fas fa-moon" aria-hidden="true"></i>
          </button>
          <div id="auth-nav-container"></div>
        </div>
      </div>
    </div>
    
    <div class="hidden lg:hidden absolute top-full left-0 w-full bg-white dark:bg-zinc-900 shadow-lg p-4 flex-col gap-4 text-center" id="mobile-menu" role="menu" aria-label="Mobile navigation">
        <a href="index.html" class="block py-2 text-coffee-600 dark:text-coffee-300" role="menuitem">Home</a>
        <a href="products.html" class="block py-2 text-coffee-800 dark:text-gray-300" role="menuitem">Shop</a>
        <a href="about.html" class="block py-2 text-coffee-800 dark:text-gray-300" role="menuitem">About Us</a>
        <a href="contact.html" class="block py-2 text-coffee-800 dark:text-gray-300" role="menuitem">Contact</a>
        <a href="wishlist.html" class="block py-2 text-coffee-800 dark:text-gray-300" role="menuitem">Wishlist</a>
        <a href="cart.html" class="block py-2 text-coffee-800 dark:text-gray-300" role="menuitem">Cart</a>
        <div id="mobile-auth-container"></div>
    </div>
  </nav>
`;

const footerHTML = `
  <footer class="container mx-auto px-6" role="contentinfo">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        <div>
          <h4 class="text-2xl font-bold mb-4 flex items-center gap-2 text-white"><i class="fas fa-coffee" aria-hidden="true"></i> Brazilian Coffee</h4>
          <p class="text-gray-400 leading-relaxed">
            Ethically sourced, carefully roasted, and brewed with passion. We bring the best of the coffee world to your cup.
          </p>
        </div>
        <nav aria-label="Footer quick links">
          <h5 class="text-lg font-bold mb-4 text-coffee-300">Quick Links</h5>
          <ul class="space-y-2">
            <li><a href="index.html" class="text-gray-400 hover:text-white transition">Home</a></li>
            <li><a href="products.html" class="text-gray-400 hover:text-white transition">Shop</a></li>
            <li><a href="about.html" class="text-gray-400 hover:text-white transition">About Us</a></li>
            <li><a href="contact.html" class="text-gray-400 hover:text-white transition">Contact</a></li>
          </ul>
        </nav>
        <div>
          <h5 class="text-lg font-bold mb-4 text-coffee-300">Contact Us</h5>
          <p class="text-gray-400 mb-2">Email: <a href="mailto:hello@braziliancoffee.com" class="hover:text-white transition">hello@braziliancoffee.com</a></p>
          <p class="text-gray-400">Phone: <a href="tel:+201234567890" class="hover:text-white transition">+20 123 456 7890</a></p>
          
           <div class="flex gap-4 mt-4">
            <a href="https://facebook.com/braziliancoffee" target="_blank" rel="noopener noreferrer" class="text-gray-400 hover:text-white transition" aria-label="Facebook"><i class="fab fa-facebook-f" aria-hidden="true"></i></a>
            <a href="https://instagram.com/braziliancoffee" target="_blank" rel="noopener noreferrer" class="text-gray-400 hover:text-white transition" aria-label="Instagram"><i class="fab fa-instagram" aria-hidden="true"></i></a>
            <a href="https://twitter.com/braziliancoffee" target="_blank" rel="noopener noreferrer" class="text-gray-400 hover:text-white transition" aria-label="Twitter"><i class="fab fa-twitter" aria-hidden="true"></i></a>
           </div>
        </div>
      </div>
      <div class="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
        &copy; 2026 Brazilian Coffee. All rights reserved.
      </div>
    </footer>
`;

function loadComponents() {
  try {
    // Load Navbar
    const navbarContainer = document.getElementById("navbar-placeholder");
    if (navbarContainer) {
      navbarContainer.innerHTML = navbarHTML;
      initNavbar();
    }

    // Load Footer
    const footer = document.getElementById("footer-placeholder") || document.querySelector("footer.footer");

    if (footer) {
      if(footer.id === "footer-placeholder") {
           footer.className = "bg-coffee-900 text-white pt-16 pb-8";
      }
      footer.innerHTML = footerHTML;
    }
  } catch (error) {
    console.error("Failed to load components:", error);
  }
}

function initNavbar() {
     // Active Link Logic
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-link");
    
    navLinks.forEach(link => {
        if (link.getAttribute("data-page") === currentPath) {
            link.classList.add("text-coffee-900", "dark:text-white", "font-bold");
            link.classList.remove("text-coffee-600", "dark:text-coffee-300");
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    // Dark Mode Toggle
    const toggleBtn = document.getElementById('toggle-mode');
    const html = document.documentElement;

    const savedTheme = Storage.getString(StorageKeys.THEME);
    if (savedTheme) {
        html.classList.add(savedTheme);
    }

    if(toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            html.classList.toggle('dark');
            if(html.classList.contains('dark')) {
                Storage.setString(StorageKeys.THEME, 'dark');
            } else {
                Storage.remove(StorageKeys.THEME);
            }
        });
    }

    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.toggle('hidden');
            menuBtn.setAttribute('aria-expanded', !isHidden);
        });
    }

    updateBadges();
    window.addEventListener('cartUpdated', updateBadges);
    window.addEventListener('wishlistUpdated', updateBadges);

    const miniCartCheckoutBtn = document.getElementById("checkout");
    if (miniCartCheckoutBtn) {
      miniCartCheckoutBtn.addEventListener("click", () => {
        window.location.href = "checkout.html";
      });
    }

    const closeMiniBtns = document.querySelectorAll("#close-mini");
    closeMiniBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const miniCart = btn.closest("#mini-cart");
        if (miniCart) {
          miniCart.classList.add("translate-x-full");
        }
      });
    });

    renderAuthState();
    window.addEventListener("authStateChanged", renderAuthState);
}

function renderAuthState() {
  const authContainer = document.getElementById("auth-nav-container");
  const mobileAuthContainer = document.getElementById("mobile-auth-container");
  if (!authContainer) return;

  const isLoggedIn = AuthService.isLoggedIn();
  const user = AuthService.getCurrentUser();

  if (isLoggedIn && user) {
    authContainer.innerHTML = `
      <div class="flex items-center gap-3">
        <span class="text-coffee-700 dark:text-coffee-300 text-sm font-semibold whitespace-nowrap">${escapeHtml(user.name)}</span>
        <button id="logout-btn" class="bg-red-500 text-white px-3 py-1.5 rounded-full hover:bg-red-600 transition text-xs font-bold shadow-sm" aria-label="Logout">Logout</button>
      </div>
    `;
    if (mobileAuthContainer) {
      mobileAuthContainer.innerHTML = `
        <button id="mobile-logout-btn" class="block w-full bg-red-500 text-white py-2 rounded mt-2 font-bold" role="menuitem">Logout ${escapeHtml(user.name)}</button>
      `;
    }
  } else {
    authContainer.innerHTML = `<a href="login.html" class="bg-coffee-700 text-white px-5 py-2 rounded-full hover:bg-coffee-800 transition shadow-md text-sm" aria-label="Login to your account">Login</a>`;
    if (mobileAuthContainer) {
      mobileAuthContainer.innerHTML = `<a href="login.html" class="block w-full bg-coffee-700 text-white py-2 rounded mt-2 font-bold" role="menuitem">Login</a>`;
    }
  }

  const handleLogout = () => {
    AuthService.logout();
    renderAuthState();
    window.location.href = "index.html";
  };

  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", handleLogout);
  }

  const mobileLogoutBtn = document.getElementById("mobile-logout-btn");
  if (mobileLogoutBtn) {
    mobileLogoutBtn.addEventListener("click", handleLogout);
  }
}

function updateBadges() {
    const cartBadge = document.getElementById("cart-count-badge");
    const wishlistBadge = document.getElementById("wishlist-count-badge");

    if(cartBadge) {
        const items = Storage.get(StorageKeys.CART) || [];
        const count = items.reduce((sum, item) => sum + (item.quantity || item.qty || 1), 0);
        if(count > 0) {
            cartBadge.textContent = count;
            cartBadge.classList.remove("hidden");
        } else {
             cartBadge.classList.add("hidden");
        }
    }
    
    if(wishlistBadge) {
        const items = Storage.get(StorageKeys.WISHLIST) || [];
        const count = items.length;
        if(count > 0) {
            wishlistBadge.textContent = count;
            wishlistBadge.classList.remove("hidden");
        } else {
             wishlistBadge.classList.add("hidden");
        }
    }
}

// Execute immediately
loadComponents();
