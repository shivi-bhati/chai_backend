import express from "express";
import dotenv from "dotenv";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/",(req,res)=>{
    res.send("Hello world")
})

app.get("/app",(req,res)=>{
    res.json({ name: "shivangi", phone: 1234567890})
})
app.listen(PORT,()=>{
    console.log(`Server is listening on http://localhost:${PORT}`)
})