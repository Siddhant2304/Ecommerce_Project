import React from 'react'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/esm/Container';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
function Forgotpassword() {
    const [email,setEmail]=useState("")
    const [newPassword,setNewPassword]=useState("")
    const [answer,setAnswer]=useState("")
    const navigate=useNavigate()
    function chngpass(e)
    {
        e.preventDefault()
        let u={email,newPassword,answer}
        fetch("http://localhost:4002/auth/forgetpass",{
          method:"post",
          headers:{
            "content-type":"application/json"
          },
          body:JSON.stringify(u)
        }).then((res1)=>{
          res1.json().then((res2)=>{
            console.log(res2)
            alert("Password Reset successfully")
            
            navigate("/signin")
          })
        })
    }
  return (
    <div>
        <Container className='text-center mt-5'>
        <Form className='w-25 mx-auto d-block' onSubmit={chngpass}>
          <h3 className='mb-4'>Change Password Form</h3>          
          <Form.Group className="mb-3" controlId="formGroupEmail">
            <Form.Control type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formGroupAnswer">
            <Form.Control type="text" placeholder="Which is your favourate sports?" value={answer} onChange={(e) => setAnswer(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formGroupPassword">
            <Form.Control type="password" placeholder="Password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
          </Form.Group>          
          <Button variant="primary" type='submit' className='my-3'>Submit</Button>
        </Form>
      </Container>
    </div>
  )
}

export default Forgotpassword