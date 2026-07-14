import React from 'react'
import { Link } from 'react-router-dom'



const Navbar = () => {
  return (
    <div className='bg-amber-800 flex justify-between h-28 items-center'>
      <div>
         <p>LOGO</p>
      </div>
      <div className='flex gap-7 mr-28'>
        <Link href="" to="/">Home</Link>
        <Link href="" to="/banner">Banner</Link>
      </div>
    </div>
    
  )
}

export default Navbar