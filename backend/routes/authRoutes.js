const express = require("express");

const {
    signupMember,
    loginMember
} = require("../controllers/authController");

const authRouter = express.Router();

authRouter.post("/signup",signupMember);

authRouter.post("/login",loginMember);

module.exports = authRouter;