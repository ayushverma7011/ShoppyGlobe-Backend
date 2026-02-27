import ProductModel from "../model/Product.model.js";

export async function getProducts(req, res){
    try{
        const product= await ProductModel.find();
        if(!product){
            res.status(404).json({"message": "No Products Found"});
        }
        res.status(200).json(product);
    }
    catch(error){
        res.status(500).json({"errorMessage": error.message});
    }
}

export async function getProductById(req, res){
    try{
        const product= await ProductModel.findById(req.params.id);
        if(!product){
           return res.status(404).json({"message": "No Products Found"});
        }
        res.status(200).json(product);
    }
    catch(error){
        res.status(500).json({"errorMessage": error.message});
    }
}

export async function createProduct(req, res){
    try{
        const {name, price, description, stockQuantity}= req.body;
        const newProduct= await ProductModel.create({name, price, description, stockQuantity});
        res.status(201).json({"newProduct": newProduct});
    }
    catch(error){
        res.status(500).json({"errorMessage": error.message});
    }
}

export async function updateProduct(req, res){
    try{
        const {name, price, description, stockQuantity}= req.body;
        const updatedProduct= await ProductModel.findByIdAndUpdate(
            req.params.id,
            {name, price, description, stockQuantity},
            {new: true}
        );
        return res.status(200).json(updatedProduct);
    }
    catch(error){
        res.status(500).json({"errorMessage": error.message});
    }
}
export async function deleteProduct(req, res){
    try{
        const deletedProduct= await ProductModel.findByIdAndDelete(req.params.id);
        if(!deletedProduct){
            return res.status(404).json({"message": "No Product Found!"});
        }
        return res.status(200).json({"deletedProduct": deletedProduct});
    }
    catch(error){
        res.status(500).json({"errorMessage": error.message});
    }
}