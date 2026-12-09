import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MAX_COMPARISON_ITEMS } from '@/shared/config/constants';

interface ComparisonStore {
  productIds: string[];
  toggleProduct: (productId: string) => { added: boolean; limitReached: boolean };
  removeProduct: (productId: string) => void;
  clearAll: () => void;
}

export const useComparisonStore = create<ComparisonStore>()(
  persist(
    (set, get) => ({
      productIds: ['lenovo-thinkpad-x1-carbon', 'apple-macbook-pro-14-m3'],
      toggleProduct: (productId) => {
        const current = get().productIds;
        if (current.includes(productId)) {
          set({ productIds: current.filter((id) => id !== productId) });
          return { added: false, limitReached: false };
        }
        if (current.length >= MAX_COMPARISON_ITEMS) {
          return { added: false, limitReached: true };
        }
        set({ productIds: [...current, productId] });
        return { added: true, limitReached: false };
      },
      removeProduct: (productId) =>
        set((state) => ({
          productIds: state.productIds.filter((id) => id !== productId),
        })),
      clearAll: () => set({ productIds: [] }),
    }),
    {
      name: 'laptophub_comparison_v1',
    }
  )
);
