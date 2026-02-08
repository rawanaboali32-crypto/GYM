import React from 'react'
import logo from "../../assets/Vector.png"

export default function Footer() {
  return (
    <footer className='w-full bg-gray-100 border-t-4 border-[#8B9EFF]'>
      
      {/* Top Section */}
      <div className='px-6 md:px-12 lg:px-16 py-8 md:py-12'>
        
        {/* Logo and Brand */}
        <div className='flex justify-between items-center mb-12 md:mb-16'>
          {/* Logo */}
          <div className='flex items-center'>
            <img className="w-20 md:w-28 lg:w-32 h-auto" src={logo} alt="logo" />
          </div>
          
          {/* Brand Name */}
          <h2 className='font-bold text-xl md:text-2xl lg:text-3xl'>
            PrimalTraining
          </h2>
        </div>

        {/* Footer Content Grid */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 lg:gap-20 xl:gap-80'>
          
          {/* Contact Section */}
          <div>
            <h3 className='font-bold text-base md:text-lg mb-3 md:mb-4 uppercase'>CONTACT</h3>
            <div className='space-y-1 text-xs md:text-sm'>
              <p><span className='font-semibold'>Email:</span> hello@figma.com</p>
              <p><span className='font-semibold'>Phone:</span> (203) 555-5555</p>
            </div>
          </div>

          {/* Opening Hours Section */}
          <div>
            <h3 className='font-bold text-base md:text-lg mb-3 md:mb-4 uppercase'>OPENING HOURS</h3>
            <div className='space-y-1 text-xs md:text-sm'>
              <div className='flex gap-10'>
                <span className='font-semibold min-w-[100px]'>MON - FRI</span>
                <span>5:00 - 23:00</span>
              </div>
              <div className='flex gap-10'>
                <span className='font-semibold min-w-[100px]'>SATURDAYS</span>
                <span>8:00 - 16:00</span>
              </div>
              <div className='flex gap-10'>
                <span className='font-semibold min-w-[100px]'>SUNDAYS</span>
                <span>8:00 - 13:00</span>
              </div>
              <div className='flex gap-10'>
                <span className='font-semibold min-w-[100px]'>HOLIDAYS</span>
                <span>8:00 - 16:00</span>
              </div>
            </div>
          </div>

          {/* Social Section */}
          <div>
            <h3 className='font-bold text-base md:text-lg mb-3 md:mb-4 uppercase'>SOCIAL</h3>
            <div className='space-y-1 text-xs md:text-sm'>
              <p className='hover:underline cursor-pointer'>Instagram</p>
              <p className='hover:underline cursor-pointer'>X</p>
              <p className='hover:underline cursor-pointer'>LinkedIn</p>
              <p className='hover:underline cursor-pointer'>Spotify</p>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className='bg-[#2C2F48] text-white text-center py-2 md:py-3 '>
        <p className='text-xs md:text-sm'>© 2024 PrimalTraining. All rights reserved.</p>
      </div>

    </footer>
  )
}