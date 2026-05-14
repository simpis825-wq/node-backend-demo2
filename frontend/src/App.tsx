import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import RootLayout from './component/RootLayout'
import Header from './component/Header'
import Login from './component/Login'
import Register from './component/Register'
import Dashboard from './component/Dashboard'
function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<RootLayout/>}></Route>

        <Route path='/login' element={<Login/>}></Route>
        <Route path='/register' element={<Register/>}></Route>
        <Route path='/dashboard' element={<Dashboard/>}></Route>
        
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
