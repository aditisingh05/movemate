import { motion } from 'framer-motion';
import { useState } from 'react';
import { LuCircleAlert, LuLuggage } from 'react-icons/lu';
import MoveMateAesthetic from '../../components/Animations/MoveMateAsthetic';
import DropDownInput from '../../components/inputs/DropDownInput';
import ImageInput from '../../components/inputs/ImageInput';
import Input from '../../components/inputs/Input';
import AppLayout from '../../components/Layout/AppLayout';
import { cityList, states } from '../../utils/helper';
import { toast } from 'react-toastify';
import CustomDiv from '../../components/Animations/CustomDiv';
import ReverseMoveMate from '../../components/Animations/ReverseMoveMate';
import { API_PATHS } from '../../utils/apiPaths';
import axiosInstance from '../../utils/axiosInstance';
import uploadImage from '../../utils/uploadImage';
import RollingCircles from '../../components/Animations/RollingCircle';
import FlowingCircles from '../../components/Animations/FlowingBlock';
import FeaturesBlock from '../../components/Extras/FeaturesBlock';
import CustomFadeInOut from '../../components/Animations/CustomFadeInOut';
import MoveMateSlogan from '../../components/Animations/MoveMateSlogan';

const ProductPostSide = () => {
  return (
    <div className="flex flex-col gap-6 px-4 sm:px-6 md:px- lg:px-">
      {/* Headline */}
      <div className='flex flex-col gap-4'>
        <CustomDiv from='left'>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-medium leading-tight">
            <span className="border-black border-b-[1px]">Have you</span> posted your product yet?
          </h1>
        </CustomDiv>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium flex flex-wrap items-center gap-2">
          <CustomDiv from='right' className="flex flex-wrap items-center gap-2">
            <span className="border-black border-b-[1px]">Don’t be late.</span>
            <span className="border-black border-b-[1px]">Be smart</span>
            <span> and use </span>
            <span className="whitespace-nowrap font-semibold text-4xl md:text-6xl bg-clip-text text-transparent bg-[radial-gradient(circle,_#7182ff_0%,_#3cff52_100%)] bg-[length:200%_200%] animate-text-shine">
              MOVEMATE
            </span>
          </CustomDiv>
        </h2>
      </div>

      {/* Connection Info */}
      <CustomDiv>
        <h1 className='text-3xl sm:text-4xl md:text-5xl font-light'>When Will we connect??</h1>
      </CustomDiv>

      <CustomFadeInOut>
        <p className='font-light text-base sm:text-lg'>
          Once you post your product on MoveMate, we start working instantly. Our system matches your delivery details with available and trusted transporters. As soon as someone accepts your request, you’ll receive an immediate email or app notification. No waiting in the dark — we keep you updated every step of the way. From approval confirmation to pickup scheduling and live tracking, you’ll always be in the loop. In case of any delay or query, our support team is just a message away. We connect quickly, clearly, and consistently — because your time and trust matter.
        </p>
      </CustomFadeInOut>

      {/* Info Card */}

      <CustomFadeInOut>
      <div className='hidden lg:block'>
        <div className='hidden md:block'>

        <div className='flex flex-col  md:flex-row items-center border-[1px] rounded-4xl shadow-[0_-4px_12px_rgba(0,0,0,0.75)] bg-blue-100'>
          <div className='p-6 '>
            <MoveMateSlogan />
          </div>
          <p className=' text-base sm:text-lg p-6 pt-0 md:pt-6'>
            At MoveMate, we simplify product delivery by connecting you with trusted transporters across India. Whether you're shipping from Patna to Dhanbad or anywhere else, our platform ensures secure handling, real-time updates, and prompt notifications. Once you post your product, our team notifies you via email when a transporter accepts your request—no delays, no confusion. We verify all transporters, ensuring your items are in reliable hands. With 24/7 support, transparent communication, and a commitment to timely delivery, MoveMate is the smart choice for individuals and businesses looking for hassle-free logistics. Post with confidence. Move with certainty.
          </p>
        </div>
        </div>

      </div>
        <div className='md:pt-8 '>
          <FeaturesBlock />
        </div>
      </CustomFadeInOut>
    </div>
  );
};

export default ProductPostSide;