import React from 'react'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import AdminMenu from '../assets/AdminMenu';
import Card from 'react-bootstrap/Card';
import { useAuth } from '../context/auth';

const AdminDashboard = () => {
    const [auth]=useAuth()
    console.log(auth)
  return (
    <div>
        <Container>
            <Row>
                <Col md={3}>
                    <AdminMenu/>
                </Col>
                <Col md={9}>
                <Card style={{ width: '24rem' }} className="m-5 p-2">
                    <Card.Body>
                        <Card.Title className='mb-4'>Admin Name : {auth.user.name}</Card.Title>
                        <Card.Subtitle className="mb-4 text-muted">Email : {auth.user.email}</Card.Subtitle>
                        <Card.Subtitle className="mb-4 text-muted">Address : {auth.user.address}</Card.Subtitle>
                        <Card.Subtitle className="mb-4 text-muted">Phone : {auth.user.phone}</Card.Subtitle>
                    </Card.Body>
                </Card>
                </Col>
            </Row>
        </Container>
    </div>
  )
}

export default AdminDashboard