import React from 'react'
import gymImage from "../../assets/Image-2.png"

export default function FeaturesSection() {
  return (
    <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0'>
      {/* GUIDED BY EXPERTS */}
      <div className='bg-gray-100 p-8 md:p-10 flex flex-col justify-between min-h-[350px] md:min-h-[400px]'>
        <h2 className='font-bold text-2xl md:text-3xl mb-4 md:mb-6'>GUIDED BY EXPERTS</h2>
        <p className='text-gray-700 leading-relaxed text-sm md:text-base'>
          We believe in creating a positive environment where you can thrive. 
          We're here to help you achieve your goals and unlock your full potential.
        </p>
      </div>

      {/* DYNAMIC OPEN GYM */}
      <div className='bg-white p-8 md:p-10 flex flex-col justify-between min-h-[350px] md:min-h-[400px]'>
        <h2 className='font-bold text-2xl md:text-3xl mb-4 md:mb-6'>DYNAMIC OPEN GYM</h2>
        <p className='text-gray-700 leading-relaxed text-sm md:text-base'>
          Our facility is the optimal environment for strength training and performance, 
          fully equipped with top-of-the-line tools, ample training areas, 
          and a focus on functional movement.
        </p>
      </div>

      {/* Image */}
      <div className='relative min-h-[350px] md:min-h-[400px] md:col-span-2 lg:col-span-1'>
        <img 
          src={gymImage} 
          alt="Training" 
          className='w-full h-full object-cover'
        />
      </div>



  <div className='w-full bg-white py-8 md:py-12'>
  <h1 className="
   md:pl-8 text-center
    font-extrabold
    uppercase
    leading-tight
    text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-9xl
    px-4
    whitespace-nowrap
  ">
    <span className="text-black">JOIN THE </span>
    <span className="text-[#808dfd]">COMMUNITY</span>
  </h1>
</div>
    </div>
  )
}