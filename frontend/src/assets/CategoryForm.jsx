import React from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import {Container} from 'react-bootstrap'

const CategoryForm = ({value,setValue,handleSubmit}) => {
  return (
    <div>
        <Container className='text m-5'>
            <h2 className='text-center'>Manage Category</h2>
        <Form className='w-25 mx-auto d-block mb-4' onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Enter Name</Form.Label>
            <Form.Control type="text" placeholder="Enter Name" value={value} onChange={(e)=>setValue(e.target.value)} />
        </Form.Group>
        <Button variant="primary" type="submit">
            Submit
        </Button>
        </Form>
        </Container>
    </div>
  )
}

export default CategoryForm