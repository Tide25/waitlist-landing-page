import React from 'react'

function Header() {
  return (
    <div className='w-full h-[100px] bg-white py-3'>
        <div className='max-w-[1250px] mx-auto px-10 flex justify-between items-center'>
          <div className='flex items-center gap-2'>
             <img
            src='/Logo.svg'
            alt='logo'
            className='h-[40px] w-[40px]'
            />
            <p className='text-black font-dm-sans font-[1.3rem] font-bold'>Waitlist</p>
          </div>
           
           <button className='bg-[#057E7E] px-4 py-2 text-[.8rem] rounded-lg text-white font-dm-sans'> Register Now </button>
        </div>
    </div>
  )
}

export default Header