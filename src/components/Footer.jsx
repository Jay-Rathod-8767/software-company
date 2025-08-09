import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white px-6 md:px-20 lg:px-32 py-10">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Left: Brand Info */}
        <div className="text-center md:text-left">
          <h2 className="text-xl font-bold mb-2">JayTech Software</h2>
          <p className="text-sm text-gray-400">
            Crafting modern web solutions with passion and precision.
          </p>
        </div>

        {/* Center: Quick Links */}
        <div className="flex flex-col md:flex-row gap-4 text-sm text-gray-300">
          <a href="#Header" className="hover:text-white transition">
            Home
          </a>
          <a href="#About" className="hover:text-white transition">
            About
          </a>
          <a href="#Projects" className="hover:text-white transition">
            Projects
          </a>
          <a href="#Contact" className="hover:text-white transition">
            Contact
          </a>
        </div>

        {/* Right: Socials or Contact */}
        <div className="text-sm text-center md:text-right text-gray-400">
          <p>📧 info@jaytech.com</p>
          <p>📞 +91 87674 471XX</p>
        </div>
      </div>

      {/* Bottom: Copyright */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} JayTech Software. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
