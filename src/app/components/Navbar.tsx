"use client";
import React, { useState } from "react";
import { ChevronDown, Phone, Search, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full h-20 text-white px-6 py-4 flex items-center justify-between">
      {/* Logo */}
      <div className="text-2xl font-bold">Blackcoffer</div>

      {/* Desktop Nav */}
      <div className="hidden md:flex space-x-8">
        <div className="relative group cursor-pointer">
          <div className="flex items-center space-x-1">
            <span>Who we are</span>
            <ChevronDown size={16} />
          </div>
          <div className="absolute hidden group-hover:block bg-white text-black mt-2 rounded shadow-lg w-40">
            <ul className="flex flex-col">
              <li className="px-4 py-2 hover:bg-gray-100">About Us</li>
              <li className="px-4 py-2 hover:bg-gray-100">Team</li>
              <li className="px-4 py-2 hover:bg-gray-100">Vision</li>
            </ul>
          </div>
        </div>

        <div className="relative group cursor-pointer">
          <div className="flex items-center space-x-1">
            <span>What we do</span>
            <ChevronDown size={16} />
          </div>
          <div className="absolute hidden group-hover:block bg-white text-black mt-2 rounded shadow-lg w-40">
            <ul className="flex flex-col">
              <li className="px-4 py-2 hover:bg-gray-100">Services</li>
              <li className="px-4 py-2 hover:bg-gray-100">Solutions</li>
              <li className="px-4 py-2 hover:bg-gray-100">Consulting</li>
            </ul>
          </div>
        </div>

        <div className="relative group cursor-pointer">
          <div className="flex items-center space-x-1">
            <span>Insights</span>
            <ChevronDown size={16} />
          </div>
        </div>

        <div className="relative group cursor-pointer">
          <div className="flex items-center space-x-1">
            <span>Careers</span>
            <ChevronDown size={16} />
          </div>
        </div>
      </div>

      {/* Quick Links Desktop */}
      <div className="hidden md:flex items-center space-x-6">
        <Search className="cursor-pointer" />
        <button className="flex items-center bg-gray-800 px-4 py-2 rounded-lg hover:bg-gray-700">
          <Phone size={16} className="mr-2" />
          Contact Us
        </button>
      </div>

      {/* Hamburger Menu (Mobile) */}
      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-black text-white flex flex-col space-y-4 px-6 py-6 md:hidden z-50">
          <a href="#" className="flex justify-between items-center">
            Who we are <ChevronDown size={16} />
          </a>
          <a href="#" className="flex justify-between items-center">
            What we do <ChevronDown size={16} />
          </a>
          <a href="#" className="flex justify-between items-center">
            Insights <ChevronDown size={16} />
          </a>
          <a href="#" className="flex justify-between items-center">
            Careers <ChevronDown size={16} />
          </a>
          <div className="flex items-center space-x-4 pt-4 border-t border-gray-700">
            <Search />
            <button className="flex items-center bg-gray-800 px-4 py-2 rounded-lg hover:bg-gray-700 w-full">
              <Phone size={16} className="mr-2" />
              Contact Us
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
