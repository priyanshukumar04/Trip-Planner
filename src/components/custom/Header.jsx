import React from 'react'

function Header() {
  return (
    // Sirf padding aur flex, koi background color nahi
    
    <div className='p-5 px-10 flex justify-between items-center w-short'>
   
        <img src='/logo.svg' alt="logo" className='h-10' />
        <button className='px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-all'>
            Sign In
        </button>
    </div>
  )
}

export default Header
