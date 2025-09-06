import React from 'react'
import { hero } from '../assets'

const Hero = () => {
  return (
    <section className="bg-blue-100 w-full pt-32 md:pt-32 pb-20 px-6 py-20 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
        
        {/* Left Content */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="font-heading text-5xl md:text-6xl text-blue-900 mb-4">
            Your Gateway to Global Education
          </h1>
          
          <p className="text-gray-700 mb-8 max-w-md">
            We help students secure visas, scholarships, and admissions abroad.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
              Apply Now
            </button>
            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition">
              Free Consultation
            </button>
          </div>
        </div>

        {/* Right Image + Shapes */}
        <div className="flex-1 flex justify-center md:justify-end relative">
          {/* Rotated Square Background (Diamond Shape) */}
          <div className="absolute top-1/2 right-10 w-72 h-72 bg-blue-200 transform -translate-y-1/2 rotate-45 rounded-2xl shadow-lg"></div>

          {/* Image */}
          <img
            src={hero}
            alt="Student holding books"
            className="w-full max-w-md relative z-10 "
          />

          {/* Decorative Circles */}
          <div className="absolute -bottom-10 right-10 w-20 h-20 bg-blue-300 rounded-full opacity-70"></div>
          <div className="absolute -bottom-16 right-32 w-12 h-12 bg-blue-400 rounded-full opacity-60"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
