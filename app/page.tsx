export default function Home() {
  return (
    <main>

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-white">

        <p className="uppercase tracking-[0.3em] text-blue-600 font-semibold">
          Live Virtual Training
        </p>

        <h1 className="text-5xl md:text-6xl font-bold max-w-4xl mt-6 leading-tight">
          Property Managers: Add 5 New Units To Your Portfolio In The Next 30 Days
        </h1>

        <p className="mt-6 text-gray-600 max-w-2xl text-lg">
          An exclusive virtual training for property managers and landlords who are tired of manual rent chasing and ready for professional scale.
        </p>

        <div className="mt-8 flex gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition">
            Reserve My Seat
          </button>

          <button className="border border-gray-300 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-100 transition">
            Get Early Access
          </button>
        </div>

        <p className="mt-4 text-sm text-gray-500">
          Limited seats • Free registration
        </p>

      </section>
      {/* PROBLEMS */}
<section className="py-24 bg-gray-50 px-6">

<h2 className="text-3xl md:text-4xl font-bold text-center max-w-3xl mx-auto">
Most Property Managers Are Stuck Working In Their Business Instead Of On It
</h2>

<p className="text-center text-gray-600 mt-4">
If any of this sounds like your daily reality, this training was built for you.
</p>

<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16 max-w-6xl mx-auto">

{[
  {
    title:"Stagnation",
    text:"You're waiting for word-of-mouth to grow your business, but the phone isn’t ringing."
  },
  {
    title:"Growth",
    text:"You know you have capacity for more units but don’t know how to attract them."
  },
  {
    title:"Differentiation",
    text:"You meet high-value landlords but struggle to prove you're better than their current manager."
  },
  {
    title:"Authority",
    text:"You want to be seen as a strategic asset manager, not just a rent collector."
  }
].map((item, i)=>(
  <div key={i} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition">

    <div className="text-blue-600 font-bold text-xl">
      {String(i+1).padStart(2,"0")}
    </div>

    <h3 className="font-semibold text-xl mt-4">
      {item.title}
    </h3>

    <p className="text-gray-600 mt-2">
      {item.text}
    </p>

  </div>
))}

</div>
</section>
{/* EXPERT */}
<section className="py-24 text-center px-6">

<h2 className="text-3xl md:text-4xl font-bold">
Learn From The Best In The Industry
</h2>

<p className="text-gray-600 mt-4 max-w-2xl mx-auto">
Proven strategies from professionals who have done the work.
</p>

<div className="mt-12 max-w-xl mx-auto bg-gray-50 p-10 rounded-2xl">

<h3 className="text-2xl font-bold">
Daniel Rodriguez
</h3>

<p className="text-gray-500">
CEO, Growth Management Co.
</p>

<p className="mt-4 text-gray-600">
Scaled a property business from 0 to 120 units in under 18 months through strategic systems. No fluff. Just the raw blueprint.
</p>

</div>

</section>
{/* STATS */}
<section className="py-20 bg-blue-600 text-white">

<div className="max-w-6xl mx-auto grid md:grid-cols-3 text-center gap-12 px-6">

  <div>
    <h3 className="text-5xl font-bold">2,000+</h3>
    <p className="mt-2 text-blue-100">
      Property Managers Trained
    </p>
  </div>

  <div>
    <h3 className="text-5xl font-bold">100%</h3>
    <p className="mt-2 text-blue-100">
      Practical Strategies
    </p>
  </div>

  <div>
    <h3 className="text-5xl font-bold">30 Days</h3>
    <p className="mt-2 text-blue-100">
      Proven Growth Timeline
    </p>
  </div>

</div>
</section>
{/* TESTIMONIAL */}
<section className="py-24 px-6 text-center">

<h2 className="text-3xl md:text-4xl font-bold">
What Industry Leaders Are Saying
</h2>

<div className="mt-12 max-w-3xl mx-auto bg-gray-50 p-10 rounded-2xl shadow-sm">

<p className="text-xl text-gray-700 italic">
“This training completely transformed how we attract landlords. 
Within weeks we added multiple high-quality units.”
</p>

<p className="mt-6 font-semibold">
— Sarah Thompson
</p>

<p className="text-gray-500">
Director, UrbanEdge Properties
</p>

</div>

</section>
{/* CTA */}
<section className="py-24 bg-gray-50 text-center px-6">

<h2 className="text-3xl md:text-4xl font-bold">
Reserve Your Seat Today
</h2>

<p className="text-gray-600 mt-4">
Secure your spot before registration closes.
</p>

<div className="mt-8 flex flex-col md:flex-row gap-4 justify-center max-w-xl mx-auto">

<input
  type="email"
  placeholder="Enter your email"
  className="px-6 py-4 rounded-xl border w-full"
/>

<button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition">
  Register Now
</button>

</div>

<p className="text-sm text-gray-500 mt-4">
Free training • Limited seats
</p>

</section>
{/* FAQ */}
<section className="py-24 px-6 max-w-4xl mx-auto">

<h2 className="text-3xl md:text-4xl font-bold text-center">
Frequently Asked Questions
</h2>

<div className="mt-12 space-y-6">

{[
{
q:"Is this really free?",
a:"Yes. This training is completely free but seats are limited."
},
{
q:"Who is this for?",
a:"Property managers, landlords, and real estate professionals ready to scale."
},
{
q:"Will there be a replay?",
a:"Not guaranteed. Live attendees get priority access."
}
].map((faq,i)=>(
<div key={i} className="border rounded-xl p-6">

<h3 className="font-semibold text-lg">
{faq.q}
</h3>

<p className="text-gray-600 mt-2">
{faq.a}
</p>

</div>
))}

</div>

</section>
{/* FOOTER */}
<footer className="bg-gray-900 text-white py-12 text-center">

<h3 className="text-xl font-semibold">
Growth Management Co.
</h3>

<p className="text-gray-400 mt-2">
© {new Date().getFullYear()} All rights reserved.
</p>

</footer>

    </main>
  );
}
