import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes, FaBriefcase } from 'react-icons/fa';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleHireMeClick = () => {
    // Scroll ke bagian contact
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    // Tutup mobile menu jika terbuka
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed w-full z-50 py-4 px-4 md:px-6 bg-white/90 backdrop-blur-md shadow-sm"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold text-primary-600 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          MVW 
        </motion.div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {['Home', 'Experience', 'Portfolio'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-slate-700 hover:text-primary-600 font-medium transition-colors"
            >
              {item}
            </a>
          ))}
          
          {/* Hire Me Button - Desktop */}
          <motion.button
            onClick={handleHireMeClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary-600 text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <FaBriefcase className="text-lg" />
            Contact Me
          </motion.button>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-700 p-2"
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white shadow-lg mt-4"
        >
          {['Home', 'Experience', 'Portfolio'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="block py-4 px-6 text-slate-700 hover:bg-primary-50 hover:text-primary-600 transition-colors border-b border-slate-100"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </a>
          ))}
          
          {/* Hire Me Button - Mobile */}
          <div className="p-6">
            <motion.button
              onClick={handleHireMeClick}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-primary-600 text-white px-6 py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-primary-700 transition-colors shadow-lg"
            >
              <FaBriefcase className="text-lg" />
              Contact Me
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;