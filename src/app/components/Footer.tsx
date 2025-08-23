"use client";
import React from "react";
import { FaFacebookF, FaYoutube, FaLinkedinIn, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-32 relative overflow-hidden">
      {/* Apply 65px padding on left and right */}
      <div className="px-[200px] flex flex-col md:flex-row justify-between items-start gap-12">
        {/* Left Content Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full">
          {/* Column 1 */}
          <div className="space-y-4">
            <h3 className="text-gray-400 font-semibold text-[28px] mb-4 uppercase">Company</h3>
            <p className="hover:text-gray-300 cursor-pointer text-[25px]">About us</p>
            <p className="hover:text-gray-300 cursor-pointer text-[25px]">About Founder</p>
            <p className="hover:text-gray-300 cursor-pointer text-[25px]">Contact us</p>
            <p className="hover:text-gray-300 cursor-pointer text-[25px]">Team</p>
            <p className="hover:text-gray-300 cursor-pointer text-[25px]">Locations</p>
          </div>

          {/* Column 2 */}
          <div className="space-y-4">
            <h3 className="text-gray-400 font-semibold text-[28px] mb-4 uppercase">Support</h3>
            <p className="hover:text-gray-300 cursor-pointer text-[25px]">FAQ</p>
            <p className="hover:text-gray-300 cursor-pointer text-[25px]">Terms & Conditions</p>
            <p className="hover:text-gray-300 cursor-pointer text-[25px]">Careers</p>
            <p className="hover:text-gray-300 cursor-pointer text-[25px]">Solutions</p>
            <p className="hover:text-gray-300 cursor-pointer text-[25px]">Our Process</p>
          </div>

          {/* Column 3 */}
          <div className="space-y-4">
            <h3 className="text-gray-400 font-semibold text-[28px] mb-4 uppercase">Get In Touch</h3>
            <p className="max-w-[16rem] text-[23px] text-gray-300 leading-snug">
              Taking seamless key performance indicators offline to maximise the long tail.
            </p>
            <div className="flex space-x-5 pt-6">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <FaFacebookF className="w-12 h-12 p-2 rounded-full bg-blue-600 hover:opacity-80" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                <FaYoutube className="w-12 h-12 p-2 rounded-full bg-red-600 hover:opacity-80" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn className="w-12 h-12 p-2 rounded-full bg-blue-500 hover:opacity-80" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <FaTwitter className="w-12 h-12 p-2 rounded-full bg-sky-400 hover:opacity-80" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Side Animation */}
        <div className="flex justify-center items-center md:w-[40%]">
          <svg
            className="w-96 h-96"
            viewBox="0 0 500 500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="circuitGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00F5A0" />
                <stop offset="100%" stopColor="#0E4DFB" />
              </linearGradient>
            </defs>
            <path
              d="M50 250 H450 M250 50 V450"
              stroke="url(#circuitGradient)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="400"
              strokeDashoffset="400"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="400"
                to="0"
                dur="3s"
                repeatCount="indefinite"
              />
            </path>
            <circle cx="50" cy="250" r="8" fill="#00F5A0" />
            <circle cx="450" cy="250" r="8" fill="#0E4DFB" />
            <circle cx="250" cy="50" r="8" fill="#00F5A0" />
            <circle cx="250" cy="450" r="8" fill="#0E4DFB" />
          </svg>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
