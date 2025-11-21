import mongoose from "mongoose";
// product schema
//using schema with validations
const productSchema = mongoose.Schema({
       title :{
        type: String,
        required : true
       },
       price : {
           type : Number,
           required : true
        }, 
        description :{
         type : String,
        },
       inStock :{
        type : Number,
       },
        imagePublicId: {
        type: String,
         
    }
},{timestamps : true})

// exporting product Schema
const Product = mongoose.model('ProductModel', productSchema)
export default Product;