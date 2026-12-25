import dotenv from "dotenv";
import express from "express";

dotenv.config({
    path: "./.env",
});

const app = express();
const PORT = process.env.PORT || 8000;

app.get("/", (req,res)=>{
    res.json({
        message: "Hello World"
    })
})

app.listen(PORT, ()=>{
    console.log('Server is up and running on port: ', PORT);
})



console.log("hello world");