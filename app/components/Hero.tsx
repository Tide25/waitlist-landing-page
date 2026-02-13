import React from 'react'
import { boldFont } from '../font'
import {FaArrowAltCircleRight} from 'react-icons/fa'

function Hero() {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-white">

            <p className="uppercase text-brand font-semibold text-[.8rem]">
                Live Virtual Training
            </p>

            <h1 className={`${boldFont.className} text-3xl md:text-4xl font-bold max-w-4xl mt-6 leading-tight text-black w-[60%]`}>
                Property Managers: Add 5 New Units To Your Portfolio In The  <span className='text-brand'>Next 30 Days</span> 
            </h1>

            <p className="mt-6 text-gray-600 max-w-2xl text-md font-dm-sans">
                An exclusive virtual training for property managers and landlords who are tired of manual rent chasing and ready for professional scale.
            </p>

            <div className="mt-8 flex gap-4 items-center">
                <button className="bg-brand flex items-center font-light px-6 py-3 rounded-xl text-[.8rem] font-semibold transition">
                    Get Early Access
                    <FaArrowAltCircleRight className='ml-2' />
                </button>
            </div>

            <p className="mt-4 text-[.7rem] text-gray-500">
                Limited seats • Free registration
            </p>

            <img
            src='/hero-image.png'
            className='w-full h-[600px] object-cover border mt-10'
            />
        </section>
    )
}

export default Hero