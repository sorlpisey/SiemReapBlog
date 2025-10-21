
import { useState } from "react";
import { FaMapLocationDot } from "react-icons/fa6";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "DESTINATIONS", href: "/destinations" },
    { name: "ABOUT", href: "/about" },
    { name: "CONTACT", href: "/contact" },
  ];

  return (
    <nav className="bg-gray-800 shadow-md text-white fixed w-full top-0 left-0 z-50">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        {/* Logo */}
        <div className="flex ">
           <FaMapLocationDot  className="mt-1 text-5xl"/>
          <h1 className=" font-bold  text-lg">TRIP</h1>
        </div>
       

        {/* Desktop Menu */}
        <ul className=" hidden lg:flex  gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                 href={link.href}
                className={`block px-5 py-2 rounded-full transition ${
                link.name === "CONTACT"
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "text-white "
                }`}
                >
                    {link.name}
                </a>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger / Close (SVG) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className=" text-white"
        >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-7 h-7 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h18M4 12h14M4 "
              />
            </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      
         <div
        className={`fixed top-0 right-0 h-full bg-gray-900 w-full md:w-100 shadow-lg transform transition-transform duration-300 ease-in-out z-40 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="border-b border-gray-700 py-3 px-4 flex justify-between items-center">
           <h1 className="text-xl ">Menu</h1>
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-white text-lg"
        >
          ✕
        </button>
        </div>
       
        <ul className=" flex flex-col mt-16 space-y-4 px-6">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2 rounded ${
                  link.name === "CONTACT"
                    ? "bg-green-600 hover:bg-green-700"
                    : "hover:bg-white/10"
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
