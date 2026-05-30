import React from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/home/HeroSection'

const Home = () => {
  return (
    <div className='w-full min-h-screen bg-brand-light'>
        <Navbar />
        <HeroSection />
    </div>
  )
}

export default Home