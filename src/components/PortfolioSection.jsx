import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaFilter, FaLaptopCode, FaPalette, FaImage, FaEdit, FaEye, FaTimes, FaDownload } from 'react-icons/fa';

const PortfolioSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [showImageModal, setShowImageModal] = useState(false);  
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [projectImages, setProjectImages] = useState({});

  // Sample project images (replace with your actual images)
  const defaultProjectImages = {
    1: 'https://i.ibb.co.com/LD4Bk168/Free-Instagram-Post-Mockup.png',
    2: 'https://i.ibb.co.com/rRwFF6Jv/mockup-flyer-11zon.jpg',
    4: 'https://i.ibb.co.com/3mLSHjhH/2.png',
    5: 'https://i.ibb.co.com/Xk8nH07w/1.png',
    6: 'https://i.ibb.co.com/Z6cdcTc6/Mockup-E-Card-CT.jpg',
    
  };

  // Load custom images from localStorage on component mount
  useEffect(() => {
    const savedImages = localStorage.getItem('projectImages');
    if (savedImages) {
      setProjectImages(JSON.parse(savedImages));
    } else {
      // Initialize with default images
      setProjectImages(defaultProjectImages);
    }
  }, []);

  // Save images to localStorage whenever projectImages changes
  useEffect(() => {
    if (Object.keys(projectImages).length > 0) {
      localStorage.setItem('projectImages', JSON.stringify(projectImages));
    }
  }, [projectImages]);

  const portfolioItems = [
    {
      id: 1,
      title: "Social Media Design - TIALAM",
      description: "Various social media designs including herbal products and tech diffusers",
      tags: ["Branding", "Social Media", "Digital"],
      category: "graphic-design",
      color: "from-blue-400 to-cyan-400",
      details: "Designed engaging social media content for various brands including herbal products and tech accessories. Focused on creating visually appealing posts that drive engagement and brand awareness."
    },
    {
      id: 2,
      title: "Flyer Design - LPK AIMTRAICE",
      description: "Training and certification services flyer with bold and progressive design",
      tags: ["Print", "Branding", "Corporate"],
      category: "graphic-design",
      color: "from-blue-500 to-indigo-500",
      details: "Created a professional flyer for LPK Aimtraice Indonesia, a company specializing in training and certification services. Used orange color scheme to reflect brand identity and convey bold, progressive impression."
    },
    
    {
      id: 4,
      title: "Logo Design - TIALAM",
      description: "Natural, healthy, and trustworthy logo for dried herbal medicine brand",
      tags: ["Logo", "Branding", "Natural"],
      category: "graphic-design",
      color: "from-blue-600 to-indigo-600",
      details: "Logo design for TALAM brand focusing on selling dried herbal medicines. Created with natural, healthy, and trustworthy feel. The logo reflects a dried herbal medicine brand that is natural, healthy, high-quality, and trustworthy to consumers seeking natural herbal solutions."
    },
    {
      id: 5,
      title: "Logo Design - LPK AIMTRAICE",
      description: "Professional logo representing growth, expertise, and trust",
      tags: ["Logo", "Corporate", "Professional"],
      category: "graphic-design",
      color: "from-indigo-500 to-purple-500",
      details: "Logo designed to represent the identity of a company specializing in professional training and certification. The logo's main shape features symbols representing growth, expertise, and trust, which are the company's core values."
    },
    {
      id: 6,
      title: "Licence Card - LPK AIMTRAICE",
      description: "Modern e-commerce platform with responsive design and secure payment integration",
      tags: ["Print", "Creative", "Modern"],
      category: "graphic-design",
      color: "from-green-500 to-emerald-500",
      details: "Trainer License Card Mockup with orange and red color palette, containing certification data, photo, QR code, and publisher information PT AIM Training Center on the back."
    },

    
  ];

  // Filter items based on active category
  const filteredItems = activeFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  // Calculate counts for each category
  const categoryCounts = {
    'all': portfolioItems.length,
    'graphic-design': portfolioItems.filter(item => item.category === 'graphic-design').length,
    'it-development': portfolioItems.filter(item => item.category === 'it-development').length
  };

  const filters = [
    { 
      id: 'all', 
      label: 'All Projects', 
      icon: <FaFilter className="mr-2" />,
      count: categoryCounts.all
    },
    { 
      id: 'graphic-design', 
      label: 'Graphic Design', 
      icon: <FaPalette className="mr-2" />,
      count: categoryCounts['graphic-design']
    },
    { 
      id: 'it-development', 
      label: 'IT Development', 
      icon: <FaLaptopCode className="mr-2" />,
      count: categoryCounts['it-development']
    }
  ];

  const handleImageUpload = (event, projectId) => {
    const file = event.target.files[0];
    
    if (file) {
      const reader = new FileReader();
      
      reader.onloadend = () => {
        setProjectImages(prev => ({
          ...prev,
          [projectId]: reader.result
        }));
      };
      
      reader.readAsDataURL(file);
    }
    
    setShowImageModal(false);
    setSelectedProjectId(null);
  };

  const getImageForProject = (projectId) => {
    return projectImages[projectId] || `/assets/portfolio/project-${projectId}.jpg`;
  };

  const openImageModal = (projectId, e) => {
    e.stopPropagation();
    setSelectedProjectId(projectId);
    setShowImageModal(true);
  };

  const openDetailModal = (projectId) => {
    setSelectedProjectId(projectId);
    setShowDetailModal(true);
  };

  const selectedProject = portfolioItems.find(p => p.id === selectedProjectId);

  return (
    <>
      {/* Image Upload Modal */}
      <AnimatePresence>
        {showImageModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowImageModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-slate-800">
                  Change Project Image
                </h3>
                <button
                  onClick={() => setShowImageModal(false)}
                  className="text-slate-500 hover:text-slate-700"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>
              
              <div className="mb-6">
                <label className="block">
                  <div className="border-2 border-dashed border-primary-300 rounded-xl p-6 text-center cursor-pointer hover:border-primary-500 transition-colors">
                    <FaImage className="text-3xl text-primary-500 mx-auto mb-3" />
                    <p className="text-slate-700 mb-1">Click to upload image</p>
                    <p className="text-sm text-slate-500">PNG, JPG up to 5MB</p>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, selectedProjectId)}
                    className="hidden"
                    id="project-image-upload"
                  />
                </label>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => document.getElementById('project-image-upload').click()}
                  className="flex-1 bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                >
                  Select Image
                </button>
                <button
                  onClick={() => setShowImageModal(false)}
                  className="flex-1 border-2 border-slate-300 text-slate-700 py-3 rounded-lg font-semibold hover:border-slate-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
       
      

      {/* Project Detail Modal */}
      <AnimatePresence>
        {showDetailModal && selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowDetailModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-3xl font-bold text-slate-800">
                  {selectedProject.title}
                </h3>
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="text-slate-500 hover:text-slate-700 p-2"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Project Image */}
                <div className="rounded-xl overflow-hidden">
                  <img 
                    src={getImageForProject(selectedProject.id)} 
                    alt={selectedProject.title}
                    className="w-full h-64 object-cover rounded-xl"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://via.placeholder.com/800x600/3b82f6/ffffff?text=${encodeURIComponent(selectedProject.title)}`;
                    }}
                  />
                </div>
                
                {/* Project Details */}
                <div>
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-slate-800 mb-2">Description</h4>
                    <p className="text-slate-600 leading-relaxed">
                      {selectedProject.details}
                    </p>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-slate-800 mb-2">Category</h4>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      selectedProject.category === 'graphic-design'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {selectedProject.category === 'graphic-design' ? 'Graphic Design' : 'IT Development'}
                    </span>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-slate-800 mb-2">Technologies & Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag, index) => (
                        <span
                          key={index}
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            selectedProject.category === 'graphic-design'
                              ? 'bg-blue-50 text-blue-700'
                              : 'bg-green-50 text-green-700'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-slate-200">
                <div className="flex justify-end">
                  <button
                    onClick={() => setShowDetailModal(false)}
                    className="px-6 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section id="portfolio" className="py-20 px-4 md:px-6 bg-gradient-to-b from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              My <span className="text-primary-600">Portfolio</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
              Explore my recent works with actual project images
            </p>

            {/* Filter Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap justify-center gap-3 mb-12"
            >
              {filters.map((filter) => (
                <motion.button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    activeFilter === filter.id
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {filter.icon}
                  {filter.label}
                  <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                    activeFilter === filter.id
                      ? 'bg-white/30 text-white'
                      : 'bg-primary-100 text-primary-700'
                  }`}>
                    {filter.count}
                  </span>
                </motion.button>
              ))}

              <motion.a
              href="/assets/Portfolio - M Vhicky W.pdf"
              download
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <FaDownload />
              Download Portfolio
            </motion.a>

            </motion.div>
          </motion.div>

          {/* Portfolio Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              {filteredItems.map((item, index) => {
                const hasCustomImage = projectImages[item.id];
                const imageSrc = getImageForProject(item.id);
                
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ y: -8 }}
                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 card-hover group cursor-pointer"
                    onClick={() => openDetailModal(item.id)}
                  >
                    

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.category === 'graphic-design'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {item.category === 'graphic-design' ? 'Design' : 'Development'}
                      </span>
                    </div>

                    {/* Image Section */}
                    <div className="h-48 relative overflow-hidden">
                      {hasCustomImage ? (
                        // Show actual uploaded image
                        <img 
                          src={imageSrc} 
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = `https://via.placeholder.com/400x300/${item.color.split('from-')[1].split('-')[0]}/ffffff?text=${encodeURIComponent(item.title)}`;
                          }}
                        />
                      ) : (
                        // Show gradient placeholder if no image
                        <div className={`w-full h-full bg-gradient-to-r ${item.color} relative`}>
                          <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                            <FaImage className="text-4xl text-white/80 mb-3" />
                            <span className="text-white text-center font-semibold opacity-90">
                              {item.title}
                            </span>
                          </div>
                        </div>
                      )}
                      
                      {/* View Detail Overlay */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          whileHover={{ opacity: 1, scale: 1 }}
                          className="bg-white/20 backdrop-blur-sm rounded-full p-3"
                        >
                          <FaEye className="text-2xl text-white" />
                        </motion.div>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-3">
                      <div className="mb-3">
                        <h3 className="text-xl font-bold text-slate-800 group-hover:text-primary-600 transition-colors">
                          {item.title}
                        </h3>
                      </div>
                      
                      <p className="text-slate-600 mb-4 line-clamp-2">
                        {item.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {item.tags.slice(0, 3).map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              item.category === 'graphic-design'
                                ? 'bg-blue-50 text-blue-700'
                                : 'bg-green-50 text-green-700'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                        {item.tags.length > 3 && (
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                            +{item.tags.length - 3} more
                          </span>
                        )}
                      </div>

                      {/* View Details Button */}
                      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                        <span className="text-sm text-slate-500">
                          Click to view details
                        </span>
                        <div className="flex items-center gap-2 text-primary-600 font-medium">
                          <FaEye className="text-sm" />
                          <span className="text-sm">View Details</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          
          {/* No projects found message */}
          {filteredItems.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 mx-auto mb-6 bg-slate-100 rounded-full flex items-center justify-center">
                <FaImage className="text-3xl text-slate-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-700 mb-3">No projects found</h3>
              <p className="text-slate-600 mb-6">
                No projects available for this category at the moment.
              </p>
              <button
                onClick={() => setActiveFilter('all')}
                className="px-6 py-3 bg-primary-600 text-white rounded-full font-semibold hover:bg-primary-700 transition-colors"
              >
                View All Projects
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
};

export default PortfolioSection;