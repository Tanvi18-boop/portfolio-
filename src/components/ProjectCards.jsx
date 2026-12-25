import React from 'react'

const ProjectCards = ({title, description, image, tech}) => {
  return (
    <div className='bg-dark-300 rounded-2xl overflow-hidden hover:translate-y-2 transition duration-300 cursor-pointer
    flex flex-col h-full'>
      {image ? (
      <img 
      src={image} 
      alt={title} 
      className='w-full h-56 object-contain bg-dark-400 p-2' />
      ):(
      <div className='w-full h-56 bg-dark-400 p-4 flex items-center justify-center'>
        <div className='w-full h-full rounded-xl border border-pink/20 bg-dark-300/60
        flex flex-col items-center justify-center gap-2 text-center'>
          <span className='text-xs uppercase tracking-widest text-pink/80 font-semibold'>
            Preview coming soon
          </span>
          <span className='text-lg font-bold text-gray-200'>
            {title}
          </span>
        </div>
      </div>
      )}
      <div className='p-6 flex flex-col flex-1'>
        <h3 className='text-xl font-semibold mb-2'>{title}</h3>
        <p className='text-gray-400 mb-4'>{description}</p>
        <div className='flex flex-wrap gap-2 mb-5'>
            {tech.map((item, index)=>(
                <span key={index} className='px-3 py-1 bg-dark-400 border border-pink/20 text-gray-200 rounded-full text-xs font-medium tracking-wide'>
                    {item}
                </span>
            ))}
        </div>
        <div className='flex gap-2 mt-auto'>
            <a href='#' className='flex-1 text-center px-4 py-2 bg-pink rounded-lg font-medium hover:bg-pink-700 transition duration-300'>
                View Demo
            </a>
            <a href='#' className='flex-1 text-center px-4 py-2 border border-pink font-medium rounded-lg hover:bg-pink/20 transition duration-300'>
                Code

            </a>

        </div>
      </div>
    </div>
  )
}

export default ProjectCards
