import React from "react";

export default function StatsBanner() {
  return (
    <section className="bg-blue-600 text-white py-12 flex justify-center items-center">
      <div className="text-center px-6">
        <p className="text-5xl font-bold mb-2">42%</p>
        <p className="text-lg max-w-xl mx-auto">
          average <span className="font-semibold">increase</span> in new
          customer revenue{" "}
          <span className="font-semibold">90 days after signing up</span> with
          Scalysis
        </p>
      </div>
    </section>
  );
}