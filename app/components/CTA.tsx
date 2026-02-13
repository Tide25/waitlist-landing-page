'use client'
import React, { useState } from 'react'
import { boldFont } from '../font'

function CTA() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const faqs = [
    {
      q: "Will this be live or pre-recorded?",
      a: "This is a live virtual training, You'll be able to listen in real time and gain insights directly from the speakers."
    },
    {
      q: "Will there be a replay available",
      a: "Yes."
    },
    {
      q: "Is this webinar really free?",
      a: "Yes"
    }
  ]

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <section className="py-24 px-6 bg-white text-black font-dm-sans">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          <div className="flex-1 flex flex-col items-start">
            <h2 className={`${boldFont.className} text-3xl md:text-4xl font-bold mb-4`}>
              Reserve Your Free Seat
            </h2>

            <p className="text-gray-800 text-lg mb-8 w-[60%]">
              Due to the interactive nature of our virtual trainings, seats are strictly limited. Join us for the career-defining session.
            </p>

            <div className="w-[70%] flex items-center gap-3 bg-white rounded-full shadow-lg p-2 border border-gray-200 mt-[30px]">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-3 bg-transparent outline-none text-gray-800 placeholder:text-gray-400"
              />
              <button className="bg-brand hover:bg-brand/90 text-black p-4 rounded-full transition-all duration-300 hover:scale-105 flex items-center justify-center">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-6 w-6 text-white" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M14 5l7 7m0 0l-7 7m7-7H3" 
                  />
                </svg>
              </button>
            </div>
          </div>



          <div className="flex-1">
            <h2 className={`${boldFont.className} text-3xl md:text-4xl font-bold mb-8`}>
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div 
                  key={i} 
                  className="bg-white rounded-2xl border border-gray-200 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(i)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="font-semibold text-lg text-black pr-4">
                      {faq.q}
                    </h3>
                    <svg
                      className={`w-6 h-6 text-gray-400 transition-transform duration-300 flex-shrink-0 ${
                        openFaq === i ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openFaq === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="px-6 pb-6 text-gray-600 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default CTA;