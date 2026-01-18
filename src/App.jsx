import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import PortfolioSection from './components/PortfolioSection';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop'; 
import './styles/main.css';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.1, 1]
            }}
            transition={{
              rotate: {
                duration: 1,
                repeat: Infinity,
                ease: "linear"
              },
              scale: {
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
            className="w-24 h-24 border-4 border-primary-600 border-t-transparent rounded-full mx-auto mb-8"
          ></motion.div>
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-bold text-primary-600"
          >
            Wait a minute
          </motion.h1>
          <p className="text-slate-600 mt-2">Loading Portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
            <div id="home">
            <Hero />
          </div>
          <Experience />
          <PortfolioSection />
          <Contact />
        </main>
        <Footer />
        <ScrollToTop /> 
      </div>
    </AnimatePresence>
  );
}

export default App;