const db=require("../Model/productModel");

exports.postProductDetails=async (req,res)=>{
    try{
        let {title,price,image,category}=req.body;
    let data=await db.create({title,price,image,category});
    res.status(200).json({message:"product created successfully",data})
    }catch(err){
        res.status(200).json({message:err});
    }
}
//select category wise
exports.getproductDetails=async (req,res)=>{
    try{
        let {category,title,price,brand}=req.query;
        let data;
    if(category||title||price||brand){
        data=await db.find({price});
    }else{
        data=await db.find();
    }
    res.status(200).json({message:"data feteched successfully",data});
    }catch(err){
        res.status(400).json({message:err});
    }
}
exports.updateProduct=async (req,res)=>{
   try{
     let {id}=req.params;
    let {price,title,image}=req.body;
    let data=await db.findByIdAndUpdate(id,{price,title,image},{new:true});
    res.status(200).json({message:"product updated successfully",data});
   }catch(err){
    res.status(400).json({message:err});
   }
}
exports.deleteProduct=async (req,res)=>{
   try{
     let {id}=req.params;
    let data=await db.findByIdAndDelete(id);
    res.status(200).json({message:"product deleted successfully",data});
   }catch(err){
    res.status(400).json({message:err});
   }
}
exports.createProduct=async (req,res)=>{
    let {title,price,category,image}=req.body;
    let data=await db.create({title,price,category,image});
    res.status(200).json({message:"successfully account created",data});
}
