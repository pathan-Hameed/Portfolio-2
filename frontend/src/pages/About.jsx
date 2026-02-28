import React from "react";

export default function About() {
  return (
    <div className="w-full min-h-screen bg-[#B8B5AA] flex items-center justify-center px-4">
      <div className="max-w-3xl">
        <h1
          className="text-6xl md:text-7xl font-bold text-black mb-8 uppercase"
          style={{ fontFamily: "Bebas Neue, sans-serif" }}
        >
          About Me
        </h1>

        <div
          className="space-y-6"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          <p className="text-lg text-gray-800 leading-relaxed">
            I'm a passionate full-stack developer with 5+ years of experience
            building web applications that solve real-world problems. My journey
            in tech started with a curiosity about how things work, and it has
            evolved into a career dedicated to creating exceptional digital
            experiences.
          </p>

          <p className="text-lg text-gray-800 leading-relaxed">
            I specialize in React, Node.js, and cloud technologies. I'm always
            learning and staying updated with the latest industry trends to
            deliver cutting-edge solutions.
          </p>

          <h2
            className="text-3xl font-bold text-black mt-8 mb-4 uppercase"
            style={{ fontFamily: "Bebas Neue, sans-serif" }}
          >
            Skills
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "JavaScript",
              "React.js",
              "Node.js",
              "TypeScript",
              "Tailwind CSS",
              "MongoDB",
              "PostgreSQL",
              "AWS / Azure",
            ].map((skill) => (
              <div
                key={skill}
                className="bg-black text-white p-4 rounded-lg text-center font-semibold"
              >
                {skill}
              </div>
            ))}
          </div>

          <p className="text-lg text-gray-800 leading-relaxed mt-8">
            When I'm not coding, you can find me exploring new technologies,
            contributing to open-source projects, or sharing knowledge with the
            developer community.
          </p>
        </div>
      </div>
    </div>
  );
}
