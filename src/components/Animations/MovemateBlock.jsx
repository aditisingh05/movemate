// src/components/Animations/MovemateBlock.jsx
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { changeorder } from '../../utils/helper';

const MovemateBlock = () => {
  const [text, setText] = useState('MOVEMATE!');

  useEffect(() => {
    const interval = setInterval(() => setText((t) => changeorder(t)), 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-4 gap-4 p-6 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl shadow-xl">
      {text.split('').map((char, idx) => (
        <motion.div
          key={idx}
          className="flex items-center justify-center h-16 w-16 bg-white bg-opacity-20 rounded-lg text-2xl font-bold text-white"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: idx * 0.1, duration: 0.5 }}
          whileHover={{ scale: 1.1, boxShadow: '0 0 10px rgba(255,255,255,0.7)' }}
        >
          {char}
        </motion.div>
      ))}
    </div>
  );
};

export default MovemateBlock;
