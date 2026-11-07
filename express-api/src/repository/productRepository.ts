import prisma from "../lib/prisma";

export interface ProductFilters {
  categoryId?: string;
  typeId?: string;
  search?: string;
  status?: string;
  minPrice?: number;
  maxPrice?: number;
}

export const getProducts = async (filters: ProductFilters = {}) => {
  const where: any = {
    status: "PUBLISHED",
  };

  if (filters.categoryId) {
    where.categoryId = filters.categoryId;
  }

  if (filters.typeId) {
    where.typeId = filters.typeId;
  }

  if (filters.search) {
    where.name = {
      contains: filters.search,
      mode: "insensitive",
    };
  }

  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    where.price = {};
    if (filters.minPrice !== undefined) where.price.gte = filters.minPrice;
    if (filters.maxPrice !== undefined) where.price.lte = filters.maxPrice;
  }

  return await prisma.product.findMany({
    where,
    include: {
      category: true,
      type: true,
    },
    orderBy: { name: "asc" },
  });
};

export const getCategories = async () => {
  return await prisma.category.findMany({ orderBy: { name: "asc" } });
};

export const getTypes = async () => {
  return await prisma.type.findMany({ orderBy: { name: "asc" } });
};

export const createProduct = async (data: any) => {
  const productData: any = {
    name: data.name,
    description: data.description,
    price: data.price,
    discount: data.discount,
    inventory: data.inventory,
    category: {
      connectOrCreate: {
        where: { name: data.category },
        create: { name: data.category },
      },
    },
    type: {
      connectOrCreate: {
        where: { name: data.type },
        create: { name: data.type },
      },
    },
  };

  return await prisma.product.create({
    data: productData,
    include: {
      category: true,
      type: true,
    },
  });
};
