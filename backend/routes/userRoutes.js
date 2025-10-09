import express from "express";
import User from "../models/userModel.js";
import userModel from "../models/userModel.js";

const router = express.Router();
//Get all users
router.get("/", async(req,res)=>{
    try{
        const usersv= await User.find();
        res.json(users);
    }catch(error){
        res.status(500).json({ message:"Error fetching"});
    }
});

//POST all users
router.post("/", async(req,res)=>{
    try{
        const newUser=new userModel(req.body);
        const savedUser = await newUser.save();
        res.json(savedUser);
    }catch(error){
        res.status(500).json({message: "Error Creating"});
    }
})

export default router;