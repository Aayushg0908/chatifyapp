// const express=require('express');
import express from 'express';

const app=express();
app.get("/api/auth/signup",(req,res)=>{
    res.send("Hello from signup");
});
app.get("/api/auth/login",(req,res)=>{
    res.send("Hello from login");
});
app.get("/api/auth/logout",(req,res)=>{
    res.send("Hello from logout");
});

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});