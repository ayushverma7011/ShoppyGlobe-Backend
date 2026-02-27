import express from "express";

import { createProduct, deleteProduct, getProductById, getProducts, updateProduct } from "../controller/product.controller.js";

const router= express.Router();
    router.get('/products', getProducts);
    router.get('/product/:id', getProductById);
    router.post('/product', createProduct);
    router.patch('/product/:id', updateProduct);
    router.delete('/product/:id', deleteProduct);
export default router;