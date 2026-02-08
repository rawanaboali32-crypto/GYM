import React from 'react'
import imgImage from "../../assets/Image.png"

export default function HeroSection() {
  return (
    <div className='w-full'>
      {/* Content Section - responsive */}
      <div className='relative w-full flex flex-col md:flex-row mt-4'>
        
        {/* Left Image */}
        <div className='w-full md:w-1/2 relative h-[400px] md:h-[600px]'>
          <img 
            src={imgImage} 
            className='w-full h-full object-cover' 
            alt="Training" 
          />
        </div>
        
        {/* Right Content */}
        <div className='w-full md:w-1/2 bg-gray-100 p-6 md:p-12 flex flex-col justify-start'>
          <h2 className='font-bold text-3xl md:text-4xl mb-4 md:mb-6'>
            FOR THE COMMITTED
          </h2>
          <p className='text-base md:text-lg mb-4 md:mb-6 leading-relaxed'>
            Train like an athlete with top-tier equipment and expert programming. 
            Whether you're building muscle or breaking PRs, we help you push past limits.
          </p>
          <button className='text-left underline font-semibold hover:text-blue-600 transition'>
            ABOUT US
          </button>
        </div>
      </div>
    </div>
  )
}