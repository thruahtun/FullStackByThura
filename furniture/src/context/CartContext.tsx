import React from "react";
import { useCartStore, type CartItem } from "@/store/useCartStore";
export type { CartItem };

// Zustand-powered Adapter Hook for backward-compatible useCart()
export function useCart() {
  const items = useCartStore((state) => state.items);
  const addToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);

  const freeShippingThreshold = useCartStore((state) => state.freeShippingThreshold);
  const getTotalItems = useCartStore((state) => state.getTotalItems);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getDiscountSavings = useCartStore((state) => state.getDiscountSavings);
  const getShippingFee = useCartStore((state) => state.getShippingFee);
  const getGrandTotal = useCartStore((state) => state.getGrandTotal);

  return {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    freeShippingThreshold,
    totalItems: getTotalItems(),
    subtotal: getSubtotal(),
    discountSavings: getDiscountSavings(),
    shippingFee: getShippingFee(),
    grandTotal: getGrandTotal(),
  };
}

// Pass-through Provider for backward compatibility
export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <>{children}</>;
};
