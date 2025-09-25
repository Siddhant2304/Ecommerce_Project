import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import {NavLink} from 'react-router-dom'
import { FaCartShopping } from "react-icons/fa6";
import { useAuth } from '../context/auth';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useCart } from '../context/cart';
import Searchinput from './Searchinput'
function Header() {
  const [auth,setAuth]=useAuth()
  const [cart]=useCart()
  function handleLogout()
  {
    localStorage.removeItem("auth")
    setAuth({
      user:null,
      token:""
    })
  }
  return (
    <div>
<Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand to="/">Online Shopping</Navbar.Brand>
          <Searchinput/>
          <Nav className="ms-auto">
            <NavLink to="/">Home</NavLink>
            {
              !auth.user?<>
              <NavLink to="/signin">Signin</NavLink>
            <NavLink to="/signup">Signup</NavLink>
              </>:(<>
              <NavDropdown title={auth.user.name} id="basic-nav-dropdown">
              <NavLink to={`/dashboard/${auth?.user?.role===1?"admin":"user"}`} className="dropdown-item">Dashboard</NavLink>
              <NavLink to="/signin" onClick={handleLogout} className="dropdown-item">Signout</NavLink>
            </NavDropdown>
              </>)
            }
            
            
            <NavLink to="/cartitems"><FaCartShopping/><sup>{cart.length}</sup></NavLink>
          </Nav>
        </Container>
      </Navbar>
    </div>
  )
}

export default Header