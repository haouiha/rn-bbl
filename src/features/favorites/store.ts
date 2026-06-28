import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Product } from '../products';

interface FavoritesState {
  items: Product[];
  toggle: (product: Product) => void;
  remove: (id: number) => void;
  isFavorite: (id: number) => boolean;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: product =>
        set(state =>
          state.items.some(item => item.id === product.id)
            ? { items: state.items.filter(item => item.id !== product.id) }
            : { items: [product, ...state.items] },
        ),
      remove: id =>
        set(state => ({
          items: state.items.filter(item => item.id !== id),
        })),
      isFavorite: id => get().items.some(item => item.id === id),
    }),
    {
      name: 'favorites-storage',
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
      migrate: persisted => {
        const items = (persisted as Partial<FavoritesState> | undefined)?.items;
        if (items && !Array.isArray(items)) {
          return { items: Object.values(items) } as FavoritesState;
        }
        return persisted as FavoritesState;
      },
    },
  ),
);

export const useFavoritesList = (): Product[] =>
  useFavoritesStore(state => state.items);
