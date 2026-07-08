// src/components/Animations/MoveHorVer.jsx
import React from 'react';
import { motion } from 'framer-motion';
import Container3D1 from './Container3d1';

const items = [
  { label: 'Destiny', bg: 'bg-red-400' },
  { label: 'Future', bg: 'bg-green-400' },
  { label: 'Services', bg: 'bg-black text-white' },
  { label: 'Transport', bg: 'bg-blue-500' },
  { label: 'Income', bg: 'bg-yellow-400' },
  { label: 'Trust', bg: 'bg-gray-400' },
  { label: 'Speed', bg: 'bg-indigo-400' },
  { label: 'Robust', bg: 'bg-white text-gray-800 border' },
];

const MoveHorVer = () => (
  <div className="overflow-hidden">
    <motion.div
      className="flex gap-6 items-center"
      animate={{ x: ['0%', '-50%'] }}
      transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
    >
      {[...items, ...items].map((item, idx) => (
        <Container3D1 key={idx} anglex={10} angley={10}>
          <div 
               style={{ backgroundColor: item.bg.includes('bg-') ? undefined : undefined }} // color via class
               className={`${item.bg} px-4 py-2 rounded-full text-lg font-medium whitespace-nowrap shadow-md flex-shrink-0`}
          >
            {item.label}
          </div>
        </Container3D1>
      ))}
    </motion.div>
  </div>
);

export default MoveHorVer;
