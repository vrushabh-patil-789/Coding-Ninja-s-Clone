import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 flex justify-between items-center px-6 py-4 shadow-sm bg-white/80 backdrop-blur-md">
      <Link to="/" onClick={() => setIsOpen(false)}>
        <h1 className="text-2xl font-extrabold text-primary tracking-tight">Coding Ninjas</h1>
      </Link>
      
      {/* Desktop Menu */}
      <div className="hidden md:flex gap-8 items-center font-medium">
        <Link to="/courses" className="text-gray-700 hover:text-primary transition-colors">Courses</Link>
        <Link to="/pricing" className="text-gray-700 hover:text-primary transition-colors">Pricing</Link>
        <Link to="/login" className="text-gray-700 hover:text-primary transition-colors">Login</Link>
        <button className="bg-primary text-white px-5 py-2.5 rounded-xl hover:bg-orange-600 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer font-semibold">Get Started</button>
      </div>

      {/* Mobile Menu Toggle */}
      <button 
        className="md:hidden text-2xl text-gray-700 p-2"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <HiX /> : <HiOutlineMenuAlt3 />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg py-4 px-6 flex flex-col gap-4 md:hidden border-t border-gray-100">
          <Link to="/courses" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-primary text-lg transition-colors py-2 border-b border-gray-50">Courses</Link>
          <Link to="/pricing" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-primary text-lg transition-colors py-2 border-b border-gray-50">Pricing</Link>
          <Link to="/login" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-primary text-lg transition-colors py-2 border-b border-gray-50">Login</Link>
          <button className="bg-primary text-white px-4 py-3 rounded-xl hover:bg-orange-600 transition-colors w-full font-semibold mt-2">Get Started</button>
        </div>
      )}
    </nav>
  )
}