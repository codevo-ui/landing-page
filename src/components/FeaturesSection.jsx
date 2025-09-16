// src/components/FeaturesSection.jsx
import React from "react";
import { Cpu, BarChart2, Search, Shield, CheckCircle } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Cpu,
      title: "AI Automation",
      description:
        "Automate your processes with cutting-edge AI models trained to deliver results.",
      color: "text-indigo-500",
    },
    {
      icon: BarChart2,
      title: "Analytics",
      description:
        "Turn raw data into insights with easy-to-understand visual dashboards.",
      color: "text-purple-500",
    },
    {
      icon: Search,
      title: "Smart Search",
      description:
        "Find what you need instantly with our AI-powered semantic search engine.",
      color: "text-pink-500",
    },
    {
      icon: Shield,
      title: "Security",
      description:
        "We prioritize security to keep your business and data fully protected.",
      color: "text-green-500",
    },
  ];

  return (
    <>
      {/* 🔹 Powerful Features Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Powerful Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
              >
                <feature.icon
                  className={`w-10 h-10 mx-auto mb-4 ${feature.color}`}
                />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔹 Imagine COD Without RTO Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold leading-snug mb-4">
              Imagine COD <span className="text-blue-600">Without RTO.</span>
            </h2>
            <p className="text-gray-600 mb-6">
              Indian customers love COD — Scalysis lets you accept every order
              without fear, then smartly selects only the best ones to ship,
              protecting your ad spend and maximizing profit.
            </p>

            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <CheckCircle className="text-blue-600 w-5 h-5 mt-1" />
                <span className="text-gray-700">
                  Build a 10x Wider Customer Base, Higher Repeats
                </span>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="text-blue-600 w-5 h-5 mt-1" />
                <span className="text-gray-700">Protect 100% of Revenue</span>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="text-blue-600 w-5 h-5 mt-1" />
                <span className="text-gray-700">No Overblocking, Lean Profits</span>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="text-blue-600 w-5 h-5 mt-1" />
                <span className="text-gray-700">
                  Smart Order Filtering – High-quality audience filtering to
                  reduce RTO
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Mock Payment Box */}
          <div className="bg-gray-50 border rounded-xl shadow p-6 text-center">
            <p className="text-gray-700 mb-4">
              They see exactly this when choosing COD at checkout:
            </p>
            <div className="border rounded-lg bg-white py-8 px-4 shadow">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                React in Cash on Delivery (COD)
              </button>
              <p className="text-gray-500 mt-2 text-sm">
                Cancel option available
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FeaturesSection;
