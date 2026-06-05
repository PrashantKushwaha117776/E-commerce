const User = require("../models/User");

const viewProfile = async(req,res)=>{
    try{

        const memberData = await User.findById(
            req.member.id
        ).select("-password");

        res.json(memberData);

    }
    catch(err){
        res.status(500).json({
            message:err.message
        });
    }
};

const editProfile = async(req,res)=>{
    try{

        const latestData = await User.findByIdAndUpdate(
            req.member.id,
            req.body,
            {new:true}
        ).select("-password");

        res.json(latestData);

    }
    catch(err){
        res.status(500).json({
            message:err.message
        });
    }
};

module.exports = {
    viewProfile,
    editProfile
};