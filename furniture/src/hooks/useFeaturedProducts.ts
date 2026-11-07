import { useQuery } from "@tanstack/react-query";
import { fetchFeaturedProducts, type DummyProduct } from "@/api/dummyProducts";

export function useFeaturedProducts(limit = 8) {
  return useQuery<DummyProduct[], Error>({
    queryKey: ["featured-products", limit],
    queryFn: () => fetchFeaturedProducts(limit),
  });
}
