import express from "express";
import { addToCart, getCart, removeFromCart } from "../controller/cart.controller.js";
import { verifyToken } from "../middlewares/verifyToken.js";

const router= express.Router();
router.post('/cart/',verifyToken, addToCart);
router.get('/cart',verifyToken, getCart);
router.delete('/cart/:productId',verifyToken, removeFromCart);

export default router;
