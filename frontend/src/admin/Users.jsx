import React, { useEffect, useState } from 'react'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import AdminMenu from '../assets/AdminMenu'

const Users = () => {
    const [users,setUsers]=useState([])
    function getusers(){
        fetch("http://localhost:4002/auth/allusers").then((res1)=>{
            res1.json().then((res2)=>{
                console.log(res2)
                setUsers(res2.users)
            })
        })
    }
    useEffect(()=>{
        getusers()
    },[])
  return (
    <div>
        <Container>
            <Row>
                <Col md={3}>
                    <AdminMenu/>
                </Col>
                <Col md={9}>
                    <table className='table'>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Address</th>
                                <th>Phone</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u,i)=>{
                                return(
                                    <tr key={u.i}>
                                        <td>{u.name}</td>
                                        <td>{u.email}</td>
                                        <td>{u.address}</td>
                                        <td>{u.phone}</td>    
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </Col>
            </Row>
        </Container>
    </div>
  )
}

export default Users