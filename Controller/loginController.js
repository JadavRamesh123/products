const db=require("../Model/loginModel");
const jwt=require("jsonwebtoken");
const bcrypt=require("bcrypt");
require("dotenv").config();
const email=require("nodemailer");

const transport=email.createTransport({
    host:"smtp.gmail.com",
    port:587,
    secure:false,
    auth:{
        user:"jadavramesh.in@gmail.com",
        pass:"uzzh aoay oxlr ciez"
    }      
    
})
exports.signUpDetails=async (req,res)=>{
    try{
        let {email,password,name}=req.body;
        let checkemail=await db.findOne({email})
        if(checkemail){
            res.status(200).json({message:"email is already exists"});
        }
            let decode=await bcrypt.hash(password,10);
            let data=await db.create({email,password:decode,name});
            res.status(200).json({message:"account created successfully",data});
            transport.sendMail({
                to:email,
                subject:"this is nodemailer text",
                html:`<p>My name is ${name}</p>`
            })
    }catch(err){
        res.status(400).json({message:err});
    }
}

exports.loginDetails=async (req,res)=>{
    let {email,password}=req.body;
    try{
        let emaildetails=await db.findOne({email});
        console.log(emaildetails);
        const decrypt=await bcrypt.compare(password,emaildetails.password);
        if(!emaildetails){
            res.status(400).json({message:"account is not found try to signup"});
        }else if(!decrypt){
            res.status(400).json({message:"password wrong"});
        }
        // let userData={
        //     email:emaildetails.email,
        //     name:emaildetails.name
        // }
        let userData={
            id:emaildetails.id,
            // role:emaildetails.role,
        }
        let token=await jwt.sign(userData,process.env.secrete_key,{
            expiresIn:"5d"
        });
        res.status(200).json({message:"loged in successfully",token})
        
    }catch(err){
        res.status(500).json({message:err});
    }
}
exports.getDetails=async (req,res)=>{
    let data=await db.find();
    res.status(200).json({message:"fetcted successfully",data});
}
exports.updateData=async (req,res)=>{
    try{
    let {id}=req.params;
    let {name}=req.body;
    let data=await db.findByIdAndUpdate(id,{name},{new:true});
    res.status(200).json({message:"Data updated successfully",data});
    }catch(err){
        res.status(500).json({message:err});
    }
}
exports.deteleData=async (req,res)=>{
    try{
        let {id}=req.params;
    let data=await db.findByIdAndDelete(id);
    res.status(200).json({message:"data deleted successfully",data});
    }catch(err){
        res.status(500).json({message:"account is not found"});
    }
}

exports.profile=(req,res)=>{
    let data=req.userDetails
    res.json({message:"profile page loaded",data});
}
exports.address=(req,res)=>{
    let data=req.userDetails;
    res.json({message:"address page loaded",data});
}
exports.forgetPassword=async(req,res)=>{
    let {email,password}=req.body;
    let data=await db.findOne({email});
    if(!data){
        res.status(400).json({message:"user does not exist"});
    }
    console.log(data);
    let hashed=await bcrypt.hash(password,10);
    let updatedPassword=await db.findByIdAndUpdate(data.id,{password:hashed},{new:true}) ;
    //$2b$10$MdQNI1cokc/lbw37rj5qyeEn6qlH14XstACGIlAbky/sTvQni8wqu
    //$2b$10$/CLU3yOEnhgwOyFYf/XsQuJQeiPcR7X/Vek4G9favB7xBSVHb2r3O
    res.status(200).json({message:"password updated successfully",data:updatedPassword});
    
}