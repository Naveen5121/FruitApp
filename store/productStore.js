import { create } from 'zustand';

const useProductStore = create((set) => ({
  selectedVariant: null,
  setSelectedVariant: (variantId) => set({ selectedVariant: variantId }),
  clearSelectedVariant: () => set({ selectedVariant: null }),
}));

export default useProductStore;



