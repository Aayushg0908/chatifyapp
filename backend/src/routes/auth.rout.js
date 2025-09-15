import express from 'express';
const router=express.Router();
router.get("/api/auth/signup",(req,res)=>{
    res.send("Hello from signup");
});
router.get("/api/auth/login",(req,res)=>{
    res.send("Hello from login");
});
router.get("/api/auth/logout",(req,res)=>{
    res.send("Hello from logout");
});
export default router;