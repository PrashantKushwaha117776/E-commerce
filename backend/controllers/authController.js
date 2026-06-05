const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const res = {
    status: "success or error or warning or info", // success // error
    message: "message to be sent to client", // Signup Successful // login successful // Invalid Credentials
    data: "data to be sent to client" // optional  // { token:loginToken } // { userData : foundUser }

}

// Api - signup, login
// Roles - customer, admin
// Model - required fields need to add
// Analize the otp for email verification
// response formatter - to maintain the consistency of response across all controllers
// nodemon - npm package to restart the server automatically after every change in code


// responseFormatter(status,message,data)

const signupMember = async(req,res)=>{
    try{

        console.log("Signup Request Received: ", req.body);

        const securePass = await bcrypt.hash(
            req.body.password,
            10
        );

        const freshMember = new User({
            firstName:req.body.firstName,
            lastName:req.body.lastName,
            email:req.body.email,
            password:securePass
        });

        console.log("Checking...: ",freshMember)

        await freshMember.save();

        res.status(201).json({
            message:"Signup Successful"
        });

    }
    catch(err){
        res.status(500).json({
            message:err.message
        });
    }
};

const loginMember = async(req,res)=>{
    try{

        const foundUser = await User.findOne({
            email:req.body.email
        });

        if(!foundUser){
            return res.status(400).json({
                message:"User Not Found"
            });
        }

        const passMatch = await bcrypt.compare(
            req.body.password,
            foundUser.password
        );

        if(!passMatch){
            return res.status(400).json({
                message:"Wrong Password"
            });
        }

        const loginToken = jwt.sign(
            {
                id:foundUser._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"1d"
            }
        );

        res.json({
            token:loginToken
        });

    }
    catch(err){
        res.status(500).json({
            message:err.message
        });
    }
};

module.exports = {
    signupMember,
    loginMember
};