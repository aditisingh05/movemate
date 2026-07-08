// src/components/Cards/Review.jsx
import React, { useRef } from "react";
import { reviewList } from "../../assets/lists/review";
import ShowReview from "./ShowReview";
import { motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Review = () => {
  const scrollRef = useRef(null);

  const scroll = (offset) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <section className="mt-20 mb-10 py-12 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
      {/* Heading */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100">
          Customer Reviews
        </h2>
        <motion.hr
          initial={{ width: 0 }}
          animate={{ width: '4rem' }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-4 h-1 bg-black-600 rounded-full"
        />
        <p className="mt-4 text-gray-600 dark:text-gray-300 italic">
          What our users are saying about MoveMate
        </p>
      </div>

      {/* Carousel */}
      <div className="relative">
        {/* Left Arrow */}
        <button
          onClick={() => scroll(-300)}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black text-white p-2 rounded-full shadow hover:bg-indigo-700 transition z-10"
          aria-label="Scroll left"
        >
          <FaChevronLeft />
        </button>

        {/* Scrollable Cards */}
        <div
          ref={scrollRef}
          className="flex space-x-6 overflow-x-auto scroll-snap-x snap-mandatory scrollbar-hide py-4"
        >
          {reviewList.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="snap-start flex-shrink-0 w-72 sm:w-80 bg-gray-50 dark:bg-gray-800 rounded-xl p-4 shadow-md"
            >
              <ShowReview item={item} />
            </motion.div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll(300)}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-black text-white p-2 rounded-full shadow hover:bg-indigo-700 transition z-10"
          aria-label="Scroll right"
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
};

export default Review;
