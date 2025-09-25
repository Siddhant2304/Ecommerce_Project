const express=require('express')
const app=express()
const dotenv=require("dotenv")
const db=require("./config/db.js")
const cors=require("cors")
const { connect } = require('mongoose')
const authRoute=require("./routes/authRoute.js")
const categoryRoute=require("./routes/categoryRoute.js")
const productsRoute=require("./routes/productRoute.js")

app.use(express.json())
app.use(cors())
app.use("/auth",authRoute)
app.use("/category",categoryRoute)
app.use("/product",productsRoute)

dotenv.config()

db()

let PORT=process.env.PORT

app.listen(PORT,()=>{
    console.log(`Server Start at Port : ${PORT}`.bgBlue);
})