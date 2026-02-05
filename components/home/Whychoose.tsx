import { CheckCheckIcon, CheckCircle } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const Whychoose = () => {
    const reasons = [
        {   title: "Expert Trainers",
            description: "Our certified trainers are dedicated to helping you achieve your fitness goals with personalized workout plans and guidance."
        },
        {   title: "State-of-the-Art Facilities",
            description: "We offer top-notch equipment and a clean, welcoming environment to ensure you have the best workout experience."
        },  
        {   title: "Community Support",
            description: "Join a supportive community of fitness enthusiasts who motivate and inspire each other to reach new heights."
        }, 
        {   title: "Flexible Memberships",
            description: "We offer a variety of membership options to fit your lifestyle and budget, making it easy to commit to your fitness journey."
        },  
        {   title: "Results-Driven Approach",
            description: "Our focus is on helping you see real results, whether you're looking to lose weight, build muscle, or improve overall health."
        }         
    ]
  return (
    <div className='h-screen grid grid-cols-1 md:grid-cols-2 mt-10'>
      <div className='p-10'>
        <h2 className='text-5xl font-bold mb-10'>Why Choose Titan Strength?</h2>
        <ul className='flex flex-col gap-4 pr-16'>
            {
                reasons.map((reason, index) => (
                    <li key={index} className='flex gap-4'>
                        <div>
                            <span className='flex justify-center items-center bg-red-400 p-2 rounded-full'>
                                <CheckCircle/>
                            </span>
                            
                        </div>
                        <div className='flex flex-col justify-start gap-4'>
                            <h3 className='text-2xl font-medium'>{reason.title}</h3>
                            <p>{reason.description}</p>
                        </div>
                    </li>
                ))
            }
        </ul>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4 p-10 bg-black'>
        <div className='grid grid-cols-1 gridr'>
            <Image 
                src="/equipment1.jpg" 
                alt="Why Choose Titan Strength" 
                width={800} 
                height={800}
                className='rounded-4xl'
            />
            <Image 
                src="/equipment1.jpg" 
                alt="Why Choose Titan Strength" 
                width={500} 
                height={500}
                className='rounded-4xl'
            />

            <Image 
                src="/Gymbro.jpg" 
                alt="Why Choose Titan Strength" 
                width={500} 
                height={500}
                className='rounded-4xl'
            />
        </div>
        
        <Image 
            src="/equipment2.jpg" 
            alt="Why Choose Titan Strength" 
            width={500} 
            height={500}
            className='rounded-4xl'
        />
        <Image 
            src="/Gymbro.jpg" 
            alt="Why Choose Titan Strength" 
            width={500} 
            height={500}
            className='rounded-4xl'
        />
      </div>
    </div>
  )
}

export default Whychoose
