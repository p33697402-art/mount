import React, { useState } from "react";
import { Link } from "react-router-dom";
import Button from "./Button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

 
  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/services", label: "Service" },
    { to: "/booking", label: "Book Now", isButton: true },
  ];

  return (
    <nav className="top-0 right-0 w-full flex justify-end px-6 py-4 z-50">
      <div className="hidden md:flex items-center gap-6">
        {navLinks.map((link) =>
          link.isButton ? (
            <Link to={link.to} key={link.to}>
              <Button text={link.label} />
            </Link>
          ) : (
            <Link to={link.to} key={link.to} className="hover:text-blue-500">
              {link.label}
            </Link>
          )
        )}
      </div>
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-2xl"
          aria-label="Toggle menu"
        >
          {isOpen ? "X" : "☰"}
        </button>
      </div>
      {isOpen && (
        <div className="absolute top-16 right-6 shadow-md p-4 flex flex-col gap-3 md:hidden bg-white">
          {navLinks.map((link) =>
            link.isButton ? (
              <Link
                to={link.to}
                key={link.to}
                onClick={() => setIsOpen(false)}
              >
                <Button text={link.label} />
              </Link>
            ) : (
              <Link
                to={link.to}
                key={link.to}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            )
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
