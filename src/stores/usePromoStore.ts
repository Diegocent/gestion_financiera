import { create } from "zustand";
import type { PromotionWithCategory } from "@/types";
import { filterActivePromotions } from "@/lib/promotions";

interface PromoState {
  promotions: PromotionWithCategory[];
  setPromotions: (promos: PromotionWithCategory[]) => void;
  addPromotion: (promo: PromotionWithCategory) => void;
  removePromotion: (id: string) => void;
  activeToday: (date?: Date) => PromotionWithCategory[];
}

export const usePromoStore = create<PromoState>((set, get) => ({
  promotions: [],

  setPromotions: (promotions) => set({ promotions }),

  addPromotion: (promo) =>
    set((s) => ({ promotions: [...s.promotions, promo] })),

  removePromotion: (id) =>
    set((s) => ({
      promotions: s.promotions.filter((p) => p.id !== id),
    })),

  activeToday: (date) => filterActivePromotions(get().promotions, date),
}));
