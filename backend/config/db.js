const mongoose = require("mongoose");
const connectStore = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Connected to DATABASE");
    }
    catch(err){
        console.log("Error connecting to DATABASE",err);
    } 
};

module.exports = connectStore;