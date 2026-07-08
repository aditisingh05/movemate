// src/components/Cards/ProfileInfoCard.jsx
import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import Container3D1 from '../Animations/Container3d1';
// import defaultAvatar from '../../assets/images/defaultAvatar.png';
import defaultAvatar from '../../assets/images/reviewUser.jpg';


const ProfileInfoCard = () => {
  const { user } = useContext(AuthContext);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg max-w-4xl mx-auto"
    >
      <div className="flex flex-col md:flex-row items-center gap-8">
        <Container3D1>
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden shadow-xl">
            <img
              src={user?.profilePictureUrl || defaultAvatar}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </Container3D1>

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl font-semibold text-gray-900 dark:text-gray-100">
            {user?.name || 'Your Name'}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            {user?.email || 'email@example.com'}
          </p>
          <div className="mt-4 flex justify-center md:justify-start space-x-4">
            <InfoBadge label="Phone" value={user?.phoneNo || 'N/A'} />
            <InfoBadge label="City" value={user?.address?.city || 'N/A'} />
            <InfoBadge label="State" value={user?.address?.state || 'N/A'} />
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6">
        <StatCard title="Trips Completed" value={user?.stats?.trips || 0} />
        <StatCard title="Luggage Delivered" value={user?.stats?.luggage || 0} />
        <StatCard title="Rating" value={user?.stats?.rating || 'N/A'} />
        <StatCard title="Joined" value={new Date(user?.createdAt).toLocaleDateString()} />
      </div>
    </motion.div>
  );
};

const InfoBadge = ({ label, value }) => (
  <div className="bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-full">
    <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
    <p className="text-md font-medium text-gray-800 dark:text-gray-100">{value}</p>
  </div>
);

const StatCard = ({ title, value }) => (
  <div className="bg-indigo-50 dark:bg-indigo-900 p-4 rounded-xl text-center shadow-inner">
    <p className="text-lg font-bold text-indigo-600 dark:text-indigo-300">{value}</p>
    <p className="text-sm text-indigo-500 dark:text-indigo-400 mt-1">{title}</p>
  </div>
);

export default ProfileInfoCard;
