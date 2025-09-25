const bcrypt=require('bcryptjs')
const hashPasword=async (password)=>{
    try{
    const saltRounds=10
    const hashPasword=await bcrypt.hash(password,saltRounds)
    return hashPasword
    }
    catch(err){
        console.log("Error",err);
    }

}

const comparePassword=(password,hashPasword)=>{
    return bcrypt.compare(password,hashPasword)
}
module.exports={hashPasword,comparePassword}