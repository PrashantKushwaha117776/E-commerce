const Product = require("../models/Product");

const createItem = async(req,res)=>{
    try{

        const itemData = new Product(req.body);

        await itemData.save();

        res.status(201).json(itemData);

    }
    catch(err){
        res.status(500).json({
            message:err.message
        });
    }
};

const getAllItems = async(req,res)=>{
    try{

        const itemList = await Product.find();

        res.json(itemList);

    }
    catch(err){
        res.status(500).json({
            message:err.message
        });
    }
};

const getSingleItem = async(req,res)=>{
    try{

        const itemFound = await Product.findById(
            req.params.id
        );

        res.json(itemFound);

    }
    catch(err){
        res.status(500).json({
            message:err.message
        });
    }
};

const updateItem = async(req,res)=>{
    try{

        const updatedItem = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );

        res.json(updatedItem);

    }
    catch(err){
        res.status(500).json({
            message:err.message
        });
    }
};

const removeItem = async(req,res)=>{
    try{

        await Product.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message:"Product Deleted"
        });

    }
    catch(err){
        res.status(500).json({
            message:err.message
        });
    }
};

module.exports = {
    createItem,
    getAllItems,
    getSingleItem,
    updateItem,
    removeItem
};