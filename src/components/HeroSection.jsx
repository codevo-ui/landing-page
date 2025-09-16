// src/components/HeroSection.jsx
import React from "react";

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-r from-indigo-600 to-purple-500 text-white py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Smart AI Solutions <br />
          <span className="font-light">Built for Your Business</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-indigo-100 max-w-2xl mx-auto mb-8">
          Empower your workflow with AI-driven insights and tools that help you
          grow faster and smarter.
        </p>

        {/* Call to Action */}
        <div className="flex justify-center gap-4">
          <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-medium shadow hover:bg-gray-100 transition">
            Get Started
          </button>
          <button className="border border-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-indigo-600 transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

