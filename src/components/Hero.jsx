import React from 'react'
import {motion} from 'framer-motion'
import reactLogo from '../assets/assets/react.svg'

const Hero = () => {
  return (
    <motion.div 
    initial = {{opacity:0, y:50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration: 0.6, ease: 'easeOut'}}
    viewport={{once:true}}
    id = 'home'
    className = 'min-h-screen flex items-center pt-20 pb-16 bg-linear-to-r from-dark-100 via-dark-300 to-dark-100'
    >
      <div className= 'container mx-auto px-6 flex flex-col md:flex-row items-center justify-between'>
        <div className='w-full md:w-1/2 mb-10 md:mb-0'>
          <h1 className='text-4xl md:text-5xl font-bold mb-4 whitespace-nowrap'>
            Hello, I'm <span className='text-pink'>Tanvi Kumbhar</span>
          </h1>
          <h2 className='text-2xl md:text-4xl font-semibold mb-6 typewriter'>
            Full Stack developer 
          </h2>
          <p className='text-lg text-gray-300 mb-8'>
            Web technology enthusiast 
          </p>
          {/* for buttons left side*/}
          <div className='flex space-x-4'>
            <a href='#projects' className='px-6 py-3 bg-pink rounded-lg font-medium hover:bg-purple-700 transition duration-300'>View Work</a>
            <a href='#contact' className='px-6 py-3 border border-pink rounded-lg font-medium hover:bg-purple/20 transition duration-300 '>Contact Me</a>
          </div>
        </div>

        {/* right side image */}
        <div className='md:w-1/2 flex justify-center'>
        {/* for the animation below the image */}
          <div className='relative w-64 h-64 md:w-80 md:h-80'> 
            <div className='absolute inset-0 rounded-full bg-gradient-to-r from-purple to-pink animate-pulse-slow opacity-70'>
              
            </div>
            <motion.img 
            animate={{y:[0, -20, 0]}} 
            transition={{
              duration: 4, 
              repeat: Infinity, 
              repeatType: "loop", 
              ease: "easeInOut"
            }}
            src={reactLogo} 
            alt='React logo' 
            className='w-full h-full object-contain' 
            />
            
          </div>
        </div>

        </div>
      
    </motion.div>
  )
}

export default Hero