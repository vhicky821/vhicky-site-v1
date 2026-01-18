import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaEnvelope, FaPhone } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Let's Work <span className="text-primary-600">Together</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Ready to bring your ideas to life with stunning visual designs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.a
            href="https://wa.me/62895635871631"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-8 rounded-2xl shadow-lg text-center card-hover group"
          >
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-200 transition-colors">
              <FaWhatsapp className="text-3xl text-primary-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">WhatsApp</h3>
            <p className="text-slate-600">+62 895 6358 71631</p>
          </motion.a>

          <motion.a
            href="mailto:vhickywahyudhy01@gmail.com"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-8 rounded-2xl shadow-lg text-center card-hover group"
          >
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-200 transition-colors">
              <FaEnvelope className="text-3xl text-primary-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Email</h3>
            <p className="text-slate-600">vhickywahyudhy01@gmail.com</p>
          </motion.a>

          <motion.a
            href="tel:+6281549041302"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-8 rounded-2xl shadow-lg text-center card-hover group"
          >
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-200 transition-colors">
              <FaPhone className="text-3xl text-primary-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Phone</h3>
            <p className="text-slate-600">+62 815 4904 1302</p>
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-slate-600 mb-4">
            I'm available for freelance projects and full-time opportunities
          </p>
          <p className="text-xl font-semibold text-primary-600">
            Let's create something amazing together!
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;