// src/components/Navbar.jsx
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/ab.png"; // adjust path if needed


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed w-full top-0 left-0 bg-transparent text-white shadow-md z-50">
      <div className="max-w-8xl mx-auto px-8 py-4 flex items-center justify-between  ">
        {/* Logo / Name */}
        <img src={logo} alt="Logo" className="h-16 w-16 object-contain " />
        {/* <h1 className="text-2xl font-bold text-indigo-400">MyPortfolio</h1> */}

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium">
          <li><a href="#home" className="hover:text-indigo-400 transition">Home</a></li>
          <li><a href="#about" className="hover:text-indigo-400 transition">About</a></li>
          <li><a href="#projects" className="hover:text-indigo-400 transition">Projects</a></li>
          <li><a href="#contact" className="hover:text-indigo-400 transition">Contact</a></li>
          <li><a href="#experience" className="hover:text-indigo-400 transition">Experience</a></li>
        </ul>

        {/* Mobile Menu Button */}
        <button onClick={toggleMenu} className="md:hidden text-2xl focus:outline-none">
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-transparent">
          <ul className="flex flex-col items-center space-y-4 py-6 font-medium">
            <li><a onClick={toggleMenu} href="#home" className="hover:text-indigo-400 transition">Home</a></li>
            <li><a onClick={toggleMenu} href="#about" className="hover:text-indigo-400 transition">About</a></li>
            <li><a onClick={toggleMenu} href="#projects" className="hover:text-indigo-400 transition">Projects</a></li>
            <li><a onClick={toggleMenu} href="#contact" className="hover:text-indigo-400 transition">Contact</a></li>
             <li><a onClick={toggleMenu} href="#contact" className="hover:text-indigo-400 transition">Experience</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
