import React from "react";
import { FaTwitter, FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Left Section */}
        <div>
          <h2 className="flex items-center text-xl font-bold text-white mb-4">
            <span className="bg-blue-600 p-2 rounded-full mr-2">📞</span>
            Scalysis
          </h2>
          <p className="text-sm mb-4">
            The AI calling platform that talks to every COD customer, confirms
            intent, and reduces RTO before it happens. Built by founders, for
            founders.
          </p>

          <div className="bg-gray-800 p-4 rounded-lg text-sm italic">
            "RTO was killing my ₹6Cr business. So I built the AI caller I wished
            existed."
            <br />
            <span className="font-bold">— Scalysis Founder</span>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-white">
              <FaTwitter size={20} />
            </a>
            <a href="#" className="hover:text-white">
              <FaLinkedin size={20} />
            </a>
            <a href="#" className="hover:text-white">
              <FaInstagram size={20} />
            </a>
            <a href="mailto:info@scalysis.com" className="hover:text-white">
              <FaEnvelope size={20} />
            </a>
          </div>
        </div>

        {/* Product Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Product</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Blog</a></li>
            <li><a href="#" className="hover:text-white">One-Click Truth</a></li>
            <li><a href="#" className="hover:text-white">Features</a></li>
            <li><a href="#" className="hover:text-white">Pricing</a></li>
          </ul>
        </div>

        {/* Legal Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Legal</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white">Privacy & Data Protection</a></li>
            <li><a href="#" className="hover:text-white">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white">Cookie Policy</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center mt-10 border-t border-gray-700 pt-6 text-sm text-gray-400">
        © 2024 Scalysis. All rights reserved. <br />
        Made with ❤️ for Indian D2C brands
      </div>
    </footer>
  );
};

export default Footer;

