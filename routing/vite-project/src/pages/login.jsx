import React from 'react'
import { IoPerson } from "react-icons/io5";


const login = () => {
  return (
    <>
      <div className='flex justify-center items-center p-5'>
        <div className='flex flex-col bg-gray-400 w-150 h-150 rounded-2xl items-center py-10'>
          <div className='text-8xl'><IoPerson /></div>
          <h1 className='font-bold tracking-tight text-2xl'>Login</h1>
          <br />
          <label className='self-start ml-10 mt-10'>Email</label>
          <input type="text" className='w-130 h-8  rounded-lg bg-white' />
          <label className='self-start ml-10 mt-10'>Password</label>
          <input type="text" className='w-130 h-8  rounded-lg bg-white' />
          <div className="flex justify-end items-center gap-2 self-start ml-10 mt-1 ">
            <input type="checkbox" />
            <label className='text-sm'>Show Password</label>
          </div>
          <br /><br />
          <button className='bg-blue-700 w-120 h-10 rounded-lg text-amber-50 text-2xl cursor-pointer'>Sign In</button>
          <div className='p-4 text-sm text-center'>
            <p>Forgot Password?</p>
            <p>Don't have an account? Sign Up</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default login
