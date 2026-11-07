import { ShoppingCart, Star, Check, Sparkles } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { ProductItem } from "@/api/furnitureApi";
import { useCartStore } from "@/store/useCartStore";

interface ProductCardProps {
  product: ProductItem;
  layout?: "grid" | "list";
}

export function ProductCard({ product, layout = "grid" }: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const hasDiscount = Boolean(product.discountPercentage && product.discountPercentage > 0);
  const displayOriginalPrice = product.originalPrice || (hasDiscount ? Math.round(product.price * 1.25) : null);

  // List Layout
  if (layout === "list") {
    return (
      <div className="group flex flex-col sm:flex-row gap-5 p-4 rounded-2xl bg-white border border-stone-200/80 shadow-xs hover:shadow-lg transition-all duration-300">
        {/* Image */}
        <div className="relative w-full sm:w-56 h-48 sm:h-auto rounded-xl overflow-hidden bg-stone-100 shrink-0">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {hasDiscount && (
            <span className="absolute top-3 left-3 bg-rose-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
              -{product.discountPercentage}%
            </span>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col flex-1 justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/60">
                {product.category}
              </span>
              {product.badge && (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 bg-amber-100/60 px-2 py-0.5 rounded-full">
                  <Sparkles className="size-3" /> {product.badge}
                </span>
              )}
            </div>

            <h3 className="text-lg font-bold text-stone-900 group-hover:text-amber-700 transition-colors">
              {product.name}
            </h3>

            <p className="text-sm text-stone-500 line-clamp-2 mt-1">
              {product.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-stone-100">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "size-3.5",
                      i < Math.floor(product.rating)
                        ? "fill-amber-400 text-amber-400"
                        : "fill-stone-200 text-stone-200"
                    )}
                  />
                ))}
                <span className="text-xs font-semibold text-stone-700 ml-1">{product.rating}</span>
                <span className="text-xs text-stone-400">({product.reviewCount})</span>
              </div>

              {product.material && (
                <span className="hidden md:inline-block text-xs text-stone-400 border-l border-stone-200 pl-3">
                  {product.material}
                </span>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black text-stone-900">
                  ${product.price.toLocaleString()}
                </span>
                {displayOriginalPrice && (
                  <span className="text-sm text-stone-400 line-through">
                    ${displayOriginalPrice.toLocaleString()}
                  </span>
                )}
              </div>

              <button
                onClick={handleAddToCart}
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-xs",
                  added
                    ? "bg-emerald-600 text-white"
                    : "bg-stone-900 hover:bg-amber-700 text-white"
                )}
              >
                {added ? (
                  <>
                    <Check className="size-4" /> Added
                  </>
                ) : (
                  <>
                    <ShoppingCart className="size-4" /> Add to Cart
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid Layout
  return (
    <div className="group relative flex flex-col bg-white rounded-2xl shadow-xs border border-stone-200/80 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      {/* Product Image Container */}
      <div className="relative bg-stone-100 aspect-4/3 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
          {hasDiscount ? (
            <span className="bg-rose-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
              -{product.discountPercentage}%
            </span>
          ) : product.badge ? (
            <span className="bg-stone-900/85 backdrop-blur-xs text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
              {product.badge}
            </span>
          ) : <span />}

          <span className="bg-white/90 backdrop-blur-xs text-stone-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-stone-200/80 shadow-xs">
            {product.category}
          </span>
        </div>

        {/* Add to Cart Overlay on Desktop */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-stone-950/80 via-stone-950/40 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center">
          <button
            onClick={handleAddToCart}
            className={cn(
              "w-full py-2.5 px-4 rounded-xl font-semibold text-xs transition-all shadow-md flex items-center justify-center gap-2",
              added
                ? "bg-emerald-600 text-white"
                : "bg-white text-stone-900 hover:bg-amber-600 hover:text-white"
            )}
          >
            {added ? (
              <>
                <Check className="size-4 text-white" /> Added to Cart
              </>
            ) : (
              <>
                <ShoppingCart className="size-4" /> Quick Add
              </>
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider">
            {product.category}
          </span>
          {product.stockCount <= 5 ? (
            <span className="text-[11px] font-semibold text-rose-500">
              Only {product.stockCount} left
            </span>
          ) : (
            <span className="text-[11px] text-emerald-600 font-medium">In Stock</span>
          )}
        </div>

        <h3 className="font-bold text-stone-900 text-sm leading-snug line-clamp-1 group-hover:text-amber-700 transition-colors">
          {product.name}
        </h3>

        <p className="text-stone-500 text-xs line-clamp-2 leading-relaxed flex-1">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 pt-1">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "size-3.5",
                  i < Math.floor(product.rating)
                    ? "fill-amber-400 text-amber-400"
                    : "fill-stone-200 text-stone-200"
                )}
              />
            ))}
          </div>
          <span className="text-xs font-semibold text-stone-700">{product.rating}</span>
          <span className="text-xs text-stone-400">({product.reviewCount})</span>
        </div>

        {/* Price Row */}
        <div className="flex items-center justify-between pt-2 border-t border-stone-100 mt-1">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-stone-900">
              ${product.price.toLocaleString()}
            </span>
            {displayOriginalPrice && (
              <span className="text-xs text-stone-400 line-through">
                ${displayOriginalPrice.toLocaleString()}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className={cn(
              "sm:hidden size-8 rounded-lg flex items-center justify-center transition-colors",
              added ? "bg-emerald-600 text-white" : "bg-stone-900 text-white hover:bg-amber-700"
            )}
            aria-label="Add to cart"
          >
            {added ? <Check className="size-4" /> : <ShoppingCart className="size-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
