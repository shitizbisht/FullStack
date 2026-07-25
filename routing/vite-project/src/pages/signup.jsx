import React from 'react'
import bg from "../assets/bg.jpg";
import { IoPerson } from "react-icons/io5";

const signup = () => {
  return (
    <div>
      <div className='flex flex-col justify-center items-center p-5'>
        <div className='bg-gray-400 h-40 w-300'></div>
        <div className='bg-blue-400 h-110 w-300 flex justify-center items-center'>
          <div className='bg-amber-50 rounded-2xl h-100 w-200 border-2 border-blue-900 flex flex-col p-5 text-2xl'>
            <div className='flex items-center gap-1'>
              <IoPerson />
              <h1 className='font-semibold'>Sign Up</h1>
            </div>
            <div className=' flex flex-col text-lg mx-50 my-5'>
              <p>Full Name</p>
              <input type="text" className='w-80 h-8 border-2 rounded-lg bg-amber-50' />
              <p className='pt-5'>Email</p>
              <input type="text" className='w-80 h-8 border-2 rounded-lg bg-amber-50' />
              <p className='pt-5'>Password</p>
              <input type="text" className='w-80 h-8 border-2 rounded-lg bg-amber-50' />
              <div className="flex justify-end items-center gap-2 self-start mt-1 ">
                <input type="checkbox" />
                <label className='text-sm'>Show Password</label>
              </div>
              <button className='bg-blue-700 w-50 h-10 mt-5 ml-12 rounded-lg cursor-pointer'>
                Create Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default signup
