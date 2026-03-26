import { Router } from "express";
import { categoryRouter } from "./category.router.js";
import { productRouter } from "./product.router.js";

export const apiRouter = Router();

apiRouter.use(categoryRouter, productRouter);
