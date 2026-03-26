import { Router } from "express";
import {
    createProduct,
    deleteProduct,
    getAllProducts,
    updateProduct,
} from "../controller/product.controller.js";

export const productRouter = Router();
productRouter
    .get("/products", getAllProducts)
    .post("/products", createProduct)
    .put("/products/:id", updateProduct)
    .delete("/products/:id", deleteProduct);
