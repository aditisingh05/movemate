// src/pages/OurMission.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaBullseye, FaUsers, FaHandshake } from 'react-icons/fa';

const OurMission = () => {
  return (
    <section className="relative py-16 bg-white dark:bg-gray-900 overflow-hidden">
      {/* Decorative Accent */}
      <div className="absolute  top-0 right-0 w-72 h-72 bg-green-500 opacity-10 rounded-full transform translate-x-1/3 -translate-y-1/3" />

      <div className="relative max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Text Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-gray-100">
            Our Mission
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            We aim to revolutionize travel and delivery by creating a secure,
            peer-driven platform that maximizes efficiency, fosters community,
            and champions sustainability.
          </p>
          {/* Mission Pillars */}
          <ul className="space-y-6">
            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex items-start gap-4"
            >
              <FaBullseye className="w-6 h-6 text-green-500 mt-1" />
              <span>
                <strong>Precision & Quality</strong> — Ensuring reliable,
                on-time service with stringent standards.
              </span>
            </motion.li>
            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex items-start gap-4"
            >
              <FaUsers className="w-6 h-6 text-blue-500 mt-1" />
              <span>
                <strong>Community Collaboration</strong> — Empowering users to
                co-create solutions and share experiences.
              </span>
            </motion.li>
            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex items-start gap-4"
            >
              <FaHandshake className="w-6 h-6 text-yellow-500 mt-1" />
              <span>
                <strong>Trust & Transparency</strong> — Fostering a safe,
                open ecosystem built on integrity.
              </span>
            </motion.li>
          </ul>
        </motion.div>

        {/* Illustration Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex justify-center lg:justify-end"
        >
          <div className="w-44 h-44 bg-gradient-to-br from-green-400 to-blue-400 rounded-full flex items-center justify-center shadow-2xl">
            <FaBullseye className="w-24 h-24 text-white" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OurMission;
