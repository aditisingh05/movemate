// src/pages/Profile.jsx
import React, { useState, useEffect } from "react";
import { FaUserEdit, FaHistory, FaCog } from "react-icons/fa";
import EditProfileCard from "../../components/Cards/EditProfileCard";
import LuggageHistoryCard from "../../components/Cards/LuggageHistoryCard";
import ProfileInfoCard from "../../components/Cards/ProfileInfoCard";
import FullBgLayout from "../../components/Layout/FullBgLayout";
import Settings from "./Settings";
import TravelProfile from "./TravelProfile";

const tabs = [
  { key: "profile", label: "Profile", icon: <FaUserEdit /> },
  { key: "settings", label: "Settings", icon: <FaCog /> },
  { key: "travellerHistory", label: "Travel History", icon: <FaHistory /> },
  { key: "luggageHistory", label: "Luggage History", icon: <FaHistory /> },
];

const Profile = () => {
  const [activeTab, setActiveTab] = useState(
    localStorage.getItem("activeProfilePage") || "profile"
  );
  const [editMode, setEditMode] = useState(
    localStorage.getItem("isEditProfile") === "true"
  );

  useEffect(() => {
    localStorage.setItem("activeProfilePage", activeTab);
    localStorage.setItem("isEditProfile", editMode);
  }, [activeTab, editMode]);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gradient-to-br from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Sidebar */}
      <aside className="w-full lg:w-1/4 bg-white dark:bg-gray-800 shadow-lg p-6 flex flex-wrap lg:flex-col gap-4">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-lg font-medium transition-all 
              ${activeTab === tab.key ? 'bg-indigo-600 text-white shadow-inner' : 'bg-gray-100 text-gray-700 hover:bg-indigo-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-indigo-900'}
            `}
          >
            <span className="text-xl">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-extrabold uppercase tracking-wider">
            {tabs.find((t) => t.key === activeTab).label}
          </h1>
          {activeTab === 'profile' && (
            <button
              onClick={() => setEditMode((prev) => !prev)}
              className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2 rounded-full hover:bg-indigo-700 transition-shadow shadow-md"
            >
              <FaUserEdit />
              <span>{editMode ? 'Cancel' : 'Edit'} Profile</span>
            </button>
          )}
        </div>

        <section className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
          {activeTab === 'profile' && (
            editMode ? (
              <EditProfileCard onSave={() => setEditMode(false)} />
            ) : (
              <ProfileInfoCard />
            )
          )}

          {activeTab === 'settings' && <Settings />}
          {activeTab === 'travellerHistory' && <TravelProfile />}
          {activeTab === 'luggageHistory' && <LuggageHistoryCard />}
        </section>
      </main>
    </div>
  );
};

export default FullBgLayout()(Profile);
