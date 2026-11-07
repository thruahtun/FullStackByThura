import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { ProductItem } from "@/api/furnitureApi";

export interface CartItem {
  product: ProductItem;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  freeShippingThreshold: number;
  standardShippingFee: number;

  // Actions
  addToCart: (product: ProductItem, quantity?: number) => void;
  removeFromCart: (productId: string | number) => void;
  updateQuantity: (productId: string | number, quantity: number) => void;
  clearCart: () => void;

  // Computed helper selectors (convenient for consumers)
  getTotalItems: () => number;
  getSubtotal: () => number;
  getDiscountSavings: () => number;
  getShippingFee: () => number;
  getGrandTotal: () => number;
}

const FREE_SHIPPING_THRESHOLD = 200;
const STANDARD_SHIPPING_FEE = 25;

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      standardShippingFee: STANDARD_SHIPPING_FEE,

      addToCart: (product: ProductItem, quantity = 1) => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            (item) => String(item.product.id) === String(product.id)
          );
          if (existingIndex > -1) {
            const updated = [...state.items];
            updated[existingIndex] = {
              ...updated[existingIndex],
              quantity: updated[existingIndex].quantity + quantity,
            };
            return { items: updated };
          }
          return { items: [...state.items, { product, quantity }] };
        });
      },

      removeFromCart: (productId: string | number) => {
        set((state) => ({
          items: state.items.filter((item) => String(item.product.id) !== String(productId)),
        }));
      },

      updateQuantity: (productId: string | number, quantity: number) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            String(item.product.id) === String(productId) ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },

      getSubtotal: () => {
        return get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
      },

      getDiscountSavings: () => {
        return get().items.reduce((sum, item) => {
          if (item.product.originalPrice && item.product.originalPrice > item.product.price) {
            return sum + (item.product.originalPrice - item.product.price) * item.quantity;
          }
          return sum;
        }, 0);
      },

      getShippingFee: () => {
        const subtotal = get().getSubtotal();
        if (subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD) {
          return 0;
        }
        return STANDARD_SHIPPING_FEE;
      },

      getGrandTotal: () => {
        return get().getSubtotal() + get().getShippingFee();
      },
    }),
    {
      name: "furnco_cart_storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
