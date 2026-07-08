import React, { createContext, useEffect, useState } from 'react';
import axiosInstance from '../utils/axiosInstance';
import { API_PATHS } from '../utils/apiPaths';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const getOTP = async (email) => {
    try {
      const response = await axiosInstance.get(API_PATHS.AUTH.GET_CODE(email));
      if (response.data.success === false) {
        return { message: 'Email Not Registered', success: false };
      } else {
        return { success: true };
      }
    } catch (error) {
      console.log('Error occurred in OTP:', error);
      return { success: false };
    }
  };

  const handleChangePassword = async (data) => {
    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.UPDATE_PASSWORD, { data });
      return response.data;
    } catch (error) {
      console.log('Error occurred in change password:', error);
    }
  };

  const handleChangePasswordWithUser = async (data) => {
    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.CHANGE_PASSWORD, data);
      return response.data;
    } catch (error) {
      console.log("Error occurred in changing password:", error.message);
    }
  };

  // Fetch user on mount (refresh)
  useEffect(() => {
    const accessToken = localStorage.getItem('token');
    if (!accessToken) {
      setLoading(false);
      return;
    }

    const fetchUser = async () => {
      try {
        const response = await axiosInstance.get(API_PATHS.AUTH.GET_PROFILE);
        setUser(response.data);
      } catch (error) {
        console.log("Error fetching user profile:", error.message);
        clearUser(); // optional: remove token if invalid
      } finally {
        setLoading(false); // <-- this was missing
      }
    };

    fetchUser();
  }, []);

  const updateUser = (userData) => {
    setUser(userData?.user);
    localStorage.setItem('token', userData.token);
    setLoading(false);
  };

  const clearUser = () => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('activeProfilePage');
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      setLoading,
      getOTP,
      handleChangePassword,
      handleChangePasswordWithUser,
      updateUser,
      clearUser
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
