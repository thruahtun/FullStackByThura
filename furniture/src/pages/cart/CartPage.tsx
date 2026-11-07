import { useState } from "react";
import { Link } from "react-router";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  Check,
  Tag,
} from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { cn } from "@/lib/utils";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);
  const freeShippingThreshold = useCartStore((state) => state.freeShippingThreshold);

  const totalItems = useCartStore((state) => state.getTotalItems());
  const subtotal = useCartStore((state) => state.getSubtotal());
  const discountSavings = useCartStore((state) => state.getDiscountSavings());
  const shippingFee = useCartStore((state) => state.getShippingFee());
  const grandTotal = useCartStore((state) => state.getGrandTotal());

  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState("");
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "success">("cart");

  const promoDiscount = appliedPromo === "FURN20" ? subtotal * 0.2 : 0;
  const finalTotal = Math.max(0, grandTotal - promoDiscount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError("");
    if (promoCode.trim().toUpperCase() === "FURN20") {
      setAppliedPromo("FURN20");
    } else {
      setPromoError("Invalid code. Try 'FURN20' for 20% off.");
    }
  };

  const handleCheckout = () => {
    setCheckoutStep("success");
    clearCart();
  };

  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  // ─── Checkout Success Screen ───
  if (checkoutStep === "success") {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-6 py-16 bg-stone-50">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-stone-200/80 shadow-xl text-center flex flex-col items-center">
          <div className="size-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
            <Check className="size-8" />
          </div>
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest mb-1">
            Order Confirmed
          </span>
          <h2 className="text-2xl font-black text-stone-900 tracking-tight">
            Thank You for Your Order!
          </h2>
          <p className="text-stone-500 text-sm mt-2 leading-relaxed">
            We've received your furniture order. Our white-glove logistics team will contact you shortly to schedule your preferred delivery time slot.
          </p>
          <div className="w-full bg-stone-50 rounded-2xl p-4 my-6 text-left border border-stone-100 space-y-1.5 text-xs">
            <div className="flex justify-between text-stone-500">
              <span>Order Reference:</span>
              <span className="font-mono font-bold text-stone-800">#FC-{Math.floor(100000 + Math.random() * 900000)}</span>
            </div>
            <div className="flex justify-between text-stone-500">
              <span>Estimated Delivery:</span>
              <span className="font-semibold text-stone-800">3 - 5 Business Days</span>
            </div>
            <div className="flex justify-between text-stone-500">
              <span>White-Glove Assembly:</span>
              <span className="font-semibold text-emerald-600">Included Complimentary</span>
            </div>
          </div>
          <Link
            to="/products"
            onClick={() => setCheckoutStep("cart")}
            className="w-full py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm transition-colors shadow-md"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  // ─── Empty Cart Screen ───
  if (items.length === 0) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-6 py-16 bg-stone-50">
        <div className="max-w-lg w-full bg-white rounded-3xl p-10 border border-stone-200/80 shadow-xs text-center flex flex-col items-center">
          <div className="size-20 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mb-5">
            <ShoppingBag className="size-10" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">
            Your Shopping Cart is Empty
          </h2>
          <p className="text-stone-500 text-sm mt-2 max-w-sm leading-relaxed">
            Looks like you haven't added any furniture yet. Explore our handcrafted collections across Living Room, Bedroom, Dining, and Office.
          </p>

          <div className="grid grid-cols-2 gap-2.5 w-full my-6">
            <Link
              to="/products?category=Living+Room"
              className="p-3 rounded-xl bg-stone-50 hover:bg-amber-50 hover:text-amber-800 text-stone-700 text-xs font-semibold border border-stone-200/60 transition-colors"
            >
              Living Room
            </Link>
            <Link
              to="/products?category=Bedroom"
              className="p-3 rounded-xl bg-stone-50 hover:bg-amber-50 hover:text-amber-800 text-stone-700 text-xs font-semibold border border-stone-200/60 transition-colors"
            >
              Bedroom
            </Link>
            <Link
              to="/products?category=Dining"
              className="p-3 rounded-xl bg-stone-50 hover:bg-amber-50 hover:text-amber-800 text-stone-700 text-xs font-semibold border border-stone-200/60 transition-colors"
            >
              Dining
            </Link>
            <Link
              to="/products?category=Office"
              className="p-3 rounded-xl bg-stone-50 hover:bg-amber-50 hover:text-amber-800 text-stone-700 text-xs font-semibold border border-stone-200/60 transition-colors"
            >
              Office
            </Link>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-stone-900 hover:bg-amber-700 text-white font-bold text-sm transition-all shadow-md"
          >
            Explore All Products <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    );
  }

  // ─── Active Cart Screen ───
  return (
    <div className="min-h-screen bg-stone-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stone-200">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-amber-700 uppercase tracking-widest mb-1">
              <ShoppingBag className="size-3.5" />
              Review Your Selections
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight">
              Shopping Cart
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-stone-500">
              <strong className="text-stone-900">{totalItems}</strong> {totalItems === 1 ? "item" : "items"}
            </span>
            <button
              onClick={clearCart}
              className="text-xs font-semibold text-stone-400 hover:text-rose-600 transition-colors"
            >
              Clear Cart
            </button>
          </div>
        </div>

        {/* Free Shipping Progress Indicator */}
        <div className="mt-6 p-4 rounded-2xl bg-white border border-stone-200/80 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-bold mb-2">
            <span className="flex items-center gap-1.5 text-stone-700">
              <Truck className="size-4 text-amber-600" />
              {amountNeededForFreeShipping > 0
                ? `Add $${amountNeededForFreeShipping.toLocaleString()} more to qualify for Free White-Glove Delivery`
                : "🎉 Congratulations! You qualify for Free White-Glove Delivery"}
            </span>
            <span className="text-amber-700">{freeShippingProgress}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-600 to-amber-500 rounded-full transition-all duration-500"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Two-Column Layout */}
        <div className="grid lg:grid-cols-12 gap-8 mt-8 items-start">
          {/* Left Column: Product Items List */}
          <div className="lg:col-span-8 space-y-4">
            {items.map(({ product, quantity }) => {
              const lineTotal = product.price * quantity;
              const unitOriginalPrice = product.originalPrice || Math.round(product.price * 1.25);

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/80 shadow-xs flex flex-col sm:flex-row gap-5 items-stretch sm:items-center hover:border-stone-300 transition-all"
                >
                  {/* Thumbnail Image */}
                  <div className="relative size-24 sm:size-28 rounded-xl bg-stone-100 overflow-hidden shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    {product.discountPercentage && product.discountPercentage > 0 && (
                      <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold">
                        -{product.discountPercentage}%
                      </span>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 uppercase tracking-wider">
                        {product.category}
                      </span>
                      {product.material && (
                        <span className="text-[11px] text-stone-400">
                          • {product.material}
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold text-stone-900 text-base truncate">
                      {product.name}
                    </h3>

                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-sm font-black text-stone-900">
                        ${product.price.toLocaleString()}
                      </span>
                      {product.discountPercentage && product.discountPercentage > 0 && (
                        <span className="text-xs text-stone-400 line-through">
                          ${unitOriginalPrice.toLocaleString()}
                        </span>
                      )}
                      <span className="text-xs text-stone-400">each</span>
                    </div>
                  </div>

                  {/* Quantity Controls & Line Total */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                    {/* Stepper */}
                    <div className="flex items-center border border-stone-200 rounded-xl bg-stone-50 p-1">
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="size-7 rounded-lg flex items-center justify-center text-stone-600 hover:bg-white hover:text-stone-900 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-stone-900">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="size-7 rounded-lg flex items-center justify-center text-stone-600 hover:bg-white hover:text-stone-900 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>

                    {/* Total Price for this item */}
                    <div className="text-right min-w-20">
                      <p className="text-base font-black text-stone-900">
                        ${lineTotal.toLocaleString()}
                      </p>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCart(product.id)}
                      className="p-2 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Remove from cart"
                      aria-label="Remove item"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              );
            })}

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:text-amber-800 transition-colors"
              >
                ← Continue Browsing Products
              </Link>
            </div>
          </div>

          {/* Right Column: Order Summary Card */}
          <div className="lg:col-span-4 sticky top-24 space-y-4">
            <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-xs space-y-5">
              <h2 className="text-lg font-black text-stone-900 tracking-tight pb-3 border-b border-stone-100">
                Order Summary
              </h2>

              {/* Cost Breakdown */}
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal ({totalItems} items)</span>
                  <span className="font-semibold text-stone-900">${subtotal.toLocaleString()}</span>
                </div>

                {discountSavings > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span className="flex items-center gap-1">
                      <Sparkles className="size-3.5" /> Product Savings
                    </span>
                    <span className="font-semibold">-${discountSavings.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between text-stone-600">
                  <span className="flex items-center gap-1">
                    <Truck className="size-3.5 text-stone-400" /> Delivery
                  </span>
                  {shippingFee === 0 ? (
                    <span className="font-bold text-emerald-600 uppercase text-xs">FREE</span>
                  ) : (
                    <span className="font-semibold text-stone-900">${shippingFee}</span>
                  )}
                </div>

                {appliedPromo && (
                  <div className="flex justify-between text-amber-700 font-semibold text-xs pt-1">
                    <span>Promo Code ({appliedPromo})</span>
                    <span>-${promoDiscount.toFixed(2)}</span>
                  </div>
                )}
              </div>

              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="pt-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-stone-400" />
                    <input
                      type="text"
                      placeholder="Promo code (e.g. FURN20)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40 uppercase"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-semibold transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="text-[11px] text-rose-500 mt-1 font-medium">{promoError}</p>
                )}
                {appliedPromo && (
                  <p className="text-[11px] text-emerald-600 mt-1 font-medium">✓ 20% discount applied!</p>
                )}
              </form>

              {/* Grand Total */}
              <div className="pt-3 border-t border-stone-100 flex items-baseline justify-between">
                <div>
                  <p className="text-base font-black text-stone-900">Estimated Total</p>
                  <p className="text-[11px] text-stone-400">Includes all taxes and white-glove setup</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-stone-900">
                    ${finalTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                className="w-full py-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm transition-all shadow-lg shadow-amber-950/20 hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
              >
                Proceed to Checkout <ArrowRight className="size-4" />
              </button>

              {/* Trust Features */}
              <div className="pt-4 border-t border-stone-100 space-y-2 text-xs text-stone-500">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-emerald-600 shrink-0" />
                  <span>Secure 256-bit encrypted checkout</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="size-4 text-amber-600 shrink-0" />
                  <span>60-day in-home risk-free trial</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="size-4 text-stone-600 shrink-0" />
                  <span>Scheduled delivery appointment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
