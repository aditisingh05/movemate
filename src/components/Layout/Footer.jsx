// src/components/Layout/Footer.jsx
import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import MoveHorVer from "../Animations/MoveHorVer";
import ItemsNormalBg from "../Animations/ItemsNormalBg";

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-t from-gray-900 via-gray-800 to-gray-900 text-gray-200 pt-16 pb-8 md:pt-48 md:pb-32">
      {/* Subtle decorative background animation */}
      <div className="absolute inset-0 opacity-20 pointer-events-none pt-20 ">
        <ItemsNormalBg />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand + Call-to-Action */}
        <div className="flex flex-col items-center md:items-start space-y-6">
          <h2 className="text-4xl font-extralight tracking-widest text-white">
            MoveMate
          </h2>
          {/* <MoveHorVer /> */}
          <p className="text-sm text-gray-400">
            Unlock the power of shared journeys. Join our community today.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex justify-around md:justify-center">
          <ul className="space-y-3 text-center md:text-left">
            <li className="font-semibold text-white">Company</li>
            <li><a href="/about" className="hover:text-white transition">About Us</a></li>
            <li><a href="/careers" className="hover:text-white transition">Careers</a></li>
            <li><a href="/blog" className="hover:text-white transition">Blog</a></li>
          </ul>
          <ul className="space-y-3 text-center md:text-left">
            <li className="font-semibold text-white">Support</li>
            <li><a href="/help" className="hover:text-white transition">Help Center</a></li>
            <li><a href="/contact" className="hover:text-white transition">Contact Us</a></li>
            <li><a href="/faq" className="hover:text-white transition">FAQs</a></li>
          </ul>
        </div>

        {/* Social Icons */}
        <div className="flex flex-col items-center md:items-end space-y-4">
          <p className="font-semibold text-white">Connect with Us</p>
          <div className="flex space-x-4 text-2xl">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500">
              <FaFacebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400">
              <FaTwitter />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400">
              <FaGithub />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
              <FaLinkedin />
            </a>
          </div>
          <div className="mt-4 text-sm text-gray-500">
            © {new Date().getFullYear()} MoveMate. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
