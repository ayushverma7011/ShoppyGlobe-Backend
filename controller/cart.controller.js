import CartModel from "../model/Cart.model.js";
import ProductModel from "../model/Product.model.js";

export const addToCart = async (req, res, next) => {
    try{
        const { productId, quantity } = req.body;
        const userId = req.user.id; // From verifyToken middleware
        const product= await ProductModel.findById(productId);
        if(!product){
            return res.status(404).json({"message": "Product Not Found!"});
        }
        let cart= await CartModel.findOne({userId});
        if(cart){
            const itemIndex= cart.items.findIndex((item)=>item.productId.toString()=== productId); 
            if(itemIndex> -1){
                cart.items[itemIndex].quantity += (quantity || 1);
            }
            else{
              cart.items.push({productId, quantity: quantity || 1});  
            }
            await cart.save();
        }
        else{
            cart= new CartModel({
                userId,
                items: [{productId, quantity: quantity || 1}]
            });
        }
        res.status(200).json({"message": "Product Added to Cart!", "cart": cart});
    }catch(error){
        next(error); // Pass to Global Error Handler
    }
}

export const getCart = async (req, res, next) => {
    try {
        const userId = req.user.id;
        
        // Use .populate() to get full product details (name, price) in the response
        const cart = await CartModel.findOne({ userId }).populate("items.productId");
        
        if (!cart) {
            return res.status(200).json({ items: [] });
        }

        res.status(200).json(cart);
    } catch (error) {
        next(error);
    }
};

// DELETE /cart/:productId - Remove a specific item from the cart
export const removeFromCart = async (req, res, next) => {
    try {
        const { productId } = req.params;
        const userId = req.user.id; // From verifyToken middleware

        // Use $pull to remove the item with the matching productId from the items array
        const updatedCart = await CartModel.findOneAndUpdate(
            { userId },
            { $pull: { items: { productId: productId } } },
            { new: true } // Return the updated document
        );

        if (!updatedCart) {
            return res.status(404).json({ message: "Cart not found" });
        }

        res.status(200).json({
            success: true,
            message: "Item removed from cart",
            cart: updatedCart
        });
    } catch (error) {
        next(error); // Pass to Global Error Handler
    }
};