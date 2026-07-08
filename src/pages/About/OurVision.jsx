// src/components/OurVision.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaGlobeAmericas, FaHandsHelping, FaLeaf } from 'react-icons/fa';

const OurVision = () => {
  return (
    <div className="relative py-16 bg-white dark:bg-gray-900 overflow-hidden">
      {/* Decorative Background Shape */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-indigo-500 opacity-10 rounded-full" />

      <div className="relative max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="col-span-1"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-gray-100 mb-4">
            Our Vision
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            At MoveMate, we strive to create a world where travel and community unite,
            enabling people everywhere to share resources, reduce waste, and build
            lasting connections across the globe.
          </p>
          {/* Vision Pillars */}
          <ul className="space-y-6">
            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-start gap-4"
            >
              <FaGlobeAmericas className="w-6 h-6 text-indigo-500 mt-1" />
              <span>
                <strong>Global Connectivity</strong> — Bridging distances by empowering
                travelers and senders to connect seamlessly.
              </span>
            </motion.li>
            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-start gap-4"
            >
              <FaHandsHelping className="w-6 h-6 text-green-500 mt-1" />
              <span>
                <strong>Community Empowerment</strong> — Building trust through transparent
                ratings and shared experiences.
              </span>
            </motion.li>
            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-start gap-4"
            >
              <FaLeaf className="w-6 h-6 text-green-700 mt-1" />
              <span>
                <strong>Sustainable Travel</strong> — Reducing carbon footprints by
                optimizing unused luggage space and shared routes.
              </span>
            </motion.li>
          </ul>
        </motion.div>

        {/* Illustration or Decorative Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="col-span-1 flex justify-center lg:justify-end"
        >
          {/* Example decorative globe icon */}
          <div className="w-44 h-44 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center shadow-2xl">
            <FaGlobeAmericas className="w-24 h-24 text-white" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OurVision;
