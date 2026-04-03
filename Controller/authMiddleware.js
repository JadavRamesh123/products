const db=require("../Model/loginModel");
const jwt=require("jsonwebtoken");
require("dotenv").config();


exports.authMiddleware=async (req,res,next)=>{
    let token=req.headers.authorization;
    let decoded=jwt.verify(token,process.env.secrete_key);
    let userData=await db.findById(decoded.id).select("-password");
 
    console.log(userData);
    // console.log(decoded);
    
    if(!userData){
        res.status(400).json({message:"user does not exist"});
    }
    req.userDetails=userData;
    next();
}


