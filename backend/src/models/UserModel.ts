import { Schema, model } from "mongoose";
import { UserI } from "../types/UserI";

const userSchema = new Schema<UserI>({
    username:{
        type:String,
        required:true,
        unique:true,
        minLength:[4, "Length must be greater than 4"],
        maxLength:[10, "Length must not be greater than 10"]
    },

    password:{
     type:String,
     required:true,
     minLength:[4, "length must be greater than four"]
    },

    email:{
        type:String,
        required:true
    },
    age:{
        type:Number,
    }


    
},{
    versionKey:false,
    timestamps:true
})

export const userModel = model ("user", userSchema)