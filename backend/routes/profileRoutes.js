const express = require("express");

const {
    viewProfile,
    editProfile
} = require("../controllers/profileController");

const gateKeeper = require("../middleware/authMiddleware");

const profileRouter = express.Router();

profileRouter.get("/",gateKeeper,viewProfile);

profileRouter.put("/",gateKeeper,editProfile);

module.exports = profileRouter;