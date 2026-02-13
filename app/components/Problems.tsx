import React from 'react'
import { boldFont } from '../font'
import clsx from 'clsx'

function Problems() {
    return (
        <section className="py-24 bg-gray-50 px-6">

            <h2 className={`${boldFont.className} text-brand text-3xl md:text-4xl font-bold text-center max-w-3xl mx-auto`}>
                Most Property Managers Are Stuck Working In Their Business Instead Of On It
            </h2>

            <p className="font-dm-sans text-center text-gray-600 mt-4">
                If any of this sounds like your daily reality, this training was built for you.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16 max-w-6xl mx-auto">

                {[
                    {
                        title: "Stagnation",
                        text: "You're waiting for word-of-mouth to grow your business, but the phone isn’t ringing."
                    },
                    {
                        title: "Growth",
                        text: "You know you have capacity for more units but don’t know how to attract them."
                    },
                    {
                        title: "Differentiation",
                        text: "You meet high-value landlords but struggle to prove you're better than their current manager."
                    },
                    {
                        title: "Authority",
                        text: "You want to be seen as a strategic asset manager, not just a rent collector."
                    }
                ].map((item, i) => (
                    <div key={i} className=" font-dm-sans bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition">

                        <div className={clsx("inline-block p-2 px-2.5 rounded-full font-bold text-xl", item.title === "Stagnation" ? "text-green-600 bg-green-600/20 " : item.title === "Growth" ? "text-pink-600 bg-pink-600/20" : item.title === "Authority" ? "text-yellow-600 bg-yellow-600/20" : "text-blue-600 bg-blue-600/20")}>
                            {String(i + 1).padStart(2, "0")}
                        </div>

                        <h3 className="font-semibold text-xl mt-4 text-black">
                            {item.title}
                        </h3>

                        <p className="text-gray-600 mt-2">
                            {item.text}
                        </p>

                    </div>
                ))}

            </div>
            <button className="bg-brand mx-auto text-white mt-[50px] flex items-center font-light px-6 py-3 rounded-xl text-[.8rem] font-semibold transition">
             Reserve My Seat For Free
            </button>
        </section>
    )
}

export default Problems