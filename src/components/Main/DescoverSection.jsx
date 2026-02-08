import React from 'react'
import workoutImage from "../../assets/image3.png" 

export default function DiscoverSection() {
  return (
    <div className='w-full grid grid-cols-1 lg:grid-cols-2 gap-0'>
      
      {/* Left Content */}
      <div className='bg-gray-100 p-8 md:p-12 lg:p-16 flex flex-col justify-between'>
        
        {/* Main Title */}
        <div className='mb-8 md:mb-12'>
          <h2 className='font-bold text-3xl md:text-4xl lg:text-5xl leading-tight'>
            DISCOVER YOUR<br/>POTENTIAL
          </h2>
        </div>

        {/* Features */}
        <div className='space-y-6 md:space-y-8'>
          
          {/* Expert Coaching */}
          <div className='border-t border-gray-300 pt-6'>
            <h3 className='font-bold text-lg md:text-xl mb-2'>EXPERT COACHING</h3>
            <p className='text-gray-700 text-sm md:text-base'>
              Trainers who are passionate about your progress.
            </p>
          </div>

          {/* Results-Driven Programs */}
          <div className='border-t border-gray-300 pt-6'>
            <h3 className='font-bold text-lg md:text-xl mb-2'>RESULTS-DRIVEN PROGRAMS</h3>
            <p className='text-gray-700 text-sm md:text-base'>
              Workouts that deliver tangible, measurable results.
            </p>
          </div>

          {/* A Supportive Tribe */}
          <div className='border-t border-gray-300 pt-6'>
            <h3 className='font-bold text-lg md:text-xl mb-2'>A SUPPORTIVE TRIBE</h3>
            <p className='text-gray-700 text-sm md:text-base'>
              A community that pushes you to be your best.
            </p>
          </div>
        </div>

        {/* Button */}
        <div className='mt-8 md:mt-12 border-t border-gray-300 pt-6'>
          <button className='text-sm md:text-base font-semibold uppercase tracking-wide hover:text-blue-600 transition'>
            VIEW CLASSES
          </button>
        </div>
      </div>

      {/* Right Image */}
      <div className='relative h-[400px] md:h-[500px] lg:h-auto'>
        <img 
          src={workoutImage} 
          alt="Workout Training" 
          className='w-full h-full object-cover grayscale'
        />
      </div>

    </div>
  )
}