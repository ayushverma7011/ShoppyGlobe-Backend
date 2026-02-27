import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", // Links the cart to a specific user
        required: true
    },
    items: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: true
            },
            quantity: { 
                type: Number, 
                required: true, 
                min: [1, "Quantity cannot be less than 1"],
                default: 1 
            }
        }
    ]
}, { timestamps: true });

const CartModel= mongoose.model("Cart", cartSchema);

export default CartModel;