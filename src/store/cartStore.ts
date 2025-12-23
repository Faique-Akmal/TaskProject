import { create } from 'zustand';
import { Product } from './productStore';

type CartState = {
  items: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
};

export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addToCart: (product) => {
    const exists = get().items.find(i => i.id === product.id);
    if (exists) return; 

    set(state => ({
      items: [...state.items, product],
    }));
  },

  removeFromCart: (id) =>
    set(state => ({
      items: state.items.filter(i => i.id !== id),
    })),
}));
