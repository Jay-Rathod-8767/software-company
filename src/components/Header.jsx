import React from "react";
import Navbar from "./Navbar";
import headerImg from "../assets/header.jpg"
const Header = () => {
  return (
    <div
      className="h-screen w-screen bg-cover bg-center flex items-center"
      style={{
    backgroundImage: `url(${headerImg})`,
  }}
      id="Header"
    >
      <Navbar />
      <div className="container text-white text-center mx-auto py-4 px-6" >
        <h2 className="text-3xl sm:text:2xl md:text-[80px] mx-w-5xl font-semibold md:px-10 md:font-bold   ">Your Trusted Technology Partner in a Digital World</h2>
    
        <div className="space-x-8 mt-16" >
          <a href="#Projects" className="border border-white px-8 py-3 rounded" >Project</a>
          <a href="#ContactUs" className="bg-blue-600 px-8 py-3 rounded" >Contact us </a>
        </div>
      </div>
    </div>
  );
};

export default Header;
