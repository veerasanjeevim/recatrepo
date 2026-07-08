import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
   <div>
    <div>
    <p>
        logo
    </p>
    </div>
    <div>
         <Link to="/">HOME</Link>
         <Link to="/About">About</Link>
         <Link to="/Contact">CONTACT</Link>
         <Link to="/End">END</Link>
    </div>
   </div>
  )
}

export default Navbar