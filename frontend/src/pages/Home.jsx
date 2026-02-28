import React from "react";

export default function Home() {
  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-[#B8B5AA] px-4">
      <div className="text-center max-w-2xl">
        <h1
          className="text-7xl md:text-8xl font-bold text-black mb-6 uppercase tracking-tighter"
          style={{ fontFamily: "Bebas Neue, sans-serif" }}
        >
          John Doe
        </h1>
        <p
          className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          Full Stack Developer
        </p>
        <p
          className="text-lg text-gray-700 mb-8 leading-relaxed"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          Crafting beautiful and functional web experiences with modern
          technologies. Specializing in React, Node.js, and cloud solutions.
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors duration-300 font-semibold"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            View Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border-2 border-black text-black rounded-lg hover:bg-black hover:text-white transition-all duration-300 font-semibold"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  );
}
