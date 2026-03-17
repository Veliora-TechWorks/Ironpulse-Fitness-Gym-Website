"use client";
import { useState, useEffect } from "react";

const links = ["About", "Services", "Trainers", "Membership", "Gallery", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || open ? "bg-secondary/95 backdrop-blur shadow-lg" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <a href="#hero" className="font-bebas text-3xl text-primary tracking-widest">
          Iron<span className="text-accent">Pulse</span>
        </a>

        {/* Desktop */}
        <ul className="hidden lg:flex gap-8">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className="text-sm font-semibold text-gray-300 hover:text-primary transition-colors duration-200 uppercase tracking-wide">
                {l}
              </a>
            </li>
          ))}
        </ul>

        <a href="https://wa.me/91XXXXXXXXXX?text=Hello%20I%20want%20to%20join%20your%20gym" target="_blank" rel="noopener noreferrer"
          className="hidden lg:inline-flex items-center gap-2 bg-primary hover:bg-red-600 text-white text-sm font-bold px-5 py-2 rounded-full transition-all duration-200 hover:scale-105">
          Join Now
        </a>

        {/* Mobile/Tablet toggle */}
        <button onClick={() => setOpen(!open)} className="lg:hidden text-white focus:outline-none p-1" aria-label="Toggle menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile/Tablet menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-screen" : "max-h-0"}`}>
        <div className="bg-secondary/98 border-t border-white/10 px-4 py-4 flex flex-col gap-1">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
              className="text-gray-300 hover:text-primary hover:bg-white/5 font-semibold uppercase tracking-wide py-3 px-3 rounded-lg transition-all duration-200">
              {l}
            </a>
          ))}
          <a href="https://wa.me/91XXXXXXXXXX?text=Hello%20I%20want%20to%20join%20your%20gym" target="_blank" rel="noopener noreferrer"
            className="bg-primary hover:bg-red-600 text-white text-center font-bold py-3 rounded-full mt-3 transition-all duration-200">
            Join Now
          </a>
        </div>
      </div>
    </nav>
  );
}
