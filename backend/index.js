//require means import module
const express = require("express");
const dotenv = require("dotenv");
const connectDB=require("./config/db");
//create an express application
dotenv.config();
const app=express();

app.get('/health',(req,res)=>{
    res.send('server is up and running healthy');
});
const PORT = process.env.PORT || 3000;
const startServer = async () =>
    await connectDB();
    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`);
});

module.exports=connectDB;
