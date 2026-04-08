import React from 'react'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import About from './components/About'
import Users from './components/Users'
import Navbar from './components/Navbar'
import UserDetails from './components/UserDetails'

function App() {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>} ></Route>
      <Route path='/about' element={<About/>} ></Route>
      <Route path='/users' element={<Users/>} ></Route>
      <Route path='/users/:id' element={<UserDetails/>} ></Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
