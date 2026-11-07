import express from "express"
import { createProduct } from "../controller/admin/productController";

const router = express.Router();

router.get("/products/create" , createProduct )


export default router;