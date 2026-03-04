import { create } from "zustand";

const useCartStore = create((set, get) => ({
  items: [],
  totalItems: 0,
  totalPrice: 0,

  // Add item to cart
  addItem: (product) => {
    const items = get().items;
    const existingItem = items.find(
      (item) => item.id === product.id && item.variant === product.variant
    );

    if (existingItem) {
      // Update quantity if item exists
      const updatedItems = items.map((item) =>
        item.id === product.id && item.variant === product.variant
          ? { ...item, quantity: item.quantity + (product.quantity || 1) }
          : item
      );
      set({ items: updatedItems });
    } else {
      // Add new item
      const newItem = {
        ...product,
        quantity: product.quantity || 1,
      };
      set({ items: [...items, newItem] });
    }

    get().calculateTotals();
  },

  // Remove item from cart
  removeItem: (id, variant) => {
    const items = get().items.filter(
      (item) => !(item.id === id && item.variant === variant)
    );
    set({ items });
    get().calculateTotals();
  },

  // Update item quantity
  updateQuantity: (id, variant, quantity) => {
    if (quantity <= 0) {
      get().removeItem(id, variant);
      return;
    }

    const items = get().items.map((item) =>
      item.id === id && item.variant === variant
        ? { ...item, quantity }
        : item
    );
    set({ items });
    get().calculateTotals();
  },

  // Increase quantity
  increaseQuantity: (id, variant) => {
    const items = get().items.map((item) =>
      item.id === id && item.variant === variant
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    set({ items });
    get().calculateTotals();
  },

  // Decrease quantity
  decreaseQuantity: (id, variant) => {
    const items = get().items
      .map((item) => {
        if (item.id === id && item.variant === variant) {
          if (item.quantity <= 1) {
            return null; // remove if quantity goes to 0
          }
          return { ...item, quantity: item.quantity - 1 };
        }
        return item;
      })
      .filter(Boolean);
    set({ items });
    get().calculateTotals();
  },

  // Get item quantity
  getItemQuantity: (id, variant) => {
    const item = get().items.find(
      (item) => item.id === id && item.variant === variant
    );
    return item ? item.quantity : 0;
  },

  // Check if item is in cart
  isInCart: (id, variant) => {
    return get().items.some(
      (item) => item.id === id && item.variant === variant
    );
  },

  // Calculate totals
  calculateTotals: () => {
    const items = get().items;
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    set({ totalItems, totalPrice });
  },

  // Clear cart
  clearCart: () => {
    set({ items: [], totalItems: 0, totalPrice: 0 });
  },
}));

export default useCartStore;
