import React from 'react'
import ComingSoon from "../../public/images/ComingSoon.json";
import Lottie from "lottie-react";
const Resources = () => {
  return (
    <div className='w-full'>  
    <div className='px-10 pt-20 md:py-40  md:w-1/2 mx-auto -z-30'>
       <Lottie animationData={ComingSoon} loop={true} className='-z-50' style={{zIndex:-50}}/>
       <div className=' -z-30  absolute right-0 w-[30%] h-[100%] flex-shrink-0 rounded-3xl filter blur-3xl bg-teal-gradient' />
    </div>
    
    </div>
  )
}

export default Resources
