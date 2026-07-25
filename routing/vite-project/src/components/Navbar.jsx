import React from 'react'
import { Link } from 'react-router-dom';
import { FaSearch } from "react-icons/fa";

const Navbar = () => {
  return (
    <>
      <div className='flex justify-between px-6 py-2 bg-blue-400 m-4 rounded-2xl items-center'>
        <Link to="/">
          <div>
            CodingLab
          </div>
        </Link>
        <div className='flex gap-6'>

          <Link to="/login">
            <div>Login</div>
          </Link>
          <Link to="/signup">
            <div>Sign Up</div>
          </Link>
          <Link to="/contact">
            <div>Contact</div>
          </Link>
          <Link to="/about">
            <div>About Us</div>
          </Link>
        </div>
        <div>
          <FaSearch />

        </div>
      </div>
    </>
  )
}

export default Navbar
