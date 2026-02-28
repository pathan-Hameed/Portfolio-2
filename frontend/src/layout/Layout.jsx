import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

function Layout() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "HOME", path: "/" },
    { label: "ABOUT", path: "/about" },
    { label: "CONTACT", path: "/contact" },
    { label: "PROJECTS", path: "/project" },
  ];

  const handleNavClick = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const CornerButton = ({ label, path }) => (
    <button
      onClick={() => handleNavClick(path)}
      className="relative w-52 h-52 bg-none text-black font-semibold text-2xl overflow-hidden flex items-center justify-center group border-none cursor-pointer transition-all duration-300"
    >
      {/* Sliding black background from bottom */}
      <div className="absolute inset-0 bg-black transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
      {/* Text that pops up */}
      <span className="relative bebas z-10 group-hover:text-white group-hover:text-6xl transition-all duration-300">
        {label}
      </span>
    </button>
  );

  return (
    <div className="w-full min-h-screen bg-[#B8B5AA] relative">
      {/* Desktop Navigation - Corner Buttons */}
      <div className="hidden md:block">
        {/* Top Left - About */}
        <div className="fixed top-0 left-0 z-50">
          <CornerButton label="Home" path="/" />
        </div>

        {/* Top Right - Projects */}
        <div className="fixed top-0 right-0 z-50">
          <CornerButton label="Projects" path="/project" />
        </div>

        {/* Bottom Left - Contact */}
        <div className="fixed bottom-0 left-0 z-50">
          <CornerButton label="Contact" path="/contact" />
        </div>

        {/* Bottom Right - Home */}
        <div className="fixed bottom-0 right-0 z-50">
          <CornerButton label="About" path="/about" />
        </div>
      </div>

  {/* Mobile Navigation */}
<div className="md:hidden fixed top-0 right-0 z-50 p-4">
  <button
    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
    className={`${mobileMenuOpen ? "text-white" : "text-black"} text-3xl font-bold p-2`}
  >
    {mobileMenuOpen ? "X" : "☰"}
  </button>
</div>

{/* Mobile Menu */}
{mobileMenuOpen && (
  <div
    className="md:hidden fixed top-16 right-0 w-full bg-black bg-opacity-90 z-40 flex flex-col items-center justify-center gap-8 p-4
               animate-slideDown"
  >
    {navItems.map((item) => (
      <NavLink
        key={item.label}
        to={item.path}
        className={({ isActive }) =>
          `text-5xl font-bold transition-all duration-300 ${
            isActive ? "text-white/40" : "text-white hover:text-6xl"
          }`
        }
      >
        {item.label}
      </NavLink>
    ))}
  </div>
)}


      {/* Center Content */}
      <div className="w-full min-h-screen flex flex-col items-center justify-center">
        <Outlet />
        <Footer />
      </div>
    </div>
  );
}

export default Layout;
