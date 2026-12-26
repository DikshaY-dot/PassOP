import React from 'react'

function Navbar() {
  return (
    <nav className='bg-slate-400 w-full box-border py-3 sm:py-5 text-white flex justify-between items-center px-4 sm:px-6 md:px-10'>

      {/* Logo */}
      <div className="logo font-bold text-xl sm:text-2xl">
        <span className='text-green-700'>&lt;</span>
        Pass
        <span className='text-green-700'>OP/&gt;</span>
      </div>

      {/* Github Button */}
      <a
        href="https://github.com/"
        target="_blank"
        rel="noreferrer"
        className='flex items-center gap-2 bg-green-800 px-3 sm:px-4 py-2 rounded-full border border-white hover:bg-green-700 transition'
      >
        <img src="/icon/github.svg" alt="GitHub" className='w-5 h-5 sm:w-6 sm:h-6' />
        <span className='text-sm sm:text-base'>GitHub</span>
      </a>

    </nav>
  )
}

export default Navbar