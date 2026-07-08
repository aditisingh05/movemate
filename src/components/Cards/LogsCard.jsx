// src/components/Cards/LogsCard.jsx
import React from "react";
import { motion } from "framer-motion";
import { logData } from "../../assets/lists/logData.js";

const LogsCard = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-indigo-50 to-white dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-gray-100">
            Travel Statistics
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-300">
            Key metrics from your journeys, beautifully displayed.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {logData.map((log, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 flex flex-col items-center text-center"
            >

              <div className="text-indigo-600 dark:text-indigo-400 text-5xl mb-4 h-full">
                <img src={log.image} alt="" />
              </div>
              <h3 className="text-3xl font-semibold text-gray-900 dark:text-gray-100">
                {log.desc}
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                {log.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Data updates in real-time for the most accurate insights.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default LogsCard;
