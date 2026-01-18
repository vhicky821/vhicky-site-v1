import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaArrowRight, FaUser, FaCamera } from 'react-icons/fa';

const Hero = () => {
  const [photoLoaded, setPhotoLoaded] = useState(false);

  return (
    <section className="min-h-screen flex items-center justify-center px-4 md:px-6 lg:px-8 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 gradient-bg opacity-10"></div>
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-bounce-slow"></div>
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-bounce-slow"></div>
      
      <div className="max-w-7xl mx-auto z-10">
        {/* Main Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Column - Profile Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="p-8 md:p-12 lg:p-16 flex flex-col justify-center"
            >
              <div className="mb-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full mb-6"
                >
                  <span className="w-2 h-2 bg-primary-600 rounded-full animate-pulse"></span>
                  <span className="font-medium">Available for work</span>
                </motion.div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 mb-4 leading-tight">
                  Hello, I'm <span className="text-primary-600 relative">
                    <p>M Vhicky W</p>
                    <motion.span
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ delay: 0.5, duration: 1 }}
                      className="absolute bottom-0 left-0 h-0 bg-primary-0 -z-10"
                    ></motion.span>
                  </span>
                </h1>
                
                <h2 className="text-2xl md:text-3xl text-slate-600 mb-6 font-medium">
                  Graphic Designer & IT Developer
                </h2>
              </div>
              
              <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
                Professional with a unique blend of creative vision and technical expertise, adept at transforming
                complex ideas into impactful visual designs and robust IT solutions. Eager to leverage strong
                proficiency in graphic design principles, software development, and project management to drive
                innovation and achieve organizational goals.
              </p>
              
              
              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                <motion.a
                  href="/assets/Resume.pdf"
                  download
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary-600 text-white px-8 py-4 rounded-full font-semibold flex items-center gap-3 hover:bg-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <FaDownload className="text-lg" /> Download CV
                </motion.a>
                
                <motion.a
                  href="#portfolio"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-full font-semibold flex items-center gap-3 hover:bg-primary-50 transition-all duration-300"
                >
                  View My Work <FaArrowRight />
                </motion.a>
              </div>
            </motion.div>

            {/* Right Column - Photo Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="relative p-8 md:p-12 lg:p-16 flex items-center justify-center"
            >
              <div className="relative w-full max-w-md">
                {/* Card Background with Gradient Border */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-280 via-primary-400 to-cyan-500 rounded-2xl blur-xl opacity-30"></div>
                
                {/* Main Photo Card */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border-8 border-white"
                >
                  {/* Photo Container */}
                  <div className="relative w-700 h-500 sm:h-72 md:h-80 lg:h-96">
                    {!photoLoaded && (
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-100 to-cyan-100">
                        <div className="text-center">
                          <FaUser className="text-6xl text-primary-400 mx-auto mb-4" />
                          <p className="text-primary-200 font-medium">Loading photo...</p>
                        </div>
                      </div>
                    )}
                    
                    {/* Foto Profil - Responsive */}
                    <img 
                      src="/assets/AI Foto.png"
                      alt="M Vhicky Wahyudhy - Graphic Designer"
                      className={`w-30 h-200 object-cover transition-opacity duration-500 ${
                        photoLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                      onLoad={() => setPhotoLoaded(true)}
                      onError={(e) => {
                        console.error('Failed to load image');
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                  
                  {/* Card Footer */}
                  <div className="p-6 bg-gradient-to-r from-primary-50 to-cyan-50">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-slate-800 mb-2">M Vhicky Wahyudhy</h3>
                      <p className="text-slate-600 mb-4">Junior Graphic Designer</p>
                      
                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary-300">1+</div>
                          <div className="text-sm text-slate-600">Years</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary-600">5+</div>
                          <div className="text-sm text-slate-600">Project</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary-600">90%</div>
                          <div className="text-sm text-slate-600">Profesional</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
                
                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-4 -right-4 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-white"
                >
                  <span className="text-xs font-bold text-primary-600">DESIGN</span>
                </motion.div>
                
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  className="absolute -bottom-4 -left-4 w-16 h-16 bg-cyan-500 text-white rounded-full flex items-center justify-center shadow-lg"
                >
                  <span className="text-xs font-bold">CREATIVE</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
          
          {/* Card Footer - Additional Info */}
          <div className="border-t border-slate-100 bg-slate-50/50">
            <div className="px-8 md:px-12 lg:px-16 py-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-slate-700 font-medium">Online Now</span>
                  </div>
                  <div className="text-slate-600">
                    Last updated: {new Date().toLocaleDateString('en-US', { 
                      month: 'long', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </div>
                </div>
                
               
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;