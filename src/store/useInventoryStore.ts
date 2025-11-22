import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Item } from "../types/inventory";

export interface InventoryState {
  items: Item[];
  load: (data: Item[]) => void;
  add: (item: Item) => void;
  update: (id: string, data: Partial<Item>) => void;
  updateItem: (id: string, data: Partial<Item>) => void; // alias for clarity
  remove: (id: string) => void;
  clear: () => void;
}

export const useInventoryStore = create<InventoryState>()(
  persist(
    (set, get) => ({
      items: [],

      load: (data: Item[]) => set({ items: data }),

      add: (item: Item) =>
        set(() => ({
          items: [item, ...get().items],
        })),

      update: (id: string, data: Partial<Item>) =>
        set((state) => ({
          items: state.items.map((it) => (it.id === id ? { ...it, ...data } : it)),
        })),

      updateItem: (id: string, data: Partial<Item>) => {
        // same as update, kept for semantic clarity in the codebase
        set((state) => ({
          items: state.items.map((it) => (it.id === id ? { ...it, ...data } : it)),
        }));
      },

      remove: (id: string) =>
        set((state) => ({
          items: state.items.filter((it) => it.id !== id),
        })),

      clear: () => set({ items: [] }),
    }),
    {
      name: "inventory_store_v2",
      partialize: (state) => ({ items: state.items }),
    }
  )
);
