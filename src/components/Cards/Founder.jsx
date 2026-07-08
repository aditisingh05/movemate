// src/components/Cards/Founders.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaLinkedin, FaTwitter } from 'react-icons/fa';
import ParallaxTilt from 'react-parallax-tilt';
import founderList  from '../../assets/lists/founder';

const FounderCard = ({ item }) => (
  <ParallaxTilt
    glareEnable
    glareMaxOpacity={0.15}
    tiltMaxAngleX={8}
    tiltMaxAngleY={8}
    className="w-full bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 flex flex-col items-center text-center"
  >
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mb-3 w-20 h-20 rounded-full overflow-hidden border-2 border-indigo-500"
    >
      <img src={item.image} alt={item.name} className="object-cover w-full h-full" />
    </motion.div>
    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
      {item.name}
    </h3>
    <p className="text-xs text-indigo-600 dark:text-indigo-300 mb-2">
      {item.role}
    </p>
    <p className="text-gray-700 dark:text-gray-300 text-xs mb-3 leading-snug">
      {item.bio}
    </p>
    <div className="flex space-x-2">
      {item.facebook && (
        <a href={item.facebook} target="_blank" rel="noreferrer">
          <FaFacebook className="text-indigo-500 hover:text-indigo-700 w-4 h-4" />
        </a>
      )}
      {item.twitter && (
        <a href={item.twitter} target="_blank" rel="noreferrer">
          <FaTwitter className="text-blue-400 hover:text-blue-600 w-4 h-4" />
        </a>
      )}
      {item.linkedin && (
        <a href={item.linkedin} target="_blank" rel="noreferrer">
          <FaLinkedin className="text-blue-700 hover:text-blue-900 w-4 h-4" />
        </a>
      )}
    </div>
  </ParallaxTilt>
);

const Founders = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-12 bg-gray-50 dark:bg-gray-900 rounded-t-2xl overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          initial={{ y: -30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-center text-gray-900 dark:text-gray-100 mb-10"
        >
          Meet Our Founders
        </motion.h2>
        {/* Responsive Grid: first spans two columns on mobile, then three columns on md+ */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {founderList.map((f, i) => (
            <div
              key={i}
              className={
                i === 0
                  ? 'col-span-2 md:col-span-1'
                  : 'col-span-1'
              }
            >
              <FounderCard item={f} />
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Founders;
