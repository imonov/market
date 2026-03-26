import { Router } from "express";
import {
    createCategory,
    deleteCategory,
    getAllCategories,
    updateCategory,
} from "../controller/category.controller.js";
export const categoryRouter = Router();

categoryRouter
    .get("/category", getAllCategories)
    .post("/category", createCategory)
    .put("/category/:id", updateCategory)
    .delete("/category/:id", deleteCategory);
