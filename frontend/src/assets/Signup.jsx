import React, { useState} from 'react'
import Container from 'react-bootstrap/esm/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useNavigate } from 'react-router-dom';
const Signup = () => {
  const [name,setName]=useState("")
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const [address,setAddress]=useState("")
  const [phone,setPhone]=useState("")
  const [answer,setAnswer]=useState("")
  const nav=useNavigate()
  const adduser=(e)=>{
    e.preventDefault()
    let use={name,email,password,address,phone,answer}
    fetch('http://localhost:4002/auth/create-user',{
      method:'post',
      headers:{
        "content-type":'application/json',
      },
      body:JSON.stringify(use)
    }).then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2)
        if(res2){
          alert("Data is Stored Sucessfully")
          nav("./signin")
        }
      })
    })
  }
  return (
    <div>
      <Container className='mt-4 text-center'>
      <h4 className='mb-3'>User Registeration</h4>
      <Form className='w-50 mx-auto d-block' onSubmit={adduser}>
      <Form.Group className="mb-3" controlId="formGroupName">
          <Form.Control type="text" placeholder="Enter Name" value={name} onChange={(e)=>setName(e.target.value)}/>
        </Form.Group>
        <Form.Group className="mb-3" controlId="formGroupEmail">
          <Form.Control type="email" placeholder="Enter email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formGroupPassword">
          <Form.Control type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formGroupAddress">
          <Form.Control type="text" placeholder="Enter Address" value={address} onChange={(e)=>setAddress(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formGroupPhone">
          <Form.Control type='text' placeholder="Enter phone" value={phone} onChange={(e)=>setPhone(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formGroupAnswer">
          <Form.Control type="text" placeholder="Enter Answer" value={answer} onChange={(e)=>setAnswer(e.target.value)}/>
        </Form.Group>
        <Button variant="primary" type='submit'>Submit</Button>
    </Form>
    </Container>
    </div>
  )
}

export default Signup