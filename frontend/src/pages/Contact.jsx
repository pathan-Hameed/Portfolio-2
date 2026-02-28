import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Message sent! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="w-full min-h-screen bg-[#B8B5AA] flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        <h1
          className="text-6xl md:text-7xl font-bold text-black mb-8 uppercase text-center"
          style={{ fontFamily: "Bebas Neue, sans-serif" }}
        >
          Get In Touch
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              className="block text-black font-semibold mb-2"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-black rounded-lg focus:outline-none focus:bg-black focus:text-white transition-all duration-300"
              style={{ fontFamily: "Poppins, sans-serif" }}
            />
          </div>

          <div>
            <label
              className="block text-black font-semibold mb-2"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-black rounded-lg focus:outline-none focus:bg-black focus:text-white transition-all duration-300"
              style={{ fontFamily: "Poppins, sans-serif" }}
            />
          </div>

          <div>
            <label
              className="block text-black font-semibold mb-2"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="6"
              className="w-full px-4 py-3 border-2 border-black rounded-lg focus:outline-none focus:bg-black focus:text-white transition-all duration-300 resize-none"
              style={{ fontFamily: "Poppins, sans-serif" }}
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-300 uppercase tracking-widest"
            style={{ fontFamily: "Bebas Neue, sans-serif" }}
          >
            Send Message
          </button>
        </form>

        <div
          className="mt-12 text-center space-y-4"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          <p className="text-gray-800">Or reach me directly at:</p>
          <a
            href="mailto:john@example.com"
            className="text-black font-semibold hover:text-gray-600 transition-colors duration-300 block"
          >
            john@example.com
          </a>
          <div className="flex gap-6 justify-center">
            <a
              href="#"
              className="text-black hover:text-gray-600 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="#"
              className="text-black hover:text-gray-600 transition-colors"
            >
              GitHub
            </a>
            <a
              href="#"
              className="text-black hover:text-gray-600 transition-colors"
            >
              Twitter
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
