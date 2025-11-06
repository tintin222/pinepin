import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Cart, CartItem, Product, CryptoCurrency } from '../types';

interface CartStore extends Cart {
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updateCrypto: (productId: string, crypto: CryptoCurrency) => void;
  clearCart: () => void;
  calculateTotal: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      cryptoTotal: undefined,

      addItem: (product, quantity = 1) => {
        const items = get().items;
        const existingItem = items.find((item) => item.product.id === product.id);

        if (existingItem) {
          set({
            items: items.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          set({
            items: [...items, { product, quantity, selectedCrypto: 'BTC' }],
          });
        }
        get().calculateTotal();
      },

      removeItem: (productId) => {
        set({
          items: get().items.filter((item) => item.product.id !== productId),
        });
        get().calculateTotal();
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        });
        get().calculateTotal();
      },

      updateCrypto: (productId, crypto) => {
        set({
          items: get().items.map((item) =>
            item.product.id === productId
              ? { ...item, selectedCrypto: crypto }
              : item
          ),
        });
        get().calculateTotal();
      },

      clearCart: () => {
        set({ items: [], total: 0, cryptoTotal: undefined });
      },

      calculateTotal: () => {
        const items = get().items;
        const total = items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        );
        set({ total });
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);
