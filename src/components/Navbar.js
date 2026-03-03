import React from 'react'
import "./Navbar.css";
import { Link } from 'react-router-dom'
import logo from '../images/invesment.png'

function Navbar() {
  return (
    <nav className='Nav_Parent'>
        <div className='logo_title'>
            <img src={logo} alt='logo'className='logo' />
            <div className='company_name'>Finance Tracker</div>
        </div>

        <div className='nav_component'>
            <Link to="/login"> Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/dashboard">Dashboard</Link>
        </div>
    </nav>

  )
}

export default Navbar