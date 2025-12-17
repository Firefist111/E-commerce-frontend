import React from 'react'
import Header from './customer/components/Navigation/Navigation'
import Navigation from './customer/components/Navigation/Navigation'
import HomePage from './customer/pages/HomePage'
import { Footer } from './customer/components/footer/Footer'
import Product from './customer/components/Product/Product'
import { Route, Routes } from 'react-router-dom'
import ProductDetail from './customer/components/ProductDetails/ProductDetails'
import Cart from './customer/components/Cart/Cart'
import Checkout from './customer/components/CheckOut/Checkout'
import PageNotFound from './customer/components/PageNotFound/PageNotFound'
import OrderHistory from './customer/components/Order/OrderHistory'
import OrderDetails from './customer/components/Order/OrderDetails'

const App = () => {
  return (
    <div>

      <Navigation/>
      <Routes>

      
      <Route path='/' element={<HomePage/>}/>
      <Route path='/product' element={<Product/>}/>
      <Route path='/:levelOne/:levelTwo/:levelThree' element={<ProductDetail/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/checkout' element={<Checkout/>}/>
      <Route path='/account/order' element={<OrderHistory/>}/>
      <Route path='/account/orderDetails' element={<OrderDetails/>}/>
      <Route path='/*' element={<PageNotFound/>}/>
      

      </Routes>
      <Footer/>
    </div>
  )
}

export default App