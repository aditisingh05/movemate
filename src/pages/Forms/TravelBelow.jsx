import React from 'react';
import { motion } from 'framer-motion';
import { FaChevronDown, FaArrowDown, FaRunning } from 'react-icons/fa';
import { LuBadgeIndianRupee, LuUser } from 'react-icons/lu';
import MoveMateAesthetic from '../../components/Animations/MoveMateAsthetic';
import Container3D from '../../components/Animations/Container3D';
import CustomDiv from '../../components/Animations/CustomDiv';
import CustomFadeInOut from '../../components/Animations/CustomFadeInOut';

const TravelBelow = () => {
  return (
    <motion.div className="flex flex-col p-4 sm:p-8 lg:p-10 gap-10">
      
      {/* Section 1 */}
      <motion.div className="w-full bg-blue-100 shadow-lg flex flex-col lg:flex-row rounded-4xl p-4 gap-10">
        
        {/* Left Text */}
        <motion.div className="w-full lg:w-1/2 flex flex-col gap-4">
          <CustomDiv>
            <h1 className="text-3xl sm:text-5xl lg:text-7xl xl:text-8xl font-thin">
              When To Reconnect??
            </h1>
          </CustomDiv>
          <CustomFadeInOut>
            <p className="text-base sm:text-lg font-extralight pt-2">
              Thank you for reaching out. You can expect to reconnect with us shortly after your travel schedule is confirmed. Ideally, once you’ve finalized your departure and return dates—or have a clearer idea of your availability—we’d recommend reconnecting so we can proceed efficiently.
            </p>
          </CustomFadeInOut>
        </motion.div>

        {/* Right Feature Card */}
        <div className="w-full lg:w-1/2 flex items-center justify-center">
          <motion.div
            className="w-full sm:w-3/4 shadow-xl py-10 rounded-4xl bg-white items-center justify-center gap-6 flex flex-col"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <CustomDiv>
              <div className="flex items-center justify-center bg-slate-300 h-12 px-6 rounded-full text-md font-semibold">
                Key Features <FaArrowDown className="ml-2 animate-bounce" />
              </div>
            </CustomDiv>
            {[
              { label: 'Fast', icon: <FaRunning /> },
              { label: 'User Friendly', icon: <LuUser /> },
              { label: 'Affordable', icon: <LuBadgeIndianRupee /> },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="flex items-center gap-2 justify-center shadow-md bg-slate-200 px-6 py-2 rounded-full text-sm font-medium w-[80%]"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + idx * 0.2 }}
              >
                {item.label} {item.icon}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Section 2 */}
      <motion.div className="bg-slate-100 border border-gray-400 shadow-lg p-6 rounded-t-4xl flex flex-col lg:flex-row gap-10">
        
        {/* Left 3D Animation */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <Container3D classPassed="pt-10 sm:pt-20 w-full sm:w-4/5">
            <MoveMateAesthetic />
          </Container3D>
        </div>

        {/* Right Text */}
        <motion.div className="w-full lg:w-1/2 flex flex-col gap-5">
          <CustomDiv from="right">
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-thin">
              Why Us??
            </h1>
          </CustomDiv>
          <CustomFadeInOut>
            <p className="text-base sm:text-lg font-extralight pt-2">
              Safe travels and do let us know if we can assist in any way during your trip. We recommend reconnecting as soon as you know your travel dates so we can handle your request smoothly. In the meantime, if you’d like updates or to coordinate, feel free to message us.
            </p>
          </CustomFadeInOut>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default TravelBelow;
