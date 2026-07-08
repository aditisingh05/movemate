// src/components/Cards/ShowReview.jsx
import React from 'react';
import { FaStar, FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';

const ShowReview = ({ item }) => {
  return (
    <div
      className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg shadow-md border border-gray-300 dark:border-gray-600 relative font-sans"
      style={{
        backgroundImage: "url('/images/subtle-paper-texture.png')",
        backgroundBlendMode: 'multiply',
        backgroundSize: 'cover',
      }}
    >
      {/* Top Quote Icon */}
      <FaQuoteLeft className="absolute top-2 left-2 text-gray-500 text-sm" />

      {/* Reviewer Image */}
      <div className="flex justify-center mb-3">
        <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gray-400">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Name & Rating */}
      <div className="text-center mb-3">
        <h3 className="text-lg font-medium text-gray-800 dark:text-gray-100">
          {item.name}
        </h3>
        <div className="flex justify-center mt-1">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={`h-3 w-3 mx-0.5 ${i < Math.floor(item.rating) ? 'text-indigo-500' : 'text-gray-300'}`}
            />
          ))}
        </div>
      </div>

      {/* Review Text */}
      <p className="text-sm text-gray-700 dark:text-gray-200 mb-3 leading-snug">
        {item.description}
      </p>

      {/* Date & Bottom Quote */}
      <div className="flex justify-between items-center text-xs text-gray-600 dark:text-gray-400">
        <span>{new Date(item.date).toLocaleDateString()}</span>
        <FaQuoteRight className="text-gray-500 text-sm" />
      </div>
    </div>
  );
};

export default ShowReview;