const mongoose = require("mongoose");
const productSchema = new mongoose.Schema({
    product:{
        Id:{
            description:"ID of the product",
            type:String,
            required:true,
            unique:true
        },
        Name:{
            description:"Name of the product",
            type:String,
            required:true
        },
        Price:{
            description:"Price of the product",
            type:Number,
            required:true
        },
        Category:{
            description:"Category of the product",
            type:String,
            required:true
        },
        Quantity:{
            description:"Available quantity of the product",
            type:Number,
            required:true
        }
    }
});

module.exports = mongoose.model("Product",productSchema);