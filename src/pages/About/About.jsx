// src/pages/About.jsx
import React, { useRef } from "react";
import AppLayout from "../../components/Layout/AppLayout";
import { motion } from "framer-motion";
import MoveHorVer from "../../components/Animations/MoveHorVer";
import Container3D1 from "../../components/Animations/Container3d1";
import BouncingCircle from "../../components/Animations/BouncingCircle";
import ComingText from "../../components/Animations/ComingText";
import OurMission from "./OurMission";
import OurVision from "./OurVision";
import LogsCard from "../../components/Cards/LogsCard";
import { FaArrowRight } from "react-icons/fa";

const About = () => {
  const scrollRefAbout = useRef(null);

  return (
    <div className="flex flex-col">
      {/* Hero Wave */}
      <section className="relative bg-gradient-to-br from-gray-200 via-blue-400 to-blue-00 text-white py-32 overflow-hidden">
        <svg
          className="absolute bottom-0 w-full h-24"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          {/* <!-- Simple gentle wave --> */}
          <path
            d="M0,40 C300,120 600,0 900,80  1200,160 1200,0 1200,0 L1200,120 L0,120 Z"
            fill="#ffffff"
            opacity="0.8"
          />

          {/* <!-- Luggage icon --> */}
          <text
            x="600"
            y="70"
            fill="#666666"
            fontFamily="sans-serif"
            fontWeight="600"
            fontSize="24"
            textAnchor="middle"
          >
            {/* MOVEMATE */}
          </text>
        </svg>

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-extrabold"
          >
            About MoveMate
          </motion.h1>
          <motion.p
            initial={{ y: -20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 text-lg md:text-xl max-w-2xl mx-auto"
          >
            Welcome to MoveMate—where every journey counts. Discover our story,
            mission, and the people driving our vision forward.
          </motion.p>
        </div>
      </section>

      {/* Updated Intro Section */}
      <section className="relative py-20 bg-gradient-to-br from-white to-indigo-50 dark:from-gray-900 dark:to-gray-800 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Animated Text Block */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <ComingText className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100" />
            <p className="text-lg lg:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
              MoveMate started with a simple vision: transform unused travel space into a dynamic
              community-driven network. Today, we connect thousands of travelers and senders, making every
              journey a chance to share, save, and earn.
            </p>
            <button
              onClick={() => scrollRefAbout.current?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white font-semibold rounded-full shadow-lg hover:bg-indigo-700 transition"
            >
              Learn Our Mission
              <FaArrowRight className="ml-2" />
            </button>
          </motion.div>

          {/* 3D Animation Block */}
          <Container3D1 anglex={25} angley={15} className="flex justify-center">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="w-full max-w-md h-20 md:h-30 rounded-3xl overflow-hidden shadow-2xl   flex items-center justify-center"
            >
              <div className="">

                <MoveHorVer />
              </div>
            </motion.div>
          </Container3D1>
        </div>
      </section>

      {/* Logs Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-6">
          <LogsCard />
        </div>
      </section>

      {/* CTA Scroll */}
      <section className="py-12 bg-gradient-to-br from-purple-600 to-indigo-600 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-2xl font-semibold mb-4"
          >
            Ready to Explore More?
          </motion.h2>
          <button
            onClick={() => scrollRefAbout.current?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center space-x-2 bg-white text-indigo-600 font-medium px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition"
          >
            <span>Our Mission & Vision</span>
            <FaArrowRight />
          </button>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section
        ref={scrollRefAbout}
        className="py-20 bg-white dark:bg-gray-900"
      >
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <motion.h2
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-4xl font-bold"
            >
              Our Mission
            </motion.h2>
            <OurMission />
          </div>
          <div className="space-y-6">
            <motion.h2
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl font-bold"
            >
              Our Vision
            </motion.h2>
            <OurVision />
          </div>
        </div>
      </section>
    </div>
  );
};

export default AppLayout()(About);
