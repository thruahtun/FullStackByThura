// DummyJSON public sample API powered by Axios
import { axiosClient } from "./axiosClient";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface DummyProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  category: string;
  thumbnail: string;
  images: string[];
  tags: string[];
}

interface DummyProductsResponse {
  products: DummyProduct[];
  total: number;
  skip: number;
  limit: number;
}

// ─── Axios Request helpers ────────────────────────────────────────────────────

export async function fetchFeaturedProducts(limit = 8): Promise<DummyProduct[]> {
  const response = await axiosClient.get<DummyProductsResponse>(
    `/products?limit=${limit}&select=id,title,description,price,discountPercentage,rating,stock,category,thumbnail,images,tags`
  );
  return response.data.products;
}

export async function fetchProductsByCategory(category: string, limit = 8): Promise<DummyProduct[]> {
  const response = await axiosClient.get<DummyProductsResponse>(
    `/products/category/${encodeURIComponent(category)}?limit=${limit}`
  );
  return response.data.products;
}

export async function fetchCategories(): Promise<string[]> {
  const response = await axiosClient.get<string[]>(`/products/category-list`);
  return response.data;
}
