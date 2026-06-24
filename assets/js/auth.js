const AuthService = {
  _users: null,

  _loadUsers() {
    if (this._users === null) {
      this._users = Storage.get(StorageKeys.USERS) || [];
    }
    return this._users;
  },

  _saveUsers() {
    Storage.set(StorageKeys.USERS, this._users);
  },

  _resetCache() {
    this._users = null;
  },

  login(email, password) {
    const users = this._loadUsers();
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    const user = users.find(
      (u) => u.email.toLowerCase() === trimmedEmail.toLowerCase()
    );

    if (!user) {
      return { success: false, message: "No account found with this email" };
    }

    if (user.password !== trimmedPassword) {
      return { success: false, message: "Incorrect password" };
    }

    const session = {
      name: user.name,
      email: user.email,
      password: user.password,
      items: user.items || [],
      wishlist: user.wishlist || [],
      shippingAddress: user.shippingAddress || null,
      orders: user.orders || [],
    };

    Storage.set(StorageKeys.USER, session);
    Storage.setString(StorageKeys.IS_LOGIN, "true");

    window.dispatchEvent(new Event("authStateChanged"));

    return { success: true, user: session };
  },

  register(name, email, password) {
    const users = this._loadUsers();
    const trimmedEmail = email.trim().toLowerCase();

    const existing = users.find((u) => u.email.toLowerCase() === trimmedEmail);
    if (existing) {
      return { success: false, message: "This email is already registered" };
    }

    const newUser = {
      name: name.trim(),
      email: trimmedEmail,
      password: password.trim(),
      items: [],
      wishlist: [],
      shippingAddress: null,
      orders: [],
    };

    users.push(newUser);
    this._saveUsers();

    return { success: true, email: trimmedEmail };
  },

  getCurrentUser() {
    return Storage.get(StorageKeys.USER);
  },

  isLoggedIn() {
    return Storage.getString(StorageKeys.IS_LOGIN) === "true" && this.getCurrentUser() !== null;
  },

  requireAuth(redirectUrl) {
    if (!this.isLoggedIn()) {
      const toast = window.showToast || function(m) { alert(m); };
      toast("Please login to continue", "error");
      setTimeout(() => {
        window.location.href = redirectUrl || "login.html";
      }, 1500);
      return false;
    }
    return true;
  },

  logout() {
    Storage.remove(StorageKeys.USER);
    Storage.remove(StorageKeys.IS_LOGIN);
    this._resetCache();
    window.dispatchEvent(new Event("authStateChanged"));
    window.dispatchEvent(new Event("cartUpdated"));
    window.dispatchEvent(new Event("wishlistUpdated"));
  },

  updateCurrentUser(updates) {
    const user = this.getCurrentUser();
    if (!user) return;
    const updated = { ...user, ...updates };
    Storage.set(StorageKeys.USER, updated);

    const users = this._loadUsers();
    const idx = users.findIndex((u) => u.email.toLowerCase() === user.email.toLowerCase());
    if (idx !== -1) {
      users[idx] = { ...users[idx], ...updates };
      this._saveUsers();
    }
  },

  getAllUsers() {
    return this._loadUsers();
  },
};

window.AuthService = AuthService;
