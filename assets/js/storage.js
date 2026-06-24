const StorageKeys = {
  CART: "cart",
  USER: "user",
  IS_LOGIN: "islogin",
  USERS: "users",
  WISHLIST: "wishlist",
  RECENTLY_VIEWED: "recentlyViewed",
  CONTACT_MESSAGES: "contactMessages",
  ORDER_HISTORY: "orderHistory",
  DISCOUNT_CODE: "discountCode",
  THEME: "theme",
};

const Storage = {
  get(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      console.error(`Storage.get(${key}) failed:`, error);
      return null;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Storage.set(${key}) failed:`, error);
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Storage.remove(${key}) failed:`, error);
    }
  },

  getString(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.error(`Storage.getString(${key}) failed:`, error);
      return null;
    }
  },

  setString(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.error(`Storage.setString(${key}) failed:`, error);
    }
  },
};

window.StorageKeys = StorageKeys;
window.Storage = Storage;
