import { useQuery } from "@tanstack/react-query";
import {
  fetchSampleFurnitureProducts,
  fetchFeaturedFurniture,
  type ProductItem,
} from "@/api/furnitureApi";

export function useFurnitureProducts(options: {
  category?: string;
  search?: string;
  limit?: number;
} = {}) {
  return useQuery<ProductItem[], Error>({
    queryKey: ["furniture-products", options.category || "all", options.search || "", options.limit || "all"],
    queryFn: () => fetchSampleFurnitureProducts(options),
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });
}

export function useFeaturedFurniture() {
  return useQuery<ProductItem[], Error>({
    queryKey: ["featured-furniture"],
    queryFn: fetchFeaturedFurniture,
    staleTime: 1000 * 60 * 5,
  });
}
