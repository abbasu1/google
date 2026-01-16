import React from 'react'
import { NavLink } from 'react-router-dom';
import './Navbar.css'

const Navbar = () => {
  return (
    <div>
      <ul>
        <li>
          <NavLink to="/home" className={({isActive})=> isActive ? 'active-link' : ''}>
            Home
          </NavLink>
          <NavLink to="/about" className={({isActive})=> isActive ? 'active-link' : ''}>
            About
            </NavLink>
          <NavLink to="/dashboard" className={({isActive})=> isActive ? 'active-link' : ''}>
            Dashboard 
            </NavLink>
        </li>
      </ul>
    </div>
  )
}

export default Navbar
