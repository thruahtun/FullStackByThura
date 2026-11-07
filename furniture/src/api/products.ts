const API_BASE = "http://localhost:8080/api";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  discount: string;
  rating: number;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  inventory: number;
  categoryId: string;
  typeId: string;
  category: { id: string; name: string };
  type: { id: string; name: string };
}

export interface Category {
  id: string;
  name: string;
}

export interface Type {
  id: string;
  name: string;
}

export interface ProductFilters {
  categoryId?: string;
  typeId?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
}

export async function fetchProducts(filters: ProductFilters = {}): Promise<Product[]> {
  const params = new URLSearchParams();
  if (filters.categoryId) params.set("categoryId", filters.categoryId);
  if (filters.typeId) params.set("typeId", filters.typeId);
  if (filters.search) params.set("search", filters.search);
  if (filters.minPrice !== undefined) params.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice !== undefined) params.set("maxPrice", String(filters.maxPrice));

  const url = `${API_BASE}/products${params.toString() ? "?" + params.toString() : ""}`;
  const res = await fetch(url, { credentials: "include" });
  if (!res.ok) throw new Error("Failed to fetch products");
  const json = await res.json();
  return json.data;
}

export async function fetchCategories(): Promise<Category[]> {
  const res = await fetch(`${API_BASE}/categories`, { credentials: "include" });
  if (!res.ok) throw new Error("Failed to fetch categories");
  const json = await res.json();
  return json.data;
}

export async function fetchTypes(): Promise<Type[]> {
  const res = await fetch(`${API_BASE}/types`, { credentials: "include" });
  if (!res.ok) throw new Error("Failed to fetch types");
  const json = await res.json();
  return json.data;
}
