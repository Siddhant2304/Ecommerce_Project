let jwt=require('jsonwebtoken')
let authModel=require("../models/authModel.js")
let env=require("dotenv")

const requireSignin=(req,res,next)=>{
    try{
    const decode=jwt.verify(req.headers.authorization,process.env.JWT_TOKEN)
    req.users=decode
    next() 
    }
    catch(err){
        console.log(err);
    }
}

const isAdmin=async (req,res,next)=>{
    try{
        const users=await authModel.findById(req.users.id)
        if(users.role!=1){
            res.status(401).send({
                success:false,
                msg:"Not Authorized USer"
            })
        }
        else{
            next()
        }
    }catch(err){
        console.log(err);
    }
}
module.exports={requireSignin,isAdmin}