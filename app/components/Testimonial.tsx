import React from 'react'
import { boldFont } from '../font'
import Image from 'next/image'

function Testimonial() {
    return (
        <section className="font-dm-sans py-24 px-6 text-center bg-[#184550]">
            <div className="mt-12 max-w-3xl mx-auto relative">
                <div className="relative backdrop-blur-xl bg-white/10 border border-white/20 p-10 rounded-2xl shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl pointer-events-none"></div>
                    <h2 className={`${boldFont.className} text-3xl md:text-4xl font-bold mb-12`}>
                        Testimonials
                    </h2>
                    <div className="relative z-10">
                        <div className="flex justify-center mb-6">
                            <Image
                                src="/prosper.png"
                                alt="Prosper"
                                width={100}
                                height={100}
                                className="rounded-full object-cover w-[100px] h-[100px] shadow-lg"
                            />
                        </div>

                        <h3 className="text-2xl font-bold mb-1">Prosper</h3>

                        <p className="text-gray-300 mb-4">CEO, Waitlist Ltd</p>

                        <div className="flex justify-center gap-1 mb-6">
                            {[...Array(5)].map((_, i) => (
                                <svg
                                    key={i}
                                    className="w-6 h-6 fill-yellow-400"
                                    viewBox="0 0 20 20"
                                >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            ))}
                        </div>

                        <div className="relative">

                            <p className="text-[.9rem] text-white/90 leading-relaxed px-6">
                                &ldquo; This session was designed to give you a clear, actionable system not theory
                                to help you scale in the next 30-60 days.&rdquo;
                            </p>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Testimonial