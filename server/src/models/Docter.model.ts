import mongoose, { Schema } from "mongoose"; 


const docterSchema = new Schema({
    name:{
        type:String,
        required:true,
        minLength:2,
        maxLength:20
    }
})