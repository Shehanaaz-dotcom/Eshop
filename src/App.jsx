import  { useState } from 'react'
import {BrowserRouter,Routes, Route} from "react-router-dom"


import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Order from './pages/Order'
import Filter from './pages/Filter'
import ProductDetail from './pages/ProductDetail'
import About from './pages/About'
import Contact from './pages/Contact'




function App() {
  const [count, setCount] = useState(0)
  const [order,setOrder] = useState(null)

  return (
   
      <BrowserRouter basename={"/Eshop"}>
      <Navbar/>
<Routes>
  <Route  path='/' exact element={<Home/>}></Route>
    <Route path='/Shop' element={<Shop/>}></Route>
     <Route path='/Cart' element={<Cart/>}></Route>
     <Route path='/Checkout' element={<Checkout setOrder={setOrder}/>}></Route>
          <Route path='/order-confirmation' element={<Order order={order}/>}>   </Route>
          <Route path='/filter' element={<Filter/>}></Route>
            <Route path='/product/:id' element={<ProductDetail/>}></Route>
               <Route path='/About' element={<About/>}></Route>
               <Route path='/Contact' element={<Contact/>}></Route>
                <Route path='/Footer' element={<Footer/>}></Route>
       
  </Routes>
 
      </BrowserRouter>
  
  )
}

export default App
