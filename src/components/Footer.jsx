// Footer.jsx
import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      className="bg-slate-800 text-white py-8 px-6"
    >
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-lg mb-4">© {new Date().getFullYear()} M Vhicky Wahyudhy. All rights reserved.</p>
      </div>
    </motion.footer>
  );
};

export default Footer;