import { Request, Response } from "express";
import { getProducts, getCategories, getTypes } from "../../repository/productRepository";

export const getProduct = async (req: Request, res: Response) => {
  try {
    const { categoryId, typeId, search, minPrice, maxPrice } = req.query;

    const filters: Record<string, any> = {};
    if (categoryId) filters.categoryId = categoryId as string;
    if (typeId) filters.typeId = typeId as string;
    if (search) filters.search = search as string;
    if (minPrice) filters.minPrice = Number(minPrice);
    if (maxPrice) filters.maxPrice = Number(maxPrice);

    const products = await getProducts(filters);
    res.json({ success: true, data: products });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ success: false, message: "Failed to fetch products" });
  }
};

export const getCategoriesHandler = async (_req: Request, res: Response) => {
  try {
    const categories = await getCategories();
    res.json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch categories" });
  }
};

export const getTypesHandler = async (_req: Request, res: Response) => {
  try {
    const types = await getTypes();
    res.json({ success: true, data: types });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch types" });
  }
};
