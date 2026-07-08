// src/pages/Contact.jsx
import React from "react";
import AppLayout from "../../components/Layout/AppLayout";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import Container3D1 from "../../components/Animations/Container3d1";
import BouncingCircle from "../../components/Animations/BouncingCircle";
import queryImage from "../../assets/images/catQuestion.jpeg";

const Contact = () => {
  return (
    <div className="flex flex-col lg:flex-row bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Left Form & Info */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full lg:w-1/2 bg-gradient-to-br from-indigo-50 to-white dark:from-gray-800 dark:to-gray-900 p-8 sm:p-12"
      >
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Get in Touch
        </h2>
        <p className="mb-8 text-gray-700 dark:text-gray-300">
          Have a question or need support? We’re here to help. Fill out the form
          or reach us via the contact details.
        </p>

        <form className="space-y-6">
          <div>
            <label className="block mb-1 font-medium">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-3 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Message</label>
            <textarea
              rows="4"
              placeholder="Type your message..."
              className="w-full px-4 py-3 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 rounded-lg"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition"
          >
            Send Message
          </button>
        </form>

        <div className="mt-12 space-y-6">
          <div className="flex items-center gap-3">
            <FaEnvelope className="text-indigo-600 w-6 h-6" />
            <span className="font-medium">support@movemate.com</span>
          </div>
          <div className="flex items-center gap-3">
            <FaPhoneAlt className="text-indigo-600 w-6 h-6" />
            <span className="font-medium">+91 98765 43210</span>
          </div>
          <div className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-indigo-600 w-6 h-6" />
            <span className="font-medium">123 Business St, Delhi, India</span>
          </div>
        </div>
      </motion.div>

      {/* Right Image & CTA */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8"
      >
        <Container3D1 anglex={20} angley={10}>
          <img
            src={queryImage}
            alt="Contact Us"
            className="w-full max-w-md rounded-2xl shadow-2xl"
          />
        </Container3D1>

        <div className="mt-10 text-center space-y-2">
          <h3 className="text-2xl font-light">Feel Free to Connect</h3>
          <BouncingCircle handleClick={() => {}} />
        </div>
      </motion.div>
    </div>
  );
};

export default AppLayout()(Contact);