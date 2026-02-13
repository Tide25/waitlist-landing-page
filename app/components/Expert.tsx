import clsx from 'clsx'
import React from 'react'
import { boldFont } from '../font'
import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa'

function Expert() {
    return (
        <div className='w-full bg-[#F6FDFE]'>
        <section className="w-full max-w-[1250px] mx-auto lg:flex-row flex-col flex items-center justify-center gap-4 py-24 text-center px-6 bg-[#F6FDFE] h-fit">
            <div className='mb-6 w-full lg:w-[60%] flex flex-col items-start justify-start gap-6'>
                
            <h2 className={clsx("text-3xl md:text-4xl text-start w-full lg:w-[60%] font-bold text-brand", boldFont.className)}>
                Learn From The Best In The Industry
            </h2>

            <p className="text-start text-gray-600 max-w-2xl font-dm-sans w-full lg:w-[60%]">
                Proven strategies from professionals who have done the work.
            </p>

            <div className="max-w-xl rounded-2xl">
                <h3 className="text-[1.1rem] text-start font-dm-sans text-black font-bold">
                    Daniel Rodriguez
                </h3>

                    <p className="text-gray-500 text-start">
                        CEO, Growth Management Co.
                    </p>

                    <div className='relative w-full lg:w-[60%]'>
                        <FaQuoteLeft size={20} className='text-brand absolute top-0 left-0'/>
                        <p className="mt-4 text-gray-600 text-start font-dm-sans py-[20px] px-[30px]">
                            Scaled a property business from 0 to 120 units in under 18 months through strategic systems. No fluff. Just the raw blueprint.
                        </p>
                        <FaQuoteRight size={20} className='text-brand absolute bottom-0 right-0'/>
                    </div>
                </div>
            </div>
            <img 
            className='w-full lg:w-[50%] h-[500px] object-contain'
            src='/side-image.png'
            alt='expert image'
            />
        </section>
        </div>
    )
}

export default Expert