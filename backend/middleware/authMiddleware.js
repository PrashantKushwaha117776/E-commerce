const jwt = require("jsonwebtoken");

const gateKeeper = (req,res,next)=>{
    const bearerToken = req.header("Authorization");

    if(!bearerToken){
        return res.status(401).json({
            message:"Access Denied"
        });
    }

    try{
        const pureToken = bearerToken.replace("Bearer ","");

        const decodedInfo = jwt.verify(
            pureToken,
            process.env.JWT_SECRET
        );

        req.member = decodedInfo;

        next();
    }
    catch(err){
        res.status(401).json({
            message:"Invalid Token"
        });
    }
};

module.exports = gateKeeper;