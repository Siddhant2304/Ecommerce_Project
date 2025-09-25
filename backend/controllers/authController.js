const { hashPasword, comparePassword } = require("../helper/authHelper.js")
const authModel=require("../models/authModel.js")
const jwt=require("jsonwebtoken")
const env=require("dotenv")
const createUser=async (req,res)=>{
    try{
        const {name,email,password,phone,address,answer}=req.body
        if(!name){
            res.status(404).send({Error:"Name not Found"})
        }
        if(!email){
            res.status(404).send({Error:"Email not Found"})
        }
        if(!password){
            res.status(404).send({Error:"Password not Found"})
        }
        if(!phone){
            res.status(404).send({Error:"Phone not Found"})
        }
        if(!address){
            res.status(404).send({Error:"Address not Found"})
        }
        if(!answer){
            res.status(404).send({Error:"answer not Found"})
        }
        
        const existingUserr=await authModel.findOne({email})
        if(existingUserr){
            res.status(200).send({msg:"The User is Already there Please Login"})
        }
        const hash=await hashPasword(password)
        const newUSer=await new authModel({name,email,password:hash,phone,address,answer}).save()
        res.status(200).send({msg:"The User Registeration Sucessfully",data:newUSer})
    }
    catch(err){
        console.log(err);
        res.status(500).send({
            msg:"Error Occurred"

        })
    }
}

const loginController=async (req,res)=>{
    try{
        const {email,password}=req.body
        if(!email||!password){
            res.status(404).send({msg:"The Given Data is Invalid"})
        }
        let user=await authModel.findOne({email})
        if(!user){
            res.status(404).send({msg:"The Email is not Found"})

        }
        let match=comparePassword(password,user.password)
        if(!match){
            res.status(404).send({msg:"The Given Password is Not Found"})
        }
        let token=jwt.sign({id:user.id},process.env.JWT_TOKEN,{expiresIn:"7d"})
        res.status(200).send({msg:"Login Sucessfully!!",data:user,token})
    }catch(err){
        console.log(err);
        res.send({msg:"Error is Occurred !!"})
    }

}

const forgetPassword=async (req,res)=>{
    try{
        const {email,answer,newPassword}=req.body
        if(!email){
            res.status(404).send({
                Message:"Email is required"
            })
        }
        if(!newPassword){
            res.status(400).send({
                Message:"Password is Required"
            })
        }
        if(!answer){
            res.status(400).send({
                Message:"Answer is Required"
            })
        }

        const user=await authModel.findOne({email,answer})
        if(!user){
            return res.status(404).send({
                Success:false,
                message:"Incorrect email and password"  
            })
        }
        const hashed=await hashPasword(newPassword)
        await authModel.findByIdAndUpdate(user.id,{password:hashed})
        res.status(200).send({
            Success:true,
            message:"Password Changed Sucessfully"
        })
    }
    catch(err){
        res.status(500).send({
            Success:false,
            message:"Something went Wrong"
        })
    }
}

const getAllUserController=async (req,res)=>{
    try{
        let users=await authModel.find({})
        res.status(200).json({
            success:true,
            message:"Got all the users",
            users
        })
    }
    catch(err){
        res.status(500).send({
            Success:false,
            message:"Cannot get All users"
        })
    }
}

const testController=(req,res)=>{
    res.send("Test Controller")
}

module.exports={createUser,loginController,testController,forgetPassword,getAllUserController}