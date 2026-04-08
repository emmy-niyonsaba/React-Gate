
import React from 'react'
import { NavLink } from 'react-router-dom'
function Navbar() {
  return (
    <div>
      <ul className=' flex justify-around gap-5 bg-blue-500 rounded-md'>
        <li> <NavLink to='/'>Home</NavLink></li>
        <li> <NavLink to='/about'>About</NavLink></li>
        <li> <NavLink to='/users'>Users</NavLink></li>
      </ul>
    </div>
  )
}

export default Navbar
