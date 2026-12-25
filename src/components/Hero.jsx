import React from 'react'
import { motion } from 'framer-motion'
import heroOrb from '../assets/hero_orb.jpg'

const Hero = () => {
  return (
    <section
      id = 'home'
      className='min-h-screen flex items-center pt-20 pb-16'
    >
      <div className= 'container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12'>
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
            <a href='#projects' className='px-6 py-3 bg-pink rounded-lg font-medium hover:bg-purple-700 
            transition duration-300'>View Work</a>
            <a href='#contact' className='px-6 py-3 border border-pink rounded-lg font-medium 
            hover:bg-purple/20 transition duration-300 '>Contact Me</a>
          </div>
        </div>

        {/* right side image */}
        <div className='md:w-1/2 flex justify-center'>
        {/* for the animation below the image */}
          {/* <div className='relative w-64 h-64 md:w-80 md:h-80'> 
            <div className='absolute inset-8 bg-purple-600/30 rounded-full blur-3xl animate-pulse' /> */}
            <motion.div
              className='relative flex items-center justify-center w-72 h-72 md:w-96 md:h-96 mix-blend-screen'
              animate={{
                y: [0, -14, 0],
                scale: [1, 1.05, 1],
                rotate: [0, 3, -3, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity, 
                ease: 'easeInOut',
              }}
              whileHover={{scale: 1.12, rotate:6}}
            >
            <div className='absolute inset-8 bg-purple-600/30 rounded-full blur-3xl animate-pulse' />
            <img
              src={heroOrb} 
              alt='Glowing Purple Energy Orb' 
              className='relative w-full h-full object-contain rounded-full cursor-pointer' 
            />
            
          </motion.div>
        </div>

      </div> 
    </section>
  )
}

export default Hero
