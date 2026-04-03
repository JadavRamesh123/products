const express=require("express");
const db=require("mongoose");
const cors=require("cors");
require("dotenv").config();
const routes=require("./Routes/productRoutes");
const loginRoutes=require("./Routes/loginRoutes");

let common=process.env;
let port=common.port;
let mongo_url=common.mongo_url;
let secrete_key=common.secrete_key;

const app=express();
app.use(cors());
app.use(express.json());
db.connect(mongo_url);
app.use(routes);
app.use(loginRoutes);

app.listen(port,()=>{
    console.log(`Server is running on the port number ${port}`);
})




