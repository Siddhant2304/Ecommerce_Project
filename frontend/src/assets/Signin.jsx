import React, { useState} from 'react'
import Container from 'react-bootstrap/esm/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import {Link, useNavigate} from 'react-router-dom'
import { useAuth } from '../context/auth';
const Signin = () => {
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const [auth,setAuth]=useAuth()
  let nav=useNavigate()

  const loginuser=(e)=>{
    e.preventDefault()
    let use={email,password}
    fetch('http://localhost:4002/auth/login',{
      method:'post',
      headers:{
        "content-type":'application/json',
      },
      body:JSON.stringify(use)
    }).then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2)
        if(res2){
          alert("Login Sucessfully")
          setAuth({
            ...auth,
            user:res2.data,
            token:res2.token
          })
          localStorage.setItem("auth",JSON.stringify(res2))
          console.log(auth.data)
          nav("/")
        }
      })
    })
  }
  return (
    <div>
      <Container className='mt-4 text-center'>
      <h4 className='mb-3'>User Registeration</h4>
      <Form className='w-50 mx-auto d-block' onSubmit={loginuser}>
        <Form.Group className="mb-3" controlId="formGroupEmail">
          <Form.Control type="email" placeholder="Enter email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formGroupPassword">
          <Form.Control type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        </Form.Group>
        <Button variant="primary" type='submit'>Submit</Button>
        <Link to="/forgetpass" className='ms-3 text-dark text-decoration-none'>Forget Password</Link>
    </Form>
    </Container>
    </div>
  )
}

export default Signin