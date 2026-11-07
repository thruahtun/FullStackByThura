import { Request, Response, NextFunction } from "express";
import { createProductService } from "../../service/admin/productCreateService";
import { body, validationResult } from "express-validator";

export const createProduct = [

    body("name", "Product name is required").trim().notEmpty(),
    body("description", "Product description is required").trim().notEmpty(),
    body("price", "Price must be positive number")
    .isFloat({ gt: 0 })
    .isDecimal({ decimal_digits: "1,2" }),
    body("discount", "Discount must be positive number")
    .isFloat({ gt: 0 })
    .isDecimal({ decimal_digits: "1,2" }),
    body("inventory", "Inventory must be positive number")
    .isInt({ min: 0 }),
    body("category", "Product category is required").trim().notEmpty(),
    body("type", "Prodcut type is required").trim().notEmpty(),


    ( req: Request, res: Response ) => {

        const errors = validationResult(req);
        if(!errors.isEmpty){
            return res.status(400).json({ errors: errors.array() })
        }


    const { name, description, price, discount, inventory, category, type } = req.body;

    const createProductId = createProductService({
        name,
        description,
        price,
        discount,
        inventory,
        category,
        type
    })

    res.status(201).json({
        message: "Product create successfully",
        productId: createProductId
    })


}]