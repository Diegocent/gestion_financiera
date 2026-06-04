import { create } from "zustand";
import type { Category, CategoryType } from "@prisma/client";

interface CategoryState {
  categories: Category[];
  setCategories: (categories: Category[]) => void;
  addCategory: (category: Category) => void;
  filterByTransactionType: (type: "Ingreso" | "Egreso") => Category[];
}

export const useCategoryStore = create<CategoryState>((set, get) => ({
  categories: [],

  setCategories: (categories) => set({ categories }),

  addCategory: (category) =>
    set((s) => ({ categories: [...s.categories, category] })),

  filterByTransactionType: (type) => {
    const target: CategoryType =
      type === "Ingreso" ? "Ingreso" : "Egreso";
    return get().categories.filter(
      (c) => c.type === target || c.type === "Ambos"
    );
  },
}));
