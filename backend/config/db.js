let mongoose=require('mongoose')
let colors=require('colors')
const dotenv=require("dotenv")
dotenv.config()
let url=process.env.Mongo_Url

let connectDB=async ()=>{
    try{
    let conn=await mongoose.connect(url,{})
    console.log(`Connected To Database Server Sucessfully ${conn.connection.host}`.bgMagenta.green);
    }
    catch(err){
        console.log("Error Ocuured".red,err);
    }
}
module.exports=connectDB 