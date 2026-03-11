import { useState } from 'react'
import './App.css'
import { HomePage } from './Pages/HomePage'
import { Checkout } from './Pages/Checkout'
import { Route, Routes } from 'react-router'
import { Orders } from './Pages/Orders'



// import { ShoppingCardWithReducer } from './Shopping';
function App() {

  return (
<Routes>
  <Route path='/' element={<HomePage />}/>
  <Route path='/checkout' element={<Checkout />}/>
  <Route path='/orders' element={<Orders />}/>

  
</Routes>


  )
}

export default App
