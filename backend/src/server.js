import express from "express";
import mongoose, { mongo } from "mongoose";
import dotenv from "dotenv"

dotenv.config();
console.log("URI being used:", process.env.MONGO_URI);

const app = express();

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MONGO DB connected"))
    .catch((err) => console.log("ERROR in db connection ", err));

app.get("/" ,(req,res) => {
    res.send("API is working")
});

app.listen(5004,() =>{
    console.log("API is running on port 5004")
});