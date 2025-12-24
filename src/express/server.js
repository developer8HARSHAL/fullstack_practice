import express from "express";
import cors from "cors";



const app=express()
app.use(cors())

app.get('/data',(req,res)=>{
    res.json({
        name:"india",
        description:"india is my country"
    })
})

app.listen(3000,()=>{
    console.log("listening to port:3000")
})