import React from "react";
import ProjectCard from "../components/ProjectCard";
import image from '../assets/img.jpg'

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "E-COMMERCE WEBSITE",
      description: "It is an ecommerce website which sells you awesome shoes.",
      img: image,
      tags: ["react", "Node.js", "mongodb", "gsap", "express"],
    },
    {
      id: 2,
      title: "SUPERBLOOM",
      description: "It is an ecommerce website which sells you awesome shoes.",
      img: image,
      tags: ["react", "Node.js", "mongodb", "gsap", "express"],
    },
    {
      id: 3,
      title: "LOGIN AUTHENTICATION",
      description: "It is an ecommerce website which sells you awesome shoes.",
      img: image,
      tags: ["react", "Node.js", "mongodb", "gsap", "express"],
    },
    {
      id: 4,
      title: "HR DASHBOARD",
      description: "It is an ecommerce website which sells you awesome shoes.",
      img: image,
      tags: ["react", "Node.js", "mongodb", "gsap", "express"],
    },
    {
      id: 5,
      title: "TASK MANAGEMENT SYSTEM",
      description: "It is an ecommerce website which sells you awesome shoes.",
      img: image,
      tags: ["react", "Node.js", "mongodb", "gsap", "express"],
    },
  ];

  return (
    <div className="relative min-h-screen">
      {/* Fixed Title */}
      <h1 className="bebas fixed top-0 left-0 w-full bg-[#B8B5AA] py-8 text-center text-8xl font-bold z-20">
        PROJECTS
      </h1>

      <p className="fixed top-[80%] left-[0%]
      bebas text-[126px] font-thin opacity-40">FULL STACK DEVELOPER</p>
      <p className="fixed top-[30%] left-[70%]
      bebas text-[120px] font-thin opacity-25">FULL STACK DEVELOPER</p>

      {/* Content Section */}
      <div className="pt-24 flex items-center justify-center">
        <div className="w-full md:max-w-[60vw] mx-4 md:mx-0">
          <ul className="grid gap-10 md:grid-cols-1 items-center w-full">
            {projects.map((item) => (
              <ProjectCard project={item} key={item.id} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}