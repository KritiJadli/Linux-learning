const express=require('express');
const app=express();
app.get("/",(req,res)=>{
    res.send("backend running fine via wsl linux");
});
app.get("/health",(req,res)=>{
    res.json({status:"OK",os:"linux"});

})
const port=3000;
app.listen(port,()=>{
    console.log("server started")
})