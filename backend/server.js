require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectStore = require("./config/db");

const authRouter = require("./routes/authRoutes");
const productRouter = require("./routes/productRoutes");
const profileRouter = require("./routes/profileRoutes");

const marketHub = express();

marketHub.use(cors());

marketHub.use(express.json());

connectStore();

marketHub.use("/api/auth",authRouter);

marketHub.use("/api/products",productRouter);

marketHub.use("/api/profile",profileRouter);

marketHub.listen(
    process.env.PORT || 5000,
    ()=>{
        console.log("Server Started");
    }
);