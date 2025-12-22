import { type ReactNode, createContext, useContext, useState } from 'react';
import { type StoreApi, createStore, useStore as useZustandStore } from 'zustand';
import type { State, Product } from './types';

const populateStore = (initialState: Pick<State, 'products'>): StoreApi<State> =>
  createStore<State>((set) => ({
    ...initialState,
    cart: [],
    searchQuery: '',

    addToCart: (product: Product) => {
      set((state) => {
        const existingItem = state.cart.find((item) => item.id === product.id);
        if (existingItem) {
          return {
            cart: state.cart.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity < 10 ? item.quantity + 1 : item.quantity }
                : item
            ),
          };
        }
        return { cart: [...state.cart, { ...product, quantity: 1, isSelected: true }] };
      });
    },

    removeFromCart: (id: string) => {
      set((state) => ({
        cart: state.cart.filter((item) => item.id !== id),
      }));
    },

    updateQuantity: (id: string, action: 'increase' | 'decrease') => {
      set((state) => ({
        cart: state.cart.map((item) => {
          if (item.id === id) {
            const newQuantity =
              action === 'increase'
                ? Math.min(item.quantity + 1, 10)
                : Math.max(item.quantity - 1, 1);
            return { ...item, quantity: newQuantity };
          }
          return item;
        }),
      }));
    },

    toggleItemSelection: (id: string) => {
      set((state) => ({
        cart: state.cart.map((item) =>
          item.id === id ? { ...item, isSelected: !item.isSelected } : item
        ),
      }));
    },

    toggleAllSelection: (isSelected: boolean) => {
      set((state) => ({
        cart: state.cart.map((item) => ({ ...item, isSelected })),
      }));
    },

    clearCart: () => {
      set(() => ({ cart: [] }));
    },

    setSearchQuery: (query: string) => {
      set(() => ({ searchQuery: query }));
    },
  }));

const StoreContext = createContext<StoreApi<State> | null>(null);

export const StoreProvider = ({
  initialState,
  children,
}: {
  initialState: Pick<State, 'products'>;
  children?: ReactNode;
}) => {
  const [store] = useState(() => populateStore(initialState));
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
};

export const useStore = <S,>(selector: (state: State) => S): S => {
  const store = useContext(StoreContext);
  if (!store) throw new Error('[ERROR] useStore must be used within a StoreProvider');
  return useZustandStore(store, selector);
};