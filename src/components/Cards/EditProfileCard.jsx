// src/components/Cards/EditProfileCard.jsx
import React, { useContext, useState } from "react";
import { FaUserEdit, FaSave } from "react-icons/fa";
import { motion } from "framer-motion";
import { LuCircleAlert } from "react-icons/lu";
import { AuthContext } from "../../context/AuthContext";
import { API_PATHS } from "../../utils/apiPaths";
import axiosInstance from "../../utils/axiosInstance";
import uploadImage from "../../utils/uploadImage";
import ImageInput from "../inputs/ImageInput";

const EditProfileCard = ({ onSave }) => {
  const { user, updateUser, setLoading } = useContext(AuthContext);
  const [profile, setProfile] = useState({
    userName: user?.name || "",
    city: user?.address?.city || "",
    state: user?.address?.state || "",
    phoneNo: user?.phoneNo || "",
    previewUrl: user?.profilePictureUrl || "",
    profilePicture: null,
    profilePictureUrl: null,
    publicId: user?.publicId || "",
  });
  const [errors, setErrors] = useState([]);

  const validate = () => {
    const errs = [];
    if (!profile.userName.trim()) errs.push("Username is required.");
    if (!profile.phoneNo.trim()) errs.push("Phone number is required.");
    setErrors(errs);
    return errs.length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      setLoading(true);
      // upload image
      if (profile.profilePicture) {
        const res = await uploadImage({
          image: profile.profilePicture,
          folderName: "profile",
          publicId: profile.publicId,
        });
        profile.profilePictureUrl = res.imageUrl;
        profile.publicId = res.publicId;
      }
      // backend update
      const resp = await axiosInstance.patch(API_PATHS.AUTH.UPDATE_PROFILE, {
        name: profile.userName,
        address: { city: profile.city, state: profile.state },
        phoneNo: profile.phoneNo,
        publicId: profile.publicId,
        profilePictureUrl: profile.profilePictureUrl,
      });
      if (resp.data.success) {
        // update context
        updateUser({
          token: localStorage.getItem('token'),
          user: {
            ...resp.data.user,
          },
        });
        setErrors([]);
        onSave();
      }
    } catch (err) {
      setErrors([err.message]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg max-w-3xl mx-auto"
    >
      <h2 className="text-2xl font-semibold mb-6 text-center flex items-center justify-center gap-2 text-indigo-600">
        <FaUserEdit /> Edit Profile
      </h2>

      {errors.length > 0 && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg flex items-center gap-2">
          <LuCircleAlert className="text-lg" />
          <ul className="list-disc list-inside">
            {errors.map((err, i) => <li key={i}>{err}</li>)}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left inputs */}
        <div className="space-y-4">
          <Input label="Username" name="userName" value={profile.userName} onChange={handleChange} />
          <Input label="City" name="city" value={profile.city} onChange={handleChange} />
          <Input label="State" name="state" value={profile.state} onChange={handleChange} />
        </div>

        {/* Right inputs & image */}
        <div className="space-y-4 flex flex-col items-center">
          <ImageInput
            preview={profile.previewUrl}
            image={profile.profilePicture}
            setImage={file => setProfile(prev => ({ ...prev, profilePicture: file }))}
            setPreview={url => setProfile(prev => ({ ...prev, previewUrl: url }))}
          />
          <Input label="Phone Number" name="phoneNo" value={profile.phoneNo} onChange={handleChange} />
        </div>

        {/* Full width Save button */}
        <div className="md:col-span-2 text-center mt-4">
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-full hover:bg-indigo-700 transition-shadow shadow-md"
          >
            <FaSave /> Save Changes
          </button>
        </div>
      </form>
    </motion.div>
  );
};

const Input = ({ label, name, value, onChange }) => (
  <div className="flex flex-col">
    <label className="mb-1 font-medium text-gray-700 dark:text-gray-200">{label}</label>
    <input
      name={name}
      value={value}
      onChange={onChange}
      className="px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-gray-900 dark:text-gray-100 bg-gray-50 dark:bg-gray-700"
    />
  </div>
);

export default EditProfileCard;
