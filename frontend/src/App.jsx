import React from 'react'

import {Routes ,Route}  from 'react-router-dom'
import All from './pages/ll'
import Dashboard from './pages/Dashboard'
import Cart from './components/Cart'
const App = () => {
  return (<>
  <Routes>
    <Route path="/"  element={<All/>}   />
    <Route path='/dashboard'  element={<Dashboard/>}  />
    <Route path='/cart'  element={<Cart/>}  />
   </Routes>
  </>
    
  )
}

export default App