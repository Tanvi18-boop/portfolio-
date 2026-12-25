import React from 'react'
import { motion } from 'framer-motion'
import myImage from '../assets/IMG_1457.JPG';
import { aboutInfo } from '../assets/assets/assets'

const About = () => {
  return (
    <motion.div
    initial = {{opacity:0, y:50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration: 0.6, ease: 'easeOut'}}
    viewport={{once:true}}
    id='about'
    className='py-20 bg-dark-200'
    >
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl font-bold text-center mb-4'>About 
          <span className='text-pink'>Me</span>
        </h2>
        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Get to know about my Interests</p>
        {/* left side */}
        <div className='flex flex-col md:flex-row items-center gap-12'>
          <div className='md:w-1/2 rounded-2xl overflow-hidden'>
            <motion.img
              initial={{opacity:0, y:50}}
              whileInView={{opacity:1, y:0}}
              transition={{duration: 0.9, ease: 'easeOut'}}
              viewport={{once: false, amount:0.2}}
              className='w-full h-full object-cover' 
              src={myImage} alt='My Photo' 
            />

          </div>
          {/* right side */}
          <motion.div
          initial={{opacity:0, y:50}}
          whileInView={{opacity:1, y:0}}
          transition={{duration: 0.9, ease: 'easeOut'}}
          viewport={{once: false, amount:0.2}}
          className='md:w-1/2'
          >
            <div className='rounded-2xl p-8'>
              <h3 className='text-2xl font-semibold mb-6'>My Background</h3>
              
              <p className="text-gray-300 text-base leading-relaxed mb-6">
                I am a third-year Bachelor of Engineering student pursuing 
                Information Technology at the University of Mumbai. I have 
                a foundation in programming and software development, with 
                experience exploring C, C++, Java, Python, and JavaScript.
                I have also worked with web technologies such as HTML, CSS, 
                React, and Tailwind CSS, along with backend frameworks like 
                Node.js, Express, and Spring Boot.
              </p>

              <p className="text-gray-300 text-base leading-relaxed mb-6">
                Beyond academics, I enjoy exploring the creative side of 
                technology, particularly web design and UI/UX development. 
                I like experimenting with new tools and turning ideas into 
                practical applications. I am currently strengthening my 
                development skills, practising Data Structures and 
                Algorithms, and building projects for my portfolio.
              </p>

              <p className="text-gray-300 text-base leading-relaxed mb-10">
                I value curiosity, consistency, and continuous learning. 
                I look forward to collaborating with others, gaining 
                industry exposure, and challenging myself to grow both 
                technically and creatively.
              </p>



                {/* cards */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                  {
                    aboutInfo.map((data, index) =>(
                      <div key={index} className='bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer'>
                        <div className='text-pink text-4xl mb-4'>
                          <data.icon />
                        </div>
                        <h3 className='text-xl font-semibold mb-3'>{data.title}</h3>
                        <p className='text-gray-400'>{data.description}</p>
                      </div>

                    ))
                  }

                </div>

            </div>


          </motion.div>
        </div>

      </div>
      
    </motion.div>
  )
}

export default About