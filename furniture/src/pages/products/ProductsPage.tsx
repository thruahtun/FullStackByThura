import { useState, useMemo, useDeferredValue } from "react";
import { useSearchParams, Link } from "react-router";
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  X,
  PackageSearch,
  Sparkles,
  ArrowUpDown,
  RefreshCcw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useFurnitureProducts } from "@/hooks/useFurnitureProducts";
import { CATEGORIES_DATA, type FurnitureCategory } from "@/api/furnitureApi";
import { ProductCard } from "@/components/products/ProductCard";

type SortOption = "featured" | "price-asc" | "price-desc" | "rating-desc" | "name-asc";

const CATEGORY_TABS: ("All" | FurnitureCategory)[] = [
  "All",
  "Living Room",
  "Bedroom",
  "Dining",
  "Office",
];

const PRICE_TIERS = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under $300", min: 0, max: 300 },
  { label: "$300 to $700", min: 300, max: 700 },
  { label: "$700 to $1,200", min: 700, max: 1200 },
  { label: "$1,200 & Above", min: 1200, max: Infinity },
];

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentCategory = (searchParams.get("category") || "All") as "All" | FurnitureCategory;

  const [searchInput, setSearchInput] = useState("");
  const deferredSearch = useDeferredValue(searchInput);

  const [sortOption, setSortOption] = useState<SortOption>("featured");
  const [selectedPriceTier, setSelectedPriceTier] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [inStockOnly, setInStockOnly] = useState(false);

  // Fetch products from sample API
  const {
    data: products = [],
    isLoading,
    isError,
    refetch,
  } = useFurnitureProducts({
    category: currentCategory === "All" ? undefined : currentCategory,
    search: deferredSearch || undefined,
  });

  // Category switch helper
  const handleSelectCategory = (cat: "All" | FurnitureCategory) => {
    const params = new URLSearchParams(searchParams);
    if (cat === "All") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    setSearchParams(params);
  };

  // Filter & sort in memory
  const processedProducts = useMemo(() => {
    let result = [...products];

    // Price tier filter
    const tier = PRICE_TIERS[selectedPriceTier];
    if (tier && (tier.min > 0 || tier.max < Infinity)) {
      result = result.filter((p) => p.price >= tier.min && p.price < tier.max);
    }

    // In stock filter
    if (inStockOnly) {
      result = result.filter((p) => p.inStock);
    }

    // Sorting
    switch (sortOption) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating-desc":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // featured / default
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [products, selectedPriceTier, inStockOnly, sortOption]);

  const hasActiveFilters =
    currentCategory !== "All" ||
    selectedPriceTier !== 0 ||
    inStockOnly ||
    Boolean(searchInput.trim());

  const handleResetFilters = () => {
    setSearchParams({});
    setSearchInput("");
    setSelectedPriceTier(0);
    setInStockOnly(false);
    setSortOption("featured");
  };

  return (
    <div className="min-h-screen bg-stone-50 pb-24">
      {/* ─── Hero Header ─── */}
      <div className="bg-gradient-to-r from-stone-950 via-stone-900 to-amber-950 text-white py-14 px-6 border-b border-stone-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-widest mb-2">
              <Sparkles className="size-3.5" />
              Curated Furniture Catalog
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              {currentCategory === "All" ? "All Furniture Collections" : `${currentCategory} Collection`}
            </h1>
            <p className="text-stone-300 text-sm sm:text-base mt-2 leading-relaxed">
              Explore sustainably handcrafted designs engineered for enduring comfort and contemporary living.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/15 text-xs text-stone-200">
            <span className="font-bold text-white text-sm">{processedProducts.length}</span>
            <span>available designs shown</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8">
        {/* ─── Category Quick Navigation Pills ─── */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
          {CATEGORY_TABS.map((cat) => {
            const isActive = currentCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => handleSelectCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shadow-2xs cursor-pointer",
                  isActive
                    ? "bg-amber-600 text-white shadow-amber-900/20"
                    : "bg-white text-stone-700 hover:bg-stone-100 hover:text-stone-900 border border-stone-200/80"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* ─── Search & Controls Toolbar ─── */}
        <div className="bg-white rounded-2xl border border-stone-200/80 p-4 mb-8 shadow-xs flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search by title, material, or category…"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-stone-200 bg-stone-50/60 text-sm text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-all"
            />
            {searchInput && (
              <button
                onClick={() => setSearchInput("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          {/* Filter Options Right */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Price Filter Dropdown */}
            <select
              value={selectedPriceTier}
              onChange={(e) => setSelectedPriceTier(Number(e.target.value))}
              className="px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-xs font-semibold text-stone-700 focus:outline-none focus:ring-2 focus:ring-amber-500/40 cursor-pointer"
            >
              {PRICE_TIERS.map((tier, idx) => (
                <option key={tier.label} value={idx}>
                  {tier.label}
                </option>
              ))}
            </select>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-1.5 border border-stone-200 rounded-xl px-3 py-2 bg-white">
              <ArrowUpDown className="size-3.5 text-stone-400" />
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
                className="text-xs font-semibold text-stone-700 bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Highest Rated</option>
                <option value="name-asc">Alphabetical</option>
              </select>
            </div>

            {/* In Stock Toggle */}
            <label className="flex items-center gap-2 px-3 py-2 rounded-xl border border-stone-200 bg-white text-xs font-semibold text-stone-700 cursor-pointer select-none hover:bg-stone-50">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded text-amber-600 focus:ring-amber-500"
              />
              In Stock Only
            </label>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-stone-100 p-1 rounded-xl border border-stone-200/80">
              <button
                onClick={() => setViewMode("grid")}
                aria-label="Grid View"
                className={cn(
                  "p-1.5 rounded-lg transition-colors cursor-pointer",
                  viewMode === "grid" ? "bg-white text-stone-900 shadow-xs" : "text-stone-400 hover:text-stone-700"
                )}
              >
                <LayoutGrid className="size-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                aria-label="List View"
                className={cn(
                  "p-1.5 rounded-lg transition-colors cursor-pointer",
                  viewMode === "list" ? "bg-white text-stone-900 shadow-xs" : "text-stone-400 hover:text-stone-700"
                )}
              >
                <List className="size-4" />
              </button>
            </div>

            {/* Reset Filters */}
            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:text-amber-800 px-2 py-1 rounded-lg transition-colors cursor-pointer"
              >
                <X className="size-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* ─── Active Filter Pills Bar ─── */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-6 text-xs">
            <span className="text-stone-400 font-medium">Active filters:</span>
            {currentCategory !== "All" && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-semibold">
                Category: {currentCategory}
                <button onClick={() => handleSelectCategory("All")} className="hover:opacity-75">
                  <X className="size-3" />
                </button>
              </span>
            )}
            {selectedPriceTier !== 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-semibold">
                Price: {PRICE_TIERS[selectedPriceTier].label}
                <button onClick={() => setSelectedPriceTier(0)} className="hover:opacity-75">
                  <X className="size-3" />
                </button>
              </span>
            )}
            {inStockOnly && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-semibold">
                In Stock Only
                <button onClick={() => setInStockOnly(false)} className="hover:opacity-75">
                  <X className="size-3" />
                </button>
              </span>
            )}
            {searchInput && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-semibold">
                Search: "{searchInput}"
                <button onClick={() => setSearchInput("")} className="hover:opacity-75">
                  <X className="size-3" />
                </button>
              </span>
            )}
          </div>
        )}

        {/* ─── Main Content / Product Display ─── */}

        {/* 1. Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl border border-stone-200/80 bg-white p-4 space-y-4 animate-pulse"
              >
                <div className="aspect-4/3 bg-stone-200 rounded-xl" />
                <div className="h-4 bg-stone-200 rounded-md w-1/3" />
                <div className="h-5 bg-stone-200 rounded-md w-3/4" />
                <div className="h-3 bg-stone-200 rounded-md w-full" />
                <div className="h-6 bg-stone-200 rounded-md w-1/2 pt-2" />
              </div>
            ))}
          </div>
        )}

        {/* 2. Error State */}
        {isError && (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-stone-200 p-8 text-center max-w-lg mx-auto shadow-xs">
            <div className="size-14 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500 mb-4">
              <PackageSearch className="size-7" />
            </div>
            <h3 className="text-xl font-bold text-stone-900">Failed to load products</h3>
            <p className="text-stone-500 text-sm mt-1 mb-6">
              An error occurred while connecting to the furniture inventory service.
            </p>
            <button
              onClick={() => refetch()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-stone-900 hover:bg-amber-700 text-white font-semibold text-xs transition-colors"
            >
              <RefreshCcw className="size-3.5" /> Try Again
            </button>
          </div>
        )}

        {/* 3. Empty State */}
        {!isLoading && !isError && processedProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 bg-white rounded-3xl border border-stone-200 p-8 text-center max-w-lg mx-auto shadow-xs">
            <div className="size-16 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-700 mb-4">
              <PackageSearch className="size-8" />
            </div>
            <h3 className="text-xl font-bold text-stone-900">No furniture matched your criteria</h3>
            <p className="text-stone-500 text-sm mt-1.5 mb-6 max-w-sm">
              We couldn't find any items matching your selected category, price, or search keyword.
            </p>
            <button
              onClick={handleResetFilters}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* 4. Products Grid / List */}
        {!isLoading && !isError && processedProducts.length > 0 && (
          <div
            className={cn(
              viewMode === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                : "flex flex-col gap-4"
            )}
          >
            {processedProducts.map((product) => (
              <ProductCard key={product.id} product={product} layout={viewMode} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
