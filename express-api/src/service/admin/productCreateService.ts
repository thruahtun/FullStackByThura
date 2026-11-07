
import { createProduct } from "../../repository/productRepository";

interface Product {
    name: string;
    description: string;
    price: number;
    discount: number;
    inventory: number;
    category: string;
    type: string

}

export const createProductService = async (product: Product) => {

    let productCreate;

    try{
        productCreate = await createProduct(product);
    } catch(error) {
        throw new Error("Fail to create product" + (error as Error).message )
    }

    return productCreate.id;
}