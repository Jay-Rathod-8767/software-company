import React, { useState } from "react";
import logo from "../assets/logo.png"
import menu from "../assets/menu.png"
import cross from "../assets/cross.png"
const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <div className="absolute top-0 left-0 w-full z-10" id="Contact" >
      <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent">
        <img src={logo} alt="logo" className="w-60 md:w-75" />
        <ul className="hidden md:flex gap-7">
          <a
            href="#Header"
            className="text-white cursor-pointer hover:text-gray-400"
          >
            Home
          </a>
          <a
            href="#About"
            className="text-white cursor-pointer hover:text-gray-400"
          >
            About
          </a>
          <a
            href="#Projects"
            className="text-white cursor-pointer hover:text-gray-400"
          >
            Projects
          </a>
          <a
            href="#Testimonials"
            className="text-white cursor-pointer hover:text-gray-400"
          >
            Testimonials
          </a>
        </ul>
        <button className="hidden md:block bg-white px-8 py-2 rounded-full">
          Sign Up
        </button>
        <img
          src={menu}
          alt="menu"
          className="md:hidden w-8"
          onClick={() => setMobileMenu(true)} // ✅ open mobile menu
        />
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden fixed top-0 left-0 z-50 bg-white transition-all duration-500 ease-in-out overflow-hidden ${
          mobileMenu ? "h-screen w-full" : "h-0 w-0"
        }`}
      >
        {/* Close icon */}
        <div className="flex justify-end p-6 cursor-pointer">
          <img
            onClick={() => setMobileMenu(false)} // ✅ close mobile menu
            src={cross}
            alt="X"
            className="w-6 cursor-pointer"
          />
        </div>

        {/* Navigation Links */}
        <ul className="flex flex-col items-center gap-2 mt-5 mx-5 font-bold text-lg">
          <li>
            <a
              href="#Header"
              className="py-2 rounded-full inline-block hover:bg-gray-100 transition"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#About"
              className="py-2 rounded-full inline-block hover:bg-gray-100 transition"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#Projects"
              className="px-4 py-2 rounded-full inline-block hover:bg-gray-100 transition"
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#Testimonials"
              className="px-4 py-2 rounded-full inline-block hover:bg-gray-100 transition"
            >
              Testimonials
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
