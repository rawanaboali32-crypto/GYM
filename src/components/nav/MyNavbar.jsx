import React, { useState } from "react";
import logo from "../../assets/Vector.png";
import { Link } from "react-router-dom";

export default function MyNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative bg-[#EEF0FF] px-4 sm:px-6 md:px-10 py-3">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2 hover:cursor-pointer hover:bg-[var(--primary)] p-1 rounded-md">
          <img className="w-10 sm:w-12 h-auto" src={logo} alt="logo" />
          <p className="font-bold text-sm sm:text-base md:text-lg">
            PrimalTraining
          </p>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-4 lg:gap-10">
          <Link to="/" className="uppercase font-medium text-sm sm:text-base hover:text-[var(--primary)] hover:cursor-pointer">Home</Link>
          <Link to="/about" className="uppercase font-medium text-sm sm:text-base hover:text-[var(--primary)] hover:cursor-pointer">About</Link>
          <Link to="/reserve" className="px-4 sm:px-6 py-2 sm:py-2.5 bg-[var(--primary)] text-black font-bold rounded-lg text-sm sm:text-base">
            Reserve your spot
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button
            className="text-black text-2xl font-bold focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-2 bg-[#EEF0FF] shadow-lg rounded-md flex flex-col items-start p-4 space-y-3 z-50">
          <a className="uppercase font-medium w-full">Home</a>
          <a className="uppercase font-medium w-full">About</a>
          <button className="px-4 py-2 bg-[var(--primary)] text-black font-bold rounded-lg w-full text-left">
            Reserve your spot
          </button>
        </div>
      )}
    </nav>
  );
}
