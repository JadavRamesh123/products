const express=require("express");
const { postProductDetails, getproductDetails, updateProduct, deleteProduct, createProduct } = require("../Controller/productController");
const { authMiddleware } = require("../Controller/authMiddleware");
const { authorize } = require("../Controller/Authorize");

const routes=express.Router();

routes.post("/product",postProductDetails);
routes.get("/product",getproductDetails);
routes.put("/product/:id",updateProduct);
routes.delete("/product/:id",deleteProduct);
routes.post("/createProduct",authMiddleware,authorize("admin","manager"),createProduct);
routes.delete("/deleteProduct",authMiddleware,authorize("admin"));

module.exports=routes;