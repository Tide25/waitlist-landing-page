import React from 'react'
import { boldFont } from '../font'

function Stats() {
    return (
        <section className="py-20 bg-white text-gray-700">
            <div className="max-w-6xl mx-auto lg:flex-row flex-col flex items-center justify-center gap-[50px] text-center gap-12 px-6">
                <div>
                    <h3 className={`${boldFont.className} text-gray-500 text-5xl font-bold`}>2,000+</h3>
                    <p className="mt-2 text-gray-500 font-dm-sans">
                        Property Managers Trained
                    </p>
                </div>
                <div className='lg:block hidden h-[80px] w-[2px] bg-gray-300'></div>
                <div>
                    <h3 className={`${boldFont.className} text-gray-500 text-5xl font-bold`}>100%</h3>
                    <p className="mt-2 text-gray-500 font-dm-sans">
                        Actionable Frameworks
                    </p>
                </div>
                <div className='lg:block hidden h-[80px] w-[2px] bg-gray-300'></div>
                <div>
                    <h3 className={`${boldFont.className} text-gray-500 text-5xl font-bold`}>3</h3>
                    <p className="mt-2 text-gray-500 font-dm-sans">
                        Expert Speakers
                    </p>
                </div>
                <div className='lg:block hidden h-[80px] w-[2px] bg-gray-300'></div>
                <div>
                    <h3 className={`${boldFont.className} text-gray-500 text-5xl font-bold`}>30 Days</h3>
                    <p className="mt-2 text-gray-500 font-dm-sans">
                        Execution Timeline
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Stats