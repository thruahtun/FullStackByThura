import express from "express"
import { getProduct, getCategoriesHandler, getTypesHandler } from "../controller/api/productController"

const router = express.Router();

router.get("/products", getProduct)
router.get("/categories", getCategoriesHandler)
router.get("/types", getTypesHandler)

export default router;
