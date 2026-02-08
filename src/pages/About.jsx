import React from 'react'
import visionImage from '../assets/imgae4.jpg' 
import gymImage from '../assets/5Image.jpg'
import spaceImage from '../assets/Reconnect section-1.png'
import CallSection from '../components/Main/CallSection'

export default function About() {
  return (
    <div className='w-full'>
      
      {/* Header */}
      <div className='bg-white px-6 md:px-12 lg:px-16 py-8 md:py-12'>
        <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold'>ABOUT US</h1>
      </div>

    {/* Hero Section */}
<div className='grid grid-cols-1 lg:grid-cols-2 gap-0'>
  
  {/* Left - Blue Section with Vision */}
  <div className='bg-[#8B9EFF] p-8 md:p-12 lg:p-16 flex flex-col justify-between min-h-[500px] md:min-h-[600px]'>
    {/* Title */}
    <div className='mb-8 md:mb-12'>
      <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold leading-tight'>
        TAP INTO YOUR PRIMAL POWER.<br/>
        FORGE A STRONGER YOU.
      </h2>
    </div>

    {/* Our Vision */}
    <div>
      <h3 className='text-lg md:text-xl font-bold mb-4 uppercase'>OUR VISION</h3>
      <p className='text-sm md:text-base leading-relaxed'>
        Primal Training is committed to delivering a training experience rooted in raw strength, 
        functional fitness, and unwavering community support. We empower our members to tap into 
        their primal power, achieve their goals, and live a life of strength, resilience, and 
        unwavering determination.
      </p>
    </div>
  </div>

  {/* Right - Top Image */}
  <div className='relative min-h-[500px] md:min-h-[600px]'>
    <img 
      src={gymImage} 
      alt="Training" 
      className='w-full h-full object-cover grayscale'
    />
  </div>

</div>

{/* Bottom Section */}
<div className='grid grid-cols-1 lg:grid-cols-2 gap-0'>
  
  {/* Left - Bottom Image */}
  <div className='relative min-h-[400px] md:min-h-[500px]'>
    <img 
      src={visionImage} 
      alt="Deadlift" 
      className='w-full h-full object-cover'
    />
  </div>

  {/* Right - Dynamic Open Gym */}
  <div className='bg-gray-100 p-8 md:p-12 lg:p-16 flex flex-col justify-between min-h-[400px] md:min-h-[500px]'>
    <div>
      <h3 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-8 md:mb-12 leading-tight'>
        DYNAMIC OPEN<br/>GYM
      </h3>
    </div>

    <div>
      <p className='text-sm md:text-base leading-relaxed text-gray-700'>
        At Primal Training, we strip away the fluff and focus on the fundamentals. 
        Our expert coaches guide you through intense, functional workouts designed 
        to build raw strength, resilience, and a body capable of anything.
      </p>
    </div>
  </div>

</div>

    {/* Bottom Section - Full Width Image */}
<div className='relative w-full h-[400px] md:h-[500px] lg:h-[600px]]'>
  <img 
    src={spaceImage} 
    alt="Reconnect" 
    className='w-full h-full object-cover block'
  />
  
</div>
 <CallSection />
    </div>
  )
}