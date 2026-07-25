import React from 'react'

const contact = () => {
  return (
    <div className='bg-gray-600 h-160 flex justify-end items-center pr-20'>
      <div className='bg-blue-200 h-130 w-200 flex flex-col justify-baseline items-center pt-10 gap-10'>
        <h1 className='text-4xl font-semibold' >Contact Us</h1>
        <input type="text" placeholder='Enter your Name' className='bg-amber-50 h-10 w-120' />
        <input type="text" placeholder='Enter a valid Email Address' className='bg-amber-50 h-10 w-120' />
        <input type="text" className='bg-amber-50 h-30 w-120' />
        <button className='text-blue-950 border-3 border-white w-50 h-12 font-bold cursor-pointer'>Submit</button>
      </div>
    </div>
  )
}

export default contact
