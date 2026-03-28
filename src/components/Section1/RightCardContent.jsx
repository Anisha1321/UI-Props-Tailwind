import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
        <h1 className='bg-white text-xl font-semibold h-12 w-12 rounded-full flex items-center justify-center'>{props.id+1}</h1>
        <div>
            <p className='text-xl leading-relaxed text-white mb-14'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt assumenda iure fugit quibusdam non voluptatum adipisci ducimus vitae facilis maiores.</p>
            <div className='flex justify-between '>
                <button className='bg-blue-600 text-white font-medium px-8 py-2 rounded-full'>
                    {props.tag}
                </button>
                <button className='bg-blue-600 text-white font-medium px-3 py-2 rounded-full'>
                    <i class="ri-arrow-right-line"></i>
                </button>
            </div>
        </div>
    </div>
  )
}

export default RightCardContent