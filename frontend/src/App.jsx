import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './assets/Header';
import Signin from './assets/Signin';
import Signup from './assets/Signup';
import Home from './assets/Home';
import Cartitems from './assets/Cartitems';
import ForgetPassword from './assets/ForgetPassword';
import PrivateRoute from './assets/PrivateRoute';
import Dashboard from './user/Dashboard';
import AdminRoute from './assets/AdminRoute';
import AdminDashboard from './admin/AdminDashboard';
import CreateCategory from './admin/CreateCategory';
import CreateProducts from './admin/CreateProducts';
import Products from './admin/Products';
import Users from './admin/Users';
import UpdateProduct from './admin/UpdateProduct';
import Search from './assets/Search';
function App() {


  return (
    <>
      <BrowserRouter>
        <Header/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/signin' element={<Signin/>}/>
          <Route path='/signin' element={<Signin/>}/>
          <Route path='/cartitems' element={<Cartitems/>}/>
          <Route path='/forgetpass' element={<ForgetPassword/>}/>
          <Route path='/search' element={<Search/>}/>
          <Route path='/dashboard' element={<PrivateRoute/>}>
            <Route path='user' element={<Dashboard/>}/>
          </Route>

          <Route path='/dashboard' element={<AdminRoute/>}>
            <Route path='admin' element={<AdminDashboard/>}/>
            <Route path='admin/createcategory' element={<CreateCategory/>}/>
            <Route path='admin/createproduct' element={<CreateProducts/>}/>
            <Route path='admin/products' element={<Products/>}/>
            <Route path='admin/UpdateProduct/:slug' element={<UpdateProduct/>}/>
            <Route path='admin/user' element={<Users/>}/>
          </Route>

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
