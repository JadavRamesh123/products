const db=require("mongoose");

const details=new db.Schema({
    title:{
        required:true,
        type:String,
    },
    price:{
        required:true,
        type:Number,
    },
    image:{
        required:true,
        type:String,
    },
    category:{
        required:true,
        type:String,
    },
});
module.exports=db.model("product",details);