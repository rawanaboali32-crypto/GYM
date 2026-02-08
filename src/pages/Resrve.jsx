import React from 'react'

export default function Reserve() {
  return (
    <div className='w-full bg-white'>
      
      {/* Header */}
      <div className='px-6 md:px-12 lg:px-16 py-8 md:py-12 border-b border-gray-300'>
        <h1 className='text-5xl md:text-6xl lg:text-8xl font-bold'>
          BOOK A <span className='text-[#A5B4FC]'>SESSION</span>
        </h1>
      </div>

      {/* Classes Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
        
        {/* STRENGTH */}
        <div className='bg-[#E5E7EB] p-6 md:p-8 lg:p-10 border-r border-gray-300 flex flex-col justify-between min-h-[400px]'>
          <div>
            <h2 className='text-xl md:text-2xl font-bold mb-6'>STRENGTH</h2>
            
            <div className='space-y-4 mb-6'>
              <div className='pb-3 border-b border-gray-400'>
                <p className='text-sm md:text-base'>Weekdays at 6AM</p>
              </div>
              <div className='pb-3 border-b border-gray-400'>
                <p className='text-sm md:text-base'>Weekends and Holidays at 8AM</p>
              </div>
            </div>

            <p className='text-xs md:text-sm leading-relaxed text-black'>
              Build a foundation of raw power with our comprehensive weightlifting and strength training programs.
            </p>
          </div>

          <button className='w-full bg-[#A5B4FC] text-black font-semibold py-3 rounded-md hover:bg-[#9CA8FB] transition uppercase text-xs md:text-sm tracking-wide mt-6'>
            RESERVE YOUR SPOT
          </button>
        </div>

        {/* CONDITIONING */}
      <div className='bg-[#E5E7EB] p-6 md:p-8 lg:p-10 border-r border-gray-300 flex flex-col justify-between min-h-[400px]'>
          <div>
            <h2 className='text-xl md:text-2xl font-bold mb-6'>CONDITIONING</h2>
            
            <div className='space-y-4 mb-6'>
              <div className='pb-3 border-b border-gray-400'>
                <p className='text-sm md:text-base'>Weekdays at 8AM</p>
              </div>
              <div className='pb-3 border-b border-gray-400'>
                <p className='text-sm md:text-base'>Weekends and Holidays at 10AM</p>
              </div>
            </div>

            <p className='text-xs md:text-sm leading-relaxed text-black'>
              Push your limits with high-intensity workouts that challenge your cardiovascular endurance and build functional fitness.
            </p>
          </div>

          <button className='w-full bg-[#A5B4FC] text-black font-semibold py-3 rounded-md hover:bg-[#9CA8FB] transition uppercase text-xs md:text-sm tracking-wide mt-6'>
            RESERVE YOUR SPOT
          </button>
        </div>

        {/* COMMUNITY CLASSES */}
        <div className='bg-[#E5E7EB] p-6 md:p-8 lg:p-10 flex flex-col justify-between min-h-[400px]'>
          <div>
            <h2 className='text-xl md:text-2xl font-bold mb-6'>
              COMMUNITY<br/>CLASSES
            </h2>
            
            <div className='space-y-4 mb-6'>
              <div className='pb-3 border-b border-gray-400'>
                <p className='text-sm md:text-base'>Every day on the hour</p>
              </div>
            </div>

            <p className='text-xs md:text-sm leading-relaxed text-black'>
              Experience the power of collective effort with our custom Workout of the Day. Push your limits alongside like-minded individuals.
            </p>
          </div>

          <button className='w-full bg-[#A5B4FC] text-black font-semibold py-3 rounded-md hover:bg-[#9CA8FB] transition uppercase text-xs md:text-sm tracking-wide mt-6'>
            RESERVE YOUR SPOT
          </button>
        </div>

      </div>








 <div className='w-full bg-[#8B9EFF] py-16 md:py-24 lg:py-32 px-4'>
      <div className='max-w-6xl mx-auto text-center'>
        
        

        {/* Main Heading */}
        <h2 className='font-bold text-black text-5xl sm:text-4xl md:text-7xl lg:text-5xl xl:text-6xl mb-6 md:mb-8 '>
          <span className='block lg:inline'>Primal Personal Training</span>
        </h2>
        {/* Small Title */}
        <p className='text-black text-sm  mb-4 md:mb-6 tracking-wide md:text-xl'>
          Receive personalized guidance and tailored programs designed to unlock your individual primal potential. Our expert coaches will guide you every step of the way.
        </p>

        {/* CTA Button */}
        <button className='bg-white text-black font-semibold text-sm md:text-base px-6 md:px-8 py-3 md:py-4 rounded hover:bg-gray-100 transition uppercase tracking-wide'>
          RESERVE YOUR SPOT
        </button>

      </div>
    </div>
    </div>






  )
}