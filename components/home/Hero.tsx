import Link from 'next/link'
import React from 'react'
import { Button } from '../ui/button'
import Image from 'next/image'

const Hero = () => {
  return (
    <div className='h-screen grid grid-cols-1 md:grid-cols-2'>
      <div className=' text-center flex flex-col gap-8 justify-center px-4 md:items-start md:text-left'>
        <div>
           <p className='text-2xl font-bold'>
                Welcome to <span className='text-blue-500'>Titan Strength</span>
            </p>
            <h1 className='text-2xl font-extrabold md:text-5xl md:text-left'>
                <span className='text-blue-700'>Your Journey</span> to peak physical performance starts here.  
            </h1> 
        </div>
        
        <p className='my-4'>
            Whether you're taking your first step or smashing a new personal best, our friendly trainers and welcoming community are here for you. Join a supportive environment that feels like family.
        </p>

        <Link href="/signup">
            <Button className='bg-blue-600 text-white  rounded-md hover:bg-blue-700 transition'>
                Join Now
            </Button>
        </Link>
      </div>
      <div className='h-full w-full flex items-center justify-center p-4'>
        <div className='relative h-80 w-full'>
          <Image
            src="/Gymperson.png"
            alt="Hero Image"
              fill
              className="w-full h-full object-cover"
          />
        </div>
        
      </div>
    </div>
  )
}

export default Hero
