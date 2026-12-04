const express = require ("express");
const cors = require("cors");

const app = express();
const port = 8080;

app.use(cors());
app.use(express.json())

app.listen(port,"0.0.0.0",()=>{
    console.log(`app is listening on port ${port}`);
});

app.get("/",(req,res)=>{
    res.send("hello i am root page");
});

app.get("/users",(req,res)=>{
    res.json({message:"Hii!! my name is Adarsh Maurya"});
})