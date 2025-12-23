import { create } from 'zustand';
import { fetchAllProducts } from '../api/productsApi';

export type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  description: string;
  rating: { rate: number; count: number };
};

type Store = {
  all: Product[];
  filtered: Product[];
  visible: Product[];
  page: number;
  loading: boolean;
  search: string;
  minRating: number;
  maxPrice: number;
  load: () => Promise<void>;
  loadMore: () => void;
  setSearch: (v: string) => void;
  setFilters: (rating: number, price: number) => void;
};

const PAGE_SIZE = 10;

export const useProductStore = create<Store>((set, get) => ({
  all: [],
  filtered: [],
  visible: [],
  page: 1,
  loading: false,
  search: '',
  minRating: 0,
  maxPrice: 100000,

  load: async () => {
    set({ loading: true });
    const data = await fetchAllProducts();

    set({
      all: data,
      filtered: data,
      visible: data.slice(0, PAGE_SIZE),
      page: 1,
      loading: false,
    });
  },

  loadMore: () => {
    const { page, filtered } = get();
    const nextPage = page + 1;

    set({
      visible: filtered.slice(0, nextPage * PAGE_SIZE),
      page: nextPage,
    });
  },

  setSearch: (v) => {
    const { all, minRating, maxPrice } = get();
    const text = v.toLowerCase();

    const filtered = all.filter(p =>
      (p.title.toLowerCase().includes(text) ||
        p.category.toLowerCase().includes(text)) &&
      p.rating.rate >= minRating &&
      p.price <= maxPrice
    );

    set({
      search: v,
      filtered,
      visible: filtered.slice(0, PAGE_SIZE),
      page: 1,
    });
  },

  setFilters: (rating, price) => {
    const { all, search } = get();
    const text = search.toLowerCase();

    const filtered = all.filter(p =>
      p.rating.rate >= rating &&
      p.price <= price &&
      (p.title.toLowerCase().includes(text) ||
        p.category.toLowerCase().includes(text))
    );

    set({
      minRating: rating,
      maxPrice: price,
      filtered,
      visible: filtered.slice(0, PAGE_SIZE),
      page: 1,
    });
  },
}));
