import React from 'react'
import 'remixicon/fonts/remixicon.css'
import HeroSection from './HeroSection'
import ArrowSection from './ArrowSection'


const LeftContent = () => {
    return (

        <div className='h-full flex flex-col justify-between w-1/3' >
            <HeroSection />
           <ArrowSection />
        </div>


    )
}

export default LeftContent