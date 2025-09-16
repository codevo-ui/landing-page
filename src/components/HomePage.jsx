// src/pages/HomePage.jsx
import React from "react";
import HeroIntent from "../components/HeroIntent"; // 👈 new component
import StatsBanner from "../components/StatsBanner";
import ComparisonSection from "../components/ComparisonSection";
import FeaturesSection from "../components/FeaturesSection";
import {Sparkles}  from "lucide-react";

const logos = [
  "https://dummyimage.com/120x60/000/fff&text=SNPK",
  "https://dummyimage.com/120x60/000/fff&text=DIMPLERY",
  "https://dummyimage.com/120x60/000/fff&text=ASWINI",
  "https://dummyimage.com/120x60/000/fff&text=CLOCKOUT",
  "https://dummyimage.com/120x60/000/fff&text=SNPK2",
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* ✅ Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 shadow-sm">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-600 text-white font-bold w-8 h-8 flex items-center justify-center rounded">
            S
          </div>
          {/* Added Lucide icon before Scalysis */}
          <Sparkles className="w-6 h-6 text-blue-600"/>
          <span className="text-xl font-semibold">Scalysis</span>
        </div>

        <div className="flex items-center space-x-6">
          <a href="#" className="text-gray-600 hover:text-black">
            Blog
          </a>
          <a href="#" className="text-gray-600 hover:text-black">
            One-Click Truth
          </a>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>
      </nav>

      {/* ✅ HeroIntent Section */}
      <HeroIntent />

      {/* ✅ Live AI Call Demo */}
      <section className="w-full bg-white py-20 flex flex-col items-center">
        <div className="bg-white shadow-lg rounded-2xl p-6 max-w-2xl w-full relative">
          <h2 className="text-right text-gray-600 text-sm font-medium mb-4">
            Live AI Call Demo
          </h2>

          {/* Waveform */}
          <div className="flex justify-center mb-6">
            <div className="flex space-x-1">
              {Array.from({ length: 20 }).map((_, i) => (
                <span
                  key={i}
                  className="w-1 bg-blue-600 rounded"
                  style={{
                    height: `${10 + Math.random() * 40}px`,
                    animation: `pulse 1s infinite ease-in-out ${i * 0.05}s`,
                  }}
                ></span>
              ))}
            </div>
          </div>

          {/* Conversation */}
          <div className="space-y-4 text-gray-800">
            <p>
              <span className="font-semibold text-blue-700">AI Assistant: </span>
              "Hello! This is regarding your recent order. Can you confirm your
              delivery address?"
            </p>
            <p>
              <span className="font-semibold text-blue-700">Customer: </span>
              "Yes, it's 123 MG Road, Bangalore. But I might not be available
              tomorrow."
            </p>
            <p>
              <span className="font-semibold text-blue-700">AI Assistant: </span>
              "No problem! When would be a better time for delivery?"
            </p>
          </div>

          {/* Call Link */}
          <div className="mt-6">
            <a
              href="#"
              className="text-blue-600 font-medium flex items-center space-x-2 hover:underline"
            >
              <span>▶</span>
              <span>Hear a real call</span>
            </a>
          </div>
        </div>

        {/* Logo Carousel */}
        <div className="overflow-hidden mt-12 w-full">
          <div className="flex space-x-16 animate-scroll">
            {logos.map((logo, idx) => (
              <img
                key={idx}
                src={logo}
                alt="partner"
                className="h-16 object-contain"
              />
            ))}
            {logos.map((logo, idx) => (
              <img
                key={`dup-${idx}`}
                src={logo}
                alt="partner"
                className="h-16 object-contain"
              />
            ))}
          </div>
        </div>

        {/* Tailwind keyframes */}
        <style>{`
          @keyframes pulse {
            0%, 100% { transform: scaleY(0.4); }
            50% { transform: scaleY(1); }
          }
          .animate-scroll {
            animation: scroll 20s linear infinite;
          }
          @keyframes scroll {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* ✅ Stats Banner */}
      <StatsBanner />

      {/* ✅ Comparison Section */}
      <ComparisonSection />

      {/* ✅ Features Section */}
      <FeaturesSection />
    </div>
  );
}
