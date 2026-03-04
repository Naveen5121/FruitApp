import { create } from "zustand";

const useAppStore = create((set) => ({
  // User state
  user: null,
  isAuthenticated: false,
  location: {
    address: "HOME - paramjeet singh, 140 B bal",
    deliveryTime: "11 minutes",
  },

  // App state
  searchQuery: "",
  selectedCategory: null,

  // User actions
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  logout: () => set({ user: null, isAuthenticated: false }),

  // Location actions
  setLocation: (location) => set({ location }),

  // Search actions
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedCategory: (category) => set({ selectedCategory: category }),
}));

export default useAppStore;
