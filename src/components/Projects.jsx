import React from "react";
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";
import project4 from "../assets/project4.png";
import project5 from "../assets/project5.png";
import project6 from "../assets/project6.png";
import project7 from "../assets/project7.png";
import project8 from "../assets/project8.png";

const Projects = () => {
  const projectData = [
    {
      title: "Banking Website",
      description:
        "A modern online banking platform with user authentication, transaction history, and secure dashboard.",
      img: project1,
    },
    {
      title: "E-Commerce Shop",
      description:
        "An online shopping website with product filters, cart, and integrated payment gateway.",
      img: project2,
    },
    {
      title: "Restaurant Website",
      description:
        "A food ordering and table booking system with an interactive menu and mobile responsiveness.",
      img: project3,
    },
    {
      title: "Portfolio Website",
      description:
        "A personal portfolio showcasing projects, skills, and resume with animations and scroll effects.",
      img: project4,
    },
    {
      title: "Hotel Booking Site",
      description:
        "A responsive platform for booking hotel rooms with availability search and customer reviews.",
      img: project5,
    },
    {
      title: "Online Education Platform",
      description:
        "An e-learning platform with courses, quizzes, and admin control panel for instructors.",
      img: project6,
    },
    {
      title: "Fitness App Landing Page",
      description:
        "A landing page for a fitness app, highlighting features, testimonials, and sign-up flow.",
      img: project7,
    },
    {
      title: "Event Management Website",
      description:
        "An event listing and ticket booking website with event categories and real-time seat availability.",
      img: project8,
    },
  ];

  return (
    <div
      className="w-full px-6 md:px-20 lg:px-32 py-16 bg-gray-50 text-gray-800"
      id="Projects"
    >
      {/* ----------- Our Projects ----------- */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          🚀 Our <span className="text-amber-500" >Projects</span> 
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {projectData.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
            >
              <img
                src={project.img}
                alt={project.title}
                className="rounded-lg mb-4 h-40 w-full object-cover"
              />
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-sm text-gray-600">{project.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Projects;
