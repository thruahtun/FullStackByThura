import { X, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Category, Type, ProductFilters } from "@/api/products";

interface FilterSidebarProps {
  categories: Category[];
  types: Type[];
  filters: ProductFilters;
  onFilterChange: (filters: ProductFilters) => void;
  productCount: number;
}

const PRICE_RANGES = [
  { label: "All Prices", min: undefined, max: undefined },
  { label: "Under $50", min: undefined, max: 50 },
  { label: "$50 – $200", min: 50, max: 200 },
  { label: "$200 – $500", min: 200, max: 500 },
  { label: "$500 – $1000", min: 500, max: 1000 },
  { label: "Over $1000", min: 1000, max: undefined },
];

export function FilterSidebar({
  categories,
  types,
  filters,
  onFilterChange,
  productCount,
}: FilterSidebarProps) {
  const hasActiveFilters =
    filters.categoryId || filters.typeId || filters.minPrice !== undefined || filters.maxPrice !== undefined;

  const activePriceRange = PRICE_RANGES.find(
    (r) => r.min === filters.minPrice && r.max === filters.maxPrice
  );

  const clearAll = () =>
    onFilterChange({ search: filters.search });

  return (
    <aside className="w-64 shrink-0">
      <div className="sticky top-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-900 font-semibold">
            <SlidersHorizontal className="size-4 text-amber-600" />
            Filters
          </div>
          {hasActiveFilters && (
            <button
              onClick={clearAll}
              className="text-xs text-amber-600 hover:text-amber-800 font-medium flex items-center gap-1 transition-colors"
            >
              <X className="size-3" />
              Clear all
            </button>
          )}
        </div>

        {/* Result count */}
        <p className="text-sm text-gray-500">
          <span className="font-semibold text-gray-900">{productCount}</span> products found
        </p>

        {/* Category filter */}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">
            Category
          </h3>
          <ul className="space-y-1">
            <li>
              <button
                onClick={() => onFilterChange({ ...filters, categoryId: undefined })}
                className={cn(
                  "w-full text-left text-sm px-3 py-2 rounded-lg transition-colors",
                  !filters.categoryId
                    ? "bg-amber-50 text-amber-700 font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                )}
              >
                All Categories
              </button>
            </li>
            {categories.map((cat) => (
              <li key={cat.id}>
                <button
                  onClick={() =>
                    onFilterChange({
                      ...filters,
                      categoryId: filters.categoryId === cat.id ? undefined : cat.id,
                    })
                  }
                  className={cn(
                    "w-full text-left text-sm px-3 py-2 rounded-lg transition-colors",
                    filters.categoryId === cat.id
                      ? "bg-amber-50 text-amber-700 font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  )}
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-gray-100" />

        {/* Type filter */}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">
            Type
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onFilterChange({ ...filters, typeId: undefined })}
              className={cn(
                "text-xs px-3 py-1.5 rounded-full border transition-colors font-medium",
                !filters.typeId
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
              )}
            >
              All
            </button>
            {types.map((t) => (
              <button
                key={t.id}
                onClick={() =>
                  onFilterChange({
                    ...filters,
                    typeId: filters.typeId === t.id ? undefined : t.id,
                  })
                }
                className={cn(
                  "text-xs px-3 py-1.5 rounded-full border transition-colors font-medium",
                  filters.typeId === t.id
                    ? "bg-gray-900 text-white border-gray-900"
                    : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                )}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-100" />

        {/* Price range */}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">
            Price Range
          </h3>
          <ul className="space-y-1">
            {PRICE_RANGES.map((range) => {
              const isActive =
                activePriceRange?.label === range.label ||
                (range.min === undefined && range.max === undefined && !filters.minPrice && !filters.maxPrice);

              return (
                <li key={range.label}>
                  <button
                    onClick={() =>
                      onFilterChange({
                        ...filters,
                        minPrice: range.min,
                        maxPrice: range.max,
                      })
                    }
                    className={cn(
                      "w-full text-left text-sm px-3 py-2 rounded-lg transition-colors",
                      isActive
                        ? "bg-amber-50 text-amber-700 font-medium"
                        : "text-gray-600 hover:bg-gray-50"
                    )}
                  >
                    {range.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </aside>
  );
}
