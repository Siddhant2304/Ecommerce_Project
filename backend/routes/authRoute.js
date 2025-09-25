const express=require('express')
const { createUser, loginController, testController, forgetPassword, getAllUserController } = require('../controllers/authController')
const {requireSignin,isAdmin} = require('../middleware/authMiddleware')
const router=express.Router()

router.post("/create-user",createUser)
router.post("/login",loginController)
router.get("/test",requireSignin,isAdmin,testController)
router.post("/forgetpass",forgetPassword)
router.get("/allusers",getAllUserController)
router.get('/userauth',requireSignin,(req,res)=>{
    res.status(200).send({ok:true})
})

router.get('/adminauth',requireSignin,isAdmin,(req,res)=>{
    res.status(200).send({ok:true})
})

module.exports=router 