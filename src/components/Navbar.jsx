import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-brand">
          <Link to="/">SneakX</Link>
        </h1>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-8 text-neutral-dark font-medium">
          <li><Link to="/" className="hover:text-brand">Home</Link></li>
          <li><Link to="/shop" className="hover:text-brand">Shop</Link></li>
          <li><Link to="/about" className="hover:text-brand">About</Link></li>
          <li><Link to="/contact" className="hover:text-brand">Contact</Link></li>
        </ul>

        {/* Login Button (Desktop) */}
        <div className="hidden md:block">
          <button className="bg-brand text-white px-4 py-2 rounded-lg hover:bg-brand-dark transition">
            Login
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-neutral-dark focus:outline-none"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-40
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-medium">
          <h1 className="text-2xl font-bold text-brand">SneakX</h1>
          <button onClick={() => setIsOpen(false)} className="text-neutral-dark focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <ul className="flex flex-col space-y-4 px-4 py-6 text-neutral-dark font-medium">
          <li><Link to="/" className="hover:text-brand" onClick={() => setIsOpen(false)}>Home</Link></li>
          <li><Link to="/shop" className="hover:text-brand" onClick={() => setIsOpen(false)}>Shop</Link></li>
          <li><Link to="/about" className="hover:text-brand" onClick={() => setIsOpen(false)}>About</Link></li>
          <li><Link to="/contact" className="hover:text-brand" onClick={() => setIsOpen(false)}>Contact</Link></li>
          <li>
            <button className="w-full bg-brand text-white px-4 py-2 rounded-lg hover:bg-brand-dark transition mt-4">
              Login
            </button>
          </li>
        </ul>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-25 z-30"
        />
      )}
    </nav>
  );
}
