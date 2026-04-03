const express=require("express");
const { signUpDetails, loginDetails, getLoginDetails, updateData, getDetails, deteleData, profile, address, forgetPassword } = require("../Controller/loginController");
const { authMiddleware } = require("../Controller/authMiddleware");

const routes=express.Router();

routes.post("/signup",signUpDetails);
routes.post("/login",loginDetails);
routes.put("/login/:id",updateData);
routes.get("/login",getDetails);
routes.delete("/login/:id",deteleData);
routes.get("/profile",authMiddleware,profile);
routes.get("/address",authMiddleware,address);
routes.post("/forgetPassword",forgetPassword);
module.exports=routes;