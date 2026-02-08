import React from 'react'

const Howitwork = () => {
    const steps = [
        {
            num: 1,
            title: "Book a Free Intro Sesseion",
            description: "Lets talk. We'll sit down with you, understand your goals, and answer any questions you have - no pressure "
        },
        {
            num: 2,
            title: "Get a Personal Fitness Check",
            description: "We'll assess where your body is right now - flexibility, strength, stamina - and note what needs focus"
        },
        {
            num: 3,
            title: "Start with a Plan Made for You",
            description: " Based on your lifestyle, time and goals - we'll create a personalised plan that fits into your life. not the other way around. "
        },
        {
            num: 4,
            title: "Train with the Right Support",
            description: "Join guided sessions with expert coaches who adjust, explain, and motivate - all at your pace"
        },
        {
            num: 5,
            title: "Track Progress $ Stay Consistent",
            description: "See your progress over time, fine-tune your plan, and tay inspired with check-ins support, and real wins - big and small."
        }
    ]
  return (
    <div className='text-center mb-16'>
        <h3 className='font-semibold'>How it works</h3>
        <div className='-space-y-3 my-3'>
            <h2 className='text-5xl font-medium'>GETTING STARTED IS SIMPLE</h2>
            <h3 className='text-5xl font-extrabold'>STAYING ON TRACK IS EASIER</h3>
        </div>
        <p className='font-medium text-gray-500'>At TitanStrength, we make your fitness journey feel natural - one small, confident step at a time.</p>
        <div className='flex flex-wrap gap-4 justify-center mt-12'>
            {
                steps.map((step, index) => (
                    <div key={index} className='p-4 flex flex-col gap-8 text-start shadow shadow-gray-400 border rounded-2xl w-full sm:w-2/5 md:w-1/4'>
                        <p className='text-5xl font-medium'>0{step.num}</p>
                        <h3 className='text-xl'>{step.title}</h3>
                        <p>{step.description}</p>
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default Howitwork
