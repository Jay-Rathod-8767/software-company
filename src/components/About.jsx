import React from "react";
import about1 from "../assets/about1.jpg"
import about2 from "../assets/about2.avif"


const About = () => {
  return (
    <div
      id="About"
      className="w-full px-6 md:px-20 lg:px-32 py-12 space-y-24 bg-white text-gray-800"
    >
      {/* === Section 1: About Our Clients === */}
      <div className="flex flex-col md:flex-row items-center gap-10">
        {/* Left Image */}
        <div className="md:w-1/2 w-full flex justify-center">
          <img
          src={about1}
            alt="Client Work"
            className="w-[100%] max-w-full rounded-xl shadow-lg object-cover"
          />
        </div>
        {/* Right Text */}
        <div className="md:w-1/2 w-full text-center md:text-left">
          <h2 className="text-4xl font-bold mb-4">
            About <span className="text-amber-500">Us</span>
          </h2>
          <p className="text-lg leading-relaxed">
            We are a modern software development company focused on building
            powerful, user-friendly digital solutions. From e-commerce websites
            to banking platforms and restaurant applications, we help businesses
            grow through clean design, smart technology, and responsive
            performance. Led by innovation and driven by results, we’ve proudly
            served a wide range of clients across industries and continue to
            deliver custom solutions tailored to their needs.
          </p>
          <p className="mt-4 text-sm text-gray-600">
            Your vision, our code — let's build something amazing together.
          </p>
        </div>
      </div>

      {/* === Section 2: Stats === */}
      <div className="flex flex-col md:flex-row-reverse items-center gap-10">
        {/* Right Image */}
        <div className="md:w-1/2 w-full flex justify-center">
          <img
            src={about2}
            alt="Projects Stats"
            className="w-[100%] max-w-full rounded-xl shadow-lg object-cover"
          />
        </div>
        {/* Left Text with Stats */}
        <div className="md:w-1/2 w-full text-center md:text-left">
          <h2 className="text-4xl font-bold mb-6">
            Our <span className="text-amber-500">Impact</span>
          </h2>
          <div className="grid grid-cols-2 gap-6 text-left text-lg font-semibold text-gray-700">
            <div>
              <span className="text-3xl text-amber-500 font-bold">100+</span>
              <p>Projects Completed</p>
            </div>
            <div>
              <span className="text-3xl text-amber-500 font-bold">12+</span>
              <p>Countries Served</p>
            </div>
            <div>
              <span className="text-3xl text-amber-500 font-bold">50+</span>
              <p>Happy Clients</p>
            </div>
            <div>
              <span className="text-3xl text-amber-500 font-bold">4.9★</span>
              <p>Client Rating</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
