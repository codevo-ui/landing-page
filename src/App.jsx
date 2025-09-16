// src/App.jsx
import React from "react";

import HomePage  from "./components/HomePage.jsx";
import HeroSection from "./components/HeroSection.jsx";
import FeaturesSection from "./components/FeaturesSection.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="flex flex-col min-h-screen">

{/* HomePage */}
      <HomePage/>


   
      <FeaturesSection />
      {/* Hero Section */}
      <HeroSection />

   

      {/* Main Content (Optional Placeholder) */}
      <div className="flex-grow">
        <h1 className="text-3xl text-center mt-20">
          Welcome to Scalysis Clone
        </h1>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
