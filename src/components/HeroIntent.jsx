// src/components/HeroIntent.jsx

import React from "react";

export default function HeroIntent() {
  return (
    <section className="bg-white pt-20 pb-12 md:pb-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        {/* Text Side */}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Custom-Built Intent AI for D2C Brands.
          </h1>
          <p className="text-lg md:text-xl text-gray-700">
            Scalysis’s <span className="font-bold">89% accuracy</span> beats your calling team — <span className="font-bold">10× more precise</span>. AI-Powered. Ditch the point solutions.
          </p>
          <div className="mt-8 flex space-x-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition">
              Get Started
            </button>
            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-50 transition">
              Book a Demo
            </button>
          </div>
        </div>

        {/* Image Side */}
        <div className="hidden md:flex justify-center">
          {/* Replace with your actual hero image */}
          <img
            src="/path/to/hero-image.png"
            alt="Hero Illustration"
            className="w-full max-w-md object-contain"
          />
        </div>
      </div>
    </section>
  );
}