import React, { useEffect, useState } from 'react'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { FaRupeeSign } from "react-icons/fa";
import { Link } from 'react-router-dom'
import { useCart } from '../context/cart'
import Adminmenu from '../assets/Adminmenu';

function Products() {
  const [prods,setProds]=useState([])
  const [cart,setCart]=useCart()
  function getallproducts()
  {
    fetch("http://localhost:4002/product/all_products").then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2)
        setProds(res2.products)
      })
    })
  }
  useEffect(()=>{
    getallproducts()
  },[])
  return (
    <div>
      <Container>
        <Row>
          <Col md={3}>
          <Adminmenu/>
          </Col>
          <Col md={9}>
          <h2 className='text-center my-4'>All Products</h2>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {
              prods.map((p,i)=>{
                return (
                  <Link to={`/dashboard/admin/UpdateProduct/${p.slug}`} key={p._id} className='product-link'>
                  <Card style={{ width: '16rem' }} className='text-center shadow border-0 h-100'>
                    <Card.Img variant="top" src={`http://localhost:4002/product/product_photo/${p._id}`} className='h-50 w-50 mx-auto d-block'/>
                    <Card.Body>
                      <Card.Title>{p.name}</Card.Title>
                        <h5>{p.description}</h5>
                        <h5><FaRupeeSign/> {p.price}</h5>
                      <Button variant="primary" onClick={()=>{
                                setCart([...cart,p])
                                localStorage.setItem("cart",JSON.stringify([...cart,p]))
                              }}>Add To Cart</Button>
                    </Card.Body>
                  </Card>
                  </Link>
                )
                })
              }

          </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Products