import React from 'react'

const Card = (Role) => {
  
  return (
    
    <div>
    <div className={`font-[Helvetica] ${Role.color} w-56 h-80 rounded-xl flex flex-wrap relative m-3`}>
      <div className={`${Role.color} w-full h-12 rounded-t-xl flex pr-5 pl-6 pt-4`}>
      <h5 className='w-full h-10 text-sm rounded-xl font-medium'>{Role.price}$/hr</h5>
      <i class="ri-bookmark-line text-xl"></i>
      </div>
      <div className='text-2xl flex absolute top-20 left-6'>
        <h1 className='font-[Helvetica]'>{Role.user}</h1>
      </div>
      <div className='flex text-2xl border-3 rounded-[50%] w-1 h-1 absolute top-55 left-24'></div>
      <div className='flex text-2xl border-3 border-gray-400 rounded-[50%] w-1 h-1 absolute top-55 left-26'></div>
      <div className='flex text-2xl border-3 border-gray-400 rounded-[50%] w-1 h-1 absolute top-55 left-28'></div>
      <div className='flex text-2xl border-3 border-gray-400 rounded-[50%] w-1 h-1 absolute top-55 left-30'></div>
    <div className='flex relative'><i className="ri-arrow-right-line absolute top-45 right-5"></i></div>
    <div className='pt-2 pl-10 w-60 mt-49 h-19 rounded-b-xl bg-emerald-100'>
      <h2 className='text-xs w-30 pl-6 pt-2.5 '>{Role.user}</h2>
    </div>
      <img className='h-7 absolute top-66 left-5' src={Role.src} />
      <h1 className='text-xs absolute w-11 h-7 top-66 right-3 border-6 rounded-4xl text-center border-black bg-black text-white'>view</h1>
    </div>
    </div>
  )
}

export default Card
