import React, { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { useAuth } from '../context/auth'

const AdminRoute = () => {
    const [ok,setOk]=useState(false)
    const [auth,setAuth]=useAuth()
    useEffect(()=>{
        const authcheck=()=>{
            fetch("http://localhost:4002/auth/adminauth",{
                headers:{
                    "authorization":auth?.token
                }
            }).then((res)=>{
                res.json().then((res1)=>{
                    console.log(res1)
                    if(res1.ok){
                        setOk(true)
                    }
                    else{
                        setOk(false)
                    }
                })
            })
        }
        if(auth.token){
            authcheck()
        }
    },[auth.token])
  return ok?<Outlet/>:null
}

export default AdminRoute