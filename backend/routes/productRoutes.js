const express = require("express");

const {
    createItem,
    getAllItems,
    getSingleItem,
    updateItem,
    removeItem
} = require("../controllers/productController");

const gateKeeper = require("../middleware/authMiddleware");

const productRouter = express.Router();

productRouter.post("/",gateKeeper,createItem);

productRouter.get("/",getAllItems);

productRouter.get("/:id",getSingleItem);

productRouter.put("/:id",gateKeeper,updateItem);

productRouter.delete("/:id",gateKeeper,removeItem);

module.exports = productRouter;