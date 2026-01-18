import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaStar, FaCheckCircle } from 'react-icons/fa';

const Experience = () => {
  const experiences = [
    {
      company: "PT. KHALID TIALAM BAGEUR",
      position: "Admin Support",
      period: "May 2025 - Present",
      location: "Jakarta, Indonesia",
      description: "Handle admin needs, Content social media, and create herbal stock.",
      achievements: [
        "Providing good service to customers",
        "Handling incoming orders from social media",
        "Creating content for social media needs"
      ]
    },
    {
      company: "PT. AIM TRAINING CENTER",
      position: "Graphic Designer & IT Officer",
      period: "January 2022 - May 2025",
      location: "Jakarta, Indonesia",
      description: "Created visual content for various digital platforms and managed brand identities for startups.",
      achievements: [
        "Design and develop digital and print marketing materials (brochures, posters, banners, infographics) that successfully increased brand engagement by 10%",
        "Create visual identity and branding guidelines for the company to increase brand recognition",
        "Actively participate in brainstorming design concepts and implementing feedback to optimize user experience"
      ]
    },
    
  ];

  const skills = [
    { name: "Adobe Photoshop", level: "Expert" },
    { name: "Figma", level: "Proficient" },
    { name: "CorelDraw", level: "Advanced" },
    { name: "HTML, CSS & Javascript", level: "Proficient" },
    { name: "Canva", level: "Expert" },
    { name: "Print Design", level: "Advanced" },
    { name: "Social Media Design", level: "Advanced" }
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <FaBriefcase className="text-primary-600 text-2xl" />
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800">
              Work <span className="text-primary-600">Experience</span> & Skills
            </h2>
          </div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            My professional journey and technical competencies
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Work Experience Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-300 to-primary-600"></div>
              
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="relative mb-12 pl-16"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 top-4 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg"></div>
                  
                  {/* Experience card */}
                  <div className="bg-gradient-to-br from-white to-blue-50 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-slate-100">
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <h3 className="text-2xl font-bold text-slate-800">{exp.position}</h3>
                      <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                        {exp.company}
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-4 text-slate-600 mb-4">
                      <div className="flex items-center gap-2">
                        <FaCalendarAlt />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaMapMarkerAlt />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    
                    <p className="text-slate-600 mb-4">{exp.description}</p>
                    
                    <div className="space-y-2">
                      <h4 className="font-semibold text-slate-700">Key Achievements:</h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <FaCheckCircle className="text-primary-500 mt-1 flex-shrink-0" />
                            <span className="text-slate-600">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Skills tanpa Persentase */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-3xl shadow-lg border border-slate-100 sticky top-8">
              <h3 className="text-3xl font-bold text-slate-800 mb-8">
                Technical <span className="text-primary-600">Competencies</span>
              </h3>
              
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white p-4 rounded-xl shadow-sm border border-slate-100"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-semibold text-slate-700">{skill.name}</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                        skill.level === 'Expert' 
                          ? 'bg-green-100 text-green-700' 
                          : skill.level === 'Advanced'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-primary-100 text-primary-700'
                      }`}>
                        {skill.level}
                      </span>
                    </div>
                    
                    {/* Level Indicator dengan Ikon */}
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <motion.div
                          key={star}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: index * 0.1 + star * 0.05 }}
                          className={`text-lg ${
                            star <= (skill.level === 'Expert' ? 5 : 
                                    skill.level === 'Advanced' ? 4 : 
                                    skill.level === 'Proficient' ? 3 : 2)
                              ? 'text-primary-500'
                              : 'text-slate-300'
                          }`}
                        >
                          ★
                        </motion.div>
                      ))}
                      <span className="text-sm text-slate-500 ml-2">
                        {skill.level === 'Expert' ? 'Expert Level' :
                         skill.level === 'Advanced' ? 'Advanced Level' :
                         'Proficient Level'}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Skill Summary tanpa Angka */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-12 p-6 bg-gradient-to-r from-primary-500 to-cyan-500 rounded-2xl text-white"
              >
                <h4 className="text-xl font-bold mb-3">Design Philosophy</h4>
                <p className="opacity-90">
                  I believe in creating designs that are not only visually stunning but also 
                  strategically effective. Every pixel should serve a purpose in communicating 
                  the brand's message and engaging the target audience.
                </p>
                
                <div className="mt-4 pt-4 border-t border-white/20">
                  <div className="flex items-center gap-2">
                    <FaStar className="text-yellow-300" />
                    <span className="text-sm font-medium">Expert in Adobe Creative Suite</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <FaStar className="text-yellow-300" />
                    <span className="text-sm font-medium">Specialized in Branding & Print Design</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;