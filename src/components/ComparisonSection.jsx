import React from "react";

export default function ComparisonSection() {
  return (
    <section className="bg-white py-16 px-6">
      <h2 className="text-center text-2xl md:text-3xl font-bold mb-12">
        "Vague Tagging" vs{" "}
        <span className="text-blue-600">Scalysis AI</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Left Card - Vague Tagging */}
        <div className="bg-white border rounded-2xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <span className="bg-red-100 text-red-600 px-3 py-1 text-sm rounded-full">
              High, Low, Medium Tags
            </span>
          </div>

          <ul className="space-y-4 text-gray-700">
            <li className="flex items-start space-x-2">
              <span className="text-red-500 text-lg">●</span>
              <span>
                <strong>65% Accuracy</strong> on every order
              </span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-red-500 text-lg">●</span>
              <span>
                Vague labels: <strong>High / Medium / Low</strong>
              </span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-red-500 text-lg">●</span>
              <span>
                <strong>Over-blocking</strong> → lost revenue
              </span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-red-500 text-lg">●</span>
              <span>
                <strong>No learning</strong> or personalization
              </span>
            </li>
          </ul>

          <div className="mt-6">
            <span className="bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm font-semibold">
              ~50-60% accuracy
            </span>
          </div>
        </div>

        {/* Right Card - Scalysis AI */}
        <div className="bg-white border rounded-2xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <span className="bg-blue-100 text-blue-600 px-3 py-1 text-sm rounded-full">
              Scalysis
            </span>
          </div>

          <ul className="space-y-4 text-gray-700">
            <li className="flex items-start space-x-2">
              <span className="text-green-500 text-lg">●</span>
              <span>
                <strong>Targeted 90%+ Accuracy</strong>, per-order decisions
              </span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-green-500 text-lg">●</span>
              <span>
                Trained on <strong>your brand&apos;s real</strong> order data
              </span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-green-500 text-lg">●</span>
              <span>
                <strong>Smart filtering</strong> that protects profit
              </span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-green-500 text-lg">●</span>
              <span>
                Learns from <strong>your D2C delivery trends and data</strong>
              </span>
            </li>
          </ul>

          <div className="mt-6">
            <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg text-sm font-semibold">
              90%+ precision where it matters
            </span>
          </div>
        </div>
      </div>

      {/* Footer note */}
      <p className="text-center text-gray-600 mt-12 max-w-3xl mx-auto">
        Modern D2C brands don&apos;t rely on guesses or blunt scoring. <br />
        In 2025, RTO is handled with{" "}
        <span className="font-semibold text-blue-600">precision AI</span> — trained on your data, optimized for your profit.
      </p>
    </section>
  );
}