import React from "react"
import jay from "../assets/jay.jpg"
import manesh from "../assets/manesh.jpg"
import tushar from "../assets/tushar.jpg"
import omkar from "../assets/omkar.jpg"
import soham from "../assets/soham.jpg"
import aniket from "../assets/aniket.jpg"
import mangya from "../assets/mangya.jpg"


const teamMembers = [
  {
    name: "Jay Rathod",
    role: "Founder & CEO",
    img: jay,
  },
  {
    name: "Manesh Rathod",
    role: "Project Manager",
    img: manesh,
  },
  {
    name: "Tushar Nikam",
    role: "UI/UX Designer",
    img: tushar,
  },
  {
    name: "Omkar Chaudhari",
    role: "Frontend Developer",
    img:omkar,
  },
  {
    name: "Soham Kawade",
    role: "Backend Developer",
    img: soham,
  },
  {
    name: "Mitesh Gaikwad",
    role: "Data Analyst",
    img: mangya,
  },
  {
    name: "Aniket Aire",
    role: "Networking Head",
    img: aniket,
  },
];

const Team = () => {
  return (
    <div id="Team" className="git remote add origin https://github.com/Jay-Rathod-8767/software-company.gitw-full py-16 px-6 md:px-20 bg-gray-50 text-gray-800">
      <h2 className="text-4xl font-bold text-center mb-12">
        Meet Our <span className="text-amber-500">Team</span>
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-5">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center transition-transform hover:scale-105 duration-300"
          >
            <img
              src={member.img}
              alt={member.name}
              className="w-28 h-28 rounded-full object-cover border-4 border-amber-400 mb-4"
            />
            <h3 className="text-md font-semibold">{member.name}</h3>
            <p className="text-sm text-gray-500">{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
