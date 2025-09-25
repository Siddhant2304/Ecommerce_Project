// src/context/auth.jsx
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

const AuthProvider=({children})=>{
    const [auth,setAuth]=useState({
        user:null,
        token:""
    })
    useEffect(()=>{
        const info=localStorage.getItem("auth")
        if(info){
            const parseData=JSON.parse(info)
            setAuth({
                user:parseData.data,
                token:parseData.token
            })
        }
    },[])
    return(
        <AuthContext.Provider value={[auth,setAuth]}>
            {children}
        </AuthContext.Provider>
    )
}

const useAuth=()=>useContext(AuthContext)
export {useAuth,AuthProvider}