// src/components/Cards/Suggestion.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaAdjust as FaLantern, FaFeatherAlt, FaScroll } from "react-icons/fa";

import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: <FaLantern className="w-8 h-8 text-gray-700" />,
    title: "Timeless Craftsmanship",
    desc: "Every aspect of our service is sculpted with precision and care.",
  },
  {
    icon: <FaFeatherAlt className="w-8 h-8 text-gray-700" />,
    title: "Artisan Touch",
    desc: "Personalized support that flows as elegantly as hand-carved marble.",
  },
  {
    icon: <FaScroll className="w-8 h-8 text-gray-700" />,
    title: "Legacy & Trust",
    desc: "Built on centuries-old traditions of reliability and honor.",
  },
];

const Suggestion = () => {
  const navigate = useNavigate();

  return (
    <section
      className="relative py-20 font-serif text-gray-800 "
      style={{
        backgroundImage: "url('/images/marble-texture.jpg')",
        backgroundSize: 'cover',
        backgroundBlendMode: 'overlay',
        backgroundColor: '#f5f5f0'
      }}
    >
      {/* Ornate Overlay */}
      <div className="absolute inset-0 bg-[rgba(245,245,240,0.8)] rounded-[60px] " />
      <div className="relative max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-wide">
            The Art of MoveMate
          </h2>
          <hr className="mt-4 w-24 border-t-2 border-gray-700 mx-auto" />
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.2, duration: 0.7 }}
              className="bg-[rgba(255,255,255,0.85)] rounded-lg p-6 shadow-inner border border-gray-300"
            >
              <div className="mb-4">
                {f.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-2">{f.title}</h3>
              <p className="text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Call To Action */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="mb-6 italic">"Elevate every journey into a masterpiece."</p>
          <button
            onClick={() => navigate('/contact')}
            className="inline-flex items-center space-x-2 px-8 py-3 bg-gray-800 text-white rounded-full border-2 border-gray-700 hover:bg-gray-700 transition-shadow shadow-md hover:shadow-lg"
          >
            <span>Speak with a Maestro</span>
            <FaArrowRight />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Suggestion;
