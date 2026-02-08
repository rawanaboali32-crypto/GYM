import React from 'react'

export default function CallSection() {
  return (
    <div className='w-full bg-[#8B9EFF] py-16 md:py-24 lg:py-32 px-4'>
      <div className='max-w-6xl mx-auto text-center'>
        
        {/* Small Title */}
        <p className='text-black text-sm md:text-base mb-4 md:mb-6 tracking-wide uppercase'>
          WHAT WE BELIEVE IN
        </p>

        {/* Main Heading */}
        <h2 className='font-bold text-black text-5xl sm:text-4xl md:text-7xl lg:text-5xl xl:text-6xl mb-6 md:mb-8 '>
          <span className='block lg:inline'>JOIN THE PRIMAL TRIBE TODAY!</span>
        </h2>

        {/* CTA Button */}
        <button className='bg-white text-black font-semibold text-sm md:text-base px-6 md:px-8 py-3 md:py-4 rounded hover:bg-gray-100 transition uppercase tracking-wide'>
          RESERVE YOUR SPOT
        </button>

      </div>
    </div>
  )
}