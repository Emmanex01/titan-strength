import Hero from '@/components/home/Hero'
import Whychoose from '@/components/home/Whychoose'
import Navbar from '@/components/shared/Navbar'
import React from 'react'

const Home = () => {
  return (
    <div className='h-screen px-10'>
      <Navbar/>
      <Hero/>
      <Whychoose/>
    </div>
  )
}

export default Home
