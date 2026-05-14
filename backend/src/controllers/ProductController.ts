import { productModel } from "../models/ProductModel"
import { Request, Response } from "express";
import { ProductI } from "../types/ProductI";

export const getProduct = async(req:Request, res:Response)=>{
    let product = await productModel.findOne();
    res.status(200).json({message:"All Products" , payload:product})
}

export const postProduct = async(req:Request, res:Response)=>{
    const product:ProductI = req.body;
    const productExists = await productModel.findOne({name:product.name})
    if(productExists){
        res.status(400).json({message:"Product already exists"})
    }

    const newProduct = new productModel(product);
    const result = await newProduct.save();
    res.status(200).json({message:"Post All Products", payload:result})
}