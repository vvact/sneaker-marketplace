import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navbarRef = useRef(null);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden"; // Prevent background scrolling
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/shop", label: "Shop" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  return (
    <nav 
      ref={navbarRef}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-md shadow-lg" 
          : "bg-white shadow-sm"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link 
          to="/" 
          className="text-2xl font-bold text-brand hover:scale-105 transition-transform duration-200"
        >
          SneakX
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <ul className="flex space-x-8 text-neutral-dark font-medium">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`relative py-2 hover:text-brand transition-colors duration-200 ${
                    isActiveLink(link.path)
                      ? "text-brand font-semibold"
                      : "text-neutral-dark"
                  }`}
                >
                  {link.label}
                  {isActiveLink(link.path) && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand rounded-full" />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop Auth Button */}
          <button className="bg-brand text-white px-6 py-2 rounded-lg hover:bg-brand-dark transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg">
            Login
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-4">
          <button className="bg-brand text-white px-4 py-2 rounded-lg hover:bg-brand-dark transition-colors duration-200 text-sm">
            Login
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-neutral-dark focus:outline-none focus:ring-2 focus:ring-brand focus:ring-opacity-50 rounded-lg p-1"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span
                className={`block h-0.5 w-5 bg-current transform transition duration-300 ${
                  isOpen ? "rotate-45 translate-y-0.5" : "-translate-y-1"
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-current transition duration-300 ${
                  isOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-current transform transition duration-300 ${
                  isOpen ? "-rotate-45 -translate-y-0.5" : "translate-y-1"
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-white/95 backdrop-blur-md shadow-2xl transform transition-all duration-300 ease-in-out z-40 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200">
          <Link 
            to="/" 
            className="text-2xl font-bold text-brand"
            onClick={() => setIsOpen(false)}
          >
            SneakX
          </Link>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-neutral-dark hover:text-brand transition-colors duration-200 p-2 rounded-lg hover:bg-neutral-100"
            aria-label="Close menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col h-[calc(100%-80px)]">
          <ul className="flex-1 space-y-2 px-6 py-6">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActiveLink(link.path)
                      ? "bg-brand text-white shadow-md"
                      : "text-neutral-dark hover:bg-neutral-100 hover:text-brand"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <span className="font-medium">{link.label}</span>
                  {isActiveLink(link.path) && (
                    <svg className="w-4 h-4 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Footer */}
          <div className="border-t border-neutral-200 p-6">
            <button className="w-full bg-gradient-to-r from-brand to-brand-dark text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-200 transform hover:scale-105 active:scale-95 font-medium">
              Get Started
            </button>
          </div>
        </nav>
      </div>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm transition-opacity duration-300 z-30 md:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />
    </nav>
  );
}