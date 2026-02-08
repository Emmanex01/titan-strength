'use client'
import React, { useState } from 'react'
import { Button } from '../ui/button'
import { ArrowBigRight, ArrowUpAZ, ArrowUpRight } from 'lucide-react';

const Subscription = () => {
    const [isAtcive, setIsActive] = useState('month');
    const monthlyPlans = [
        {
            title: 'STARTER MEMBERSHIP',
            image: '',
            amount: 244.99,
            duration: 'MONTH',
            about: 'Perfect for getting started and exploring core features.',
            highlights: [
                'Access to basic features',
                'Email support',
                'Limited usage per month',
                'Cancel anytime'
            ]
        },
        {
            title: 'STANDARD MEMBERSHIP',
            image: '',
            amount: 649.99,
            duration: '3 MONTHS',
            about: 'Best value for consistent users who want more flexibility.',
            highlights: [
                'Access to all core features',
                'Priority email support',
                'Increased monthly usage limits',
                'Exclusive member updates',
                'Save more compared to monthly plan'
            ]
        },
        {
            title: 'PREMIUM MEMBERSHIP',
            image: '',
            amount: 1199.99,
            duration: '6 MONTHS',
            about: 'Designed for power users who want maximum value and perks.',
            highlights: [
                'Unlimited access to all features',
                'Priority support (email & chat)',
                'Early access to new features',
                'Dedicated account assistance',
                'Best overall savings'
            ]
        }
    ];

  return (
    <div className='text-center'>
        <div className='-space-y-3 my-3'>
            <h2 className='text-5xl font-medium'>JOIN THE WAY THAT</h2>
            <h3 className='text-5xl font-extrabold'>FEELS RIGHT FOR YOU</h3>
        </div>
        <div className='mb-4 -space-y-1'>
             <p className='font-medium text-gray-500'>Choose a plan that fits your pace -</p>
             <p className='font-medium text-gray-500'>Whether you are just starting out or going all in</p>
        </div>
        <p className='font-medium text-gray-500'>No hiding fees. No long-term lock-ins</p>
        <div className='flex justify-center my-10'>
            <div className='flex gap-1 p-2 bg-gray-300 rounded-full'>
                <Button variant={isAtcive == 'month' ? 'default' : 'secondary'} onClick={() => setIsActive('month')}  className='rounded-full'>
                    PAY MONTHLY
                </Button>
                <Button variant={isAtcive == 'year' ? 'default' : 'secondary'} onClick={() => setIsActive('year')} className='rounded-full'>
                    PAY YEARLY
                </Button>
                <Button variant={isAtcive == 'free' ? 'default' : 'secondary'} onClick={() => setIsActive('free')} className='rounded-full'>
                    2 MONTHS FREE
                </Button>
            </div>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 text-start'>
           {
             monthlyPlans.map((plan, index) => (
                <div key={index} className='p-4 bg-gray-300 flex flex-col gap-5'>
                    <h3>{plan.title}</h3>
                    <p> <span className='text-5xl font-semibold'>{plan.amount}</span> / {plan.duration}</p>
                    <p>{plan.about}</p>
                    <div className='flex'>
                        <Button className='flex-1'> BOOK A MEMBERSHIP</Button>
                        <span className='flex justify-center items-center bg-gray-200 rounded-full'>
                            <ArrowUpRight/>
                        </span>
                    </div>
                    <div>
                        {
                            plan.highlights.map((highlight, index) => (
                                <p key={index} className=''>{highlight}</p>
                            ))
                        }
                    </div>
                </div>
             ))
           }
        </div>

    </div>
  )
}

export default Subscription
