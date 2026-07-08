// src/pages/Home.jsx
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import OnlyImageCard from "../../components/Cards/OnlyImageCard";
import Suggestion from "../../components/Cards/Suggestion";
import AppLayout from "../../components/Layout/AppLayout";
import { useNavigate } from "react-router-dom";
import BG_IMAGE from '../../../public/BG_IMAGE.png';

// Tiny typewriter for hero text
function Typewriter({ words, speed = 100, pause = 1500 }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    if (charIndex < words[wordIndex].length) {
      const t = setTimeout(() => setCharIndex(i => i + 1), speed);
      return () => clearTimeout(t);
    }
  }, [charIndex, words, wordIndex, speed]);

  useEffect(() => {
    if (charIndex === words[wordIndex].length) {
      const t = setTimeout(() => {
        setWordIndex(w => (w + 1) % words.length);
        setCharIndex(0);
      }, pause);
      return () => clearTimeout(t);
    }
  }, [charIndex, pause, words.length, wordIndex]);

  useEffect(() => {
    const t = setInterval(() => setBlink(b => !b), 500);
    return () => clearInterval(t);
  }, []);

  return (
    <span className="whitespace-pre font-extrabold">
      {words[wordIndex].slice(0, charIndex)}
      <span style={{ opacity: blink ? 1 : 0 }}>|</span>
    </span>
  );
}

const Home = () => {
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const handleArrowClick = () => scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  const handleGotoAbout = () => navigate("/about");

  return (
    <div className="flex flex-col min-h-screen   text-gray-900 dark:text-gray-100">
      {/* Hero Section */}
      <div className="relative h-screen overflow-hidden">
        <img
          src={BG_IMAGE}
          alt="MoveMate Hero Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-40" />
        <div className="relative z-10 flex flex-col justify-center items-start h-full px-8 md:px-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-5xl md:text-7xl text-white"
          >
            <Typewriter words={["Welcome to", "MoveMate"]} />
          </motion.div>
          <motion.button
            onClick={() => navigate("/search")}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, type: "spring", stiffness: 120 }}
            className="mt-8 px-8 py-3 rounded-full bg-black  text-white font-semibold shadow-lg hover:shadow-xl"
          >
            Get Started
          </motion.button>
        </div>
      </div>

      {/* Separator */}
      <div className="flex  justify-center py-4">
        <hr className="w-5/6 border-gray-300 dark:border-gray-600 my-20" />
      </div>

      {/* Full-Width Image Card Section */}
      <div className="w-screen overflow-x-hidden py-16">
        <OnlyImageCard handleBounceClick={handleArrowClick} />
      </div>

      {/* Why MoveMate Section */}
      <div className="px-4 sm:px-10 md:px-20 lg:px-40 mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-semibold mb-8"
        >
          Why MoveMate?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { title: "Peer-to-Peer Connections", description: "Match travelers with senders for seamless luggage handoffs." },
            { title: "Real-Time Tracking", description: "Stay updated with live location and status of every parcel." },
            { title: "Secure Payments", description: "Encrypted payments via Razorpay ensure your funds are safe." },
            { title: "Community Ratings", description: "Build trust with ratings and reviews on both sides." },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.3, duration: 0.8, ease: "easeOut" }}
              className="p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl shadow"
            >
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div
        ref={scrollRef}
        className="relative py-24 bg-gradient-to-br from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800 overflow-hidden"
      >
        <svg className="absolute top-0 left-0 w-full h-20" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path
            fill="#ffffff"
            d="M0,64L48,106.7C96,149,192,235,288,250.7C384,267,480,213,576,192C672,171,768,181,864,165.3C960,149,1056,107,1152,122.7C1248,139,1344,213,1392,250.7L1440,288L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          />
        </svg>
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center text-4xl sm:text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-500"
          >
            Our Mission & Vision
          </motion.h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="p-8 bg-white dark:bg-gray-700 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition"
              >
                <h3 className="text-xl font-semibold mb-2 text-center">Our Mission</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center">
                  Empower communities by connecting travelers and senders in a secure,
                  transparent ecosystem—unlocking value from every journey.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="p-8 bg-white dark:bg-gray-700 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition"
              >
                <h3 className="text-xl font-semibold mb-2 text-center">Our Vision</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center">
                  Become the world’s most trusted peer-to-peer logistics platform—fueling
                  sustainable travel and shared prosperity.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="p-8 bg-white dark:bg-gray-700 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition"
              >
                <h3 className="text-xl font-semibold mb-2 text-center">Our Values</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center">
                  Trust, Transparency, and Innovation—everything we do is guided by these
                  three pillars.
                </p>
              </motion.div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center sm:justify-end gap-4 pt-10">
            <motion.div
              onClick={handleGotoAbout}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="flex cursor-pointer items-center space-x-2 px-8 py-3 bg-black text-white rounded-full"
            >
              <span className="font-medium">Go to About Us</span>
              <FaArrowRight className="text-white" />
            </motion.div>
            <motion.button
              onClick={() => navigate("/about#team")}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="px-8 py-3 border-2 border-black text-indigo-600 rounded-full hover:bg-indigo-50 dark:hover:bg-gray-700 transition"
            >
              More About Us
            </motion.button>
          </div>
        </div>
      </div>

      {/* Suggestion Section */}
      <div className="bg-gray-50 dark:bg-gray-800 py-16">
        <div className="max-w-full mx-auto px-6 rounded-4xl">
          <Suggestion />
        </div>
      </div>
    </div>
  );
};

export default AppLayout({ founder: true, review: true })(Home);
