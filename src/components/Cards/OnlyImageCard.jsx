// src/components/Cards/OnlyImageCard.jsx
import React from "react";
import ParallaxTilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import FitRandom from "../Animations/FitRandom";
import BouncingArrow from "../Animations/BouncingCircle";

const OnlyImageCard = ({ handleBounceClick }) => {
  return (
    <div className="w-full  md:px-10 ">
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-6xl font-thin">What We Provide</h2>
        <motion.hr
          initial={{ width: 0 }}
          animate={{ width: '3rem' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="h-0.5 bg-gray-300 dark:bg-gray-600 mx-auto mt-4"
        />
      </motion.div>

      {/* Full-Width Tilt Card */}
      <ParallaxTilt
        glareEnable
        glareMaxOpacity={0.15}
        tiltMaxAngleX={1}
        tiltMaxAngleY={1}
        className="w-full "
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative w-full   bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row p-16"
        >
          {/* Animated Background */}
          <div className="absolute inset-0 -z-10 opacity-20">
            <FitRandom />
          </div>

          {/* Box 1: Travel Partnerships */}
          <div className="flex-1 bg-gray-50 dark:bg-gray-700 rounded-xl p-6 m-2">
            <h3 className="text-xl font-semibold mb-3">
              Secure Travel Partnerships
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Connect with verified travelers and shippers for safe and reliable
              luggage handoffs. Every partnership is rated for trust and
              transparency.
            </p>
            <button
              onClick={handleBounceClick}
              className="px-5 py-2 text-sm font-medium rounded-full bg-black text-white hover:bg-blue-400 transition"
            >
              Explore Travel Services
            </button>
          </div>

          {/* Center Arrow */}
          <div className="flex-none flex justify-center items-center m-2">
            <BouncingArrow handleClick={handleBounceClick} />
          </div>

          {/* Box 2: Logistics Solutions */}
          <div className="flex-1 bg-gray-50 dark:bg-gray-700 rounded-xl p-6 m-2">
            <h3 className="text-xl font-semibold mb-3">
              Flexible Logistics Solutions
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Manage your shipments with customizable routes, live tracking, and
              on-demand pickup. Optimize your delivery flow end-to-end.
            </p>
            <button
              onClick={handleBounceClick}
              className="px-5 py-2 text-sm font-medium rounded-full bg-black text-white hover:bg-blue-400 transition"
            >
              Discover Logistics Options
            </button>
          </div>
        </motion.div>
      </ParallaxTilt>
    </div>
  );
};

export default OnlyImageCard;
