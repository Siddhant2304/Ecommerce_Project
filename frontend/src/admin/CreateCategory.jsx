import React, { useEffect, useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import AdminMenu from '../assets/AdminMenu';
import CategoryForm from '../assets/CategoryForm';
import { useAuth } from '../context/auth';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

const CreateCategory = () => {
  const [name,setName]=useState("")
  const [auth]=useAuth()
  const [categories,setCategories]=useState([])

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [selected,setSlected]=useState("")
  const [updateName,setUpdateName]=useState("")

  const handleSubmit=(e)=>{
    e.preventDefault()
    fetch("http://localhost:4002/category/create_category",{
      method:"post",
      headers:{
        "Content-type":"application/json",
        "authorization":auth.token
      },
      body:JSON.stringify({name})
    }).then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2)
        alert("Category Created")
        setCategories(res2.categories)
      })
    })
  }

  const getAllCategories=()=>{
    fetch("http://localhost:4002/category/all_categories").then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2)
        setCategories(res2.categories)
      })
    })
  }

  useEffect(()=>{
    getAllCategories()
  },[])

  const handleUpdate=(e)=>{
    e.preventDefault()
    const data={name:updateName}
    fetch(`http://localhost:4002/category/category_update/${selected._id}`,{
      method:"put",
      headers:{
        "content-Type":"application/json",
        "authorization":auth.token
      },
      body:JSON.stringify(data)
    }).then((res1)=>{
      res1.json().then((res2)=>{
          console.log(res2);
          setSlected(null)
          setUpdateName(data)
          setShow(false) 
          getAllCategories()
      })
    })
  }

  const handleDelete=(id)=>{
    console.log(id)
    fetch(`http://localhost:4002/category/delete_category/${id}`,{
        method:"delete",
        headers:{
          "authorization":auth.token
        }
    }).then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2)
        getAllCategories()
      })
    })
  }
  return (
    <div>
      <Container>
        <Row>
          <Col md={3}>
            <AdminMenu/>
          </Col>
          <Col md={9}>
            <CategoryForm handleSubmit={handleSubmit} value={name} setValue={setName}/>
          </Col>
        </Row>
        <table className='table w-50 mx-auto d-block'>
            <thead>
                <tr><th>Name of Category</th>
                <th>Activities</th></tr>
            </thead>
            <tbody>
                {
                  categories.map((e,i)=>{
                    return(
                      <tr key={i}>
                         <td>{e.name}</td>
                          <td>
                          <Button variant="primary" onClick={()=>{handleShow();
                            setSlected(e);setUpdateName(e.name)
                          }}>
                            Edit
                          </Button>
                          <Modal show={show} onHide={handleClose}>
                          <Modal.Header closeButton>
                            <Modal.Title>Update Category</Modal.Title>
                          </Modal.Header>
                          <Modal.Body><CategoryForm value={updateName} setValue={setUpdateName} handleSubmit={handleUpdate}/></Modal.Body>
                          <Modal.Footer>
                            <Button variant="secondary" onClick={handleClose}>
                              Close
                            </Button>
                            <Button variant="primary" onClick={handleClose}>
                              Save Changes
                            </Button>
                          </Modal.Footer>
                          </Modal>
                          </td>
                          <td>
                            <Button variant={"danger"} className="ms-3" onClick={()=>{handleDelete(e._id)}}>Delete</Button>
                          </td>
                      </tr>
                        )
                  })
                }
            </tbody>
        </table>
      </Container>
    </div>
  )
}

export default CreateCategory