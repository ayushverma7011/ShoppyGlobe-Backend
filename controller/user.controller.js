import UserModel from "../model/User.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register= async(req, res)=>{
    try{
        const {name, email, password}= req.body;
        const hashedPassword= await bcrypt.hash(password, 10);
        const newUser= new UserModel({name, email, password: hashedPassword});
        await newUser.save();
        res.status(201).json({message: "User Registered Successfully"});
    }
    catch(error){
        res.status(500).json({error: error.message});
    }
}

export const login= async(req, res)=>{
    try{
        const {email, password}= req.body;
        const user= await UserModel.findOne({email});
        if(!user){
            return res.status(404).json({message: "User Not Found!"});
        }
        let validPassword= await bcrypt.compare(password, user.password);
        if(!validPassword){
            return res.status(401).json({"message": "Invalid Login Credentials!"});
        }
        const token= jwt.sign({id: user._id}, 'SECRET_KEY');
        return res.status(200).json({
            user: {
                email: user.email,
                fullName: user.fullName
            }, 
            accessToken: token
        })
    }catch(error){
        return res.status(500).json({"errorMessage": error.message});
    }
}