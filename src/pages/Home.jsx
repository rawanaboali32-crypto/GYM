import React from 'react'
import HeroHeadLineSection from '../components/HeroHeadLineSection/HeroHeadLineSection'
import HeroSection from '../components/Main/HeroSection'
import FeaturesSection from '../components/Main/FeaturesSection('
import DiscoverSection from '../components/Main/DescoverSection'
import CallSection from '../components/Main/CallSection'



export default function Home() {
  return (
    <div>
      <HeroHeadLineSection />
      <HeroSection />
      <FeaturesSection />
   <DiscoverSection/>
    <CallSection />
   
    </div>
  )
}
