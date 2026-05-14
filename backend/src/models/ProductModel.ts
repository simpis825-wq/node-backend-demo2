import { ProductI } from "../types/ProductI";
import { Schema, model } from "mongoose";

const productSchema = new Schema<ProductI>({
    name:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    brand:{
        type:String
    },
    description:{
     type:String
    }
})

export const productModel = model("product", productSchema)