import React, { useContext, useState } from 'react';
import Input from '../../components/inputs/Input';
import RotatedBlocks from '../../components/Animations/RotatedBlocks';
import { motion } from 'framer-motion';
import MovemateBlock from '../../components/Animations/MovemateBlock';
import Navbar from '../../components/Layout/Navbar';
import MovingMoveMate from '../../components/Animations/MovingMoveMate';
import { validateEmail } from '../../utils/helper';
import Container3D from '../../components/Animations/Container3D';
import axiosInstance from '../../utils/axiosInstance';
import { AuthContext } from '../../context/AuthContext';
import { API_PATHS } from '../../utils/apiPaths.js';
import { Link, useNavigate } from 'react-router-dom';
import AppLayout from '../../components/Layout/AppLayout.jsx';

const Register = ({ page, setPage }) => {
  const [flipped, setFlipped] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phoneNo, setPhoneNo] = useState('');
  const [error, setError] = useState('');
  const [buttonLoading, setButtonLoading] = useState(false); // 👈 local button loading state

  const { updateUser, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    const trimmedFullName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();
    const trimmedPhone = phoneNo.trim();

    if (!trimmedFullName) return setError('Please Enter Full Name');
    if (!trimmedPhone || trimmedPhone.length !== 10) return setError('Please Enter a valid Phone No');
    if (!validateEmail(trimmedEmail)) return setError('Please Enter a valid Email address');
    if (!trimmedPassword || trimmedPassword.length < 8) return setError('Password must be at least 8 characters');

    setError('');
    setButtonLoading(true); // ✅ Start local loading

    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        email: trimmedEmail,
        name: trimmedFullName,
        phoneNo: trimmedPhone,
        password: trimmedPassword
      });

      const { token } = response.data;
      if (token) {
        localStorage.setItem('token', token);
        updateUser(response.data);
        navigate('/', { replace: true });
      }
    } catch (error) {
      console.log("Error occurred in signUp:", error.message);
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setButtonLoading(false); // ✅ End local loading
    }
  };

  return (
    <>
      
      {/* Auto-flipping heading */}
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative transition-transform duration-700 flex items-center justify-center h-20 pt-2"
      >
        <MovingMoveMate />
      </motion.div>

      {/* Register Section */}
      <motion.div
        className="flex flex-col md:flex-row items-center justify-center gap-10 px-6 py-12 bg-gray-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {/* Register Form */}
        <div className="w-full max-w-md border-2 border-gray-300 p-6 rounded-xl shadow-[0_-4px_12px_rgba(0,0,0.15,0.15)] bg-slate-200">
          <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>

          <div className="mb-4">
            <Input
              value={email}
              onChange={({ target }) => setEmail(target.value)}
              label="Email Address"
              placeholder="john@gmail.com"
              type="text"
            />
          </div>
          <div className="mb-4">
            <Input
              value={fullName}
              onChange={({ target }) => setFullName(target.value)}
              label="Full Name"
              placeholder="Aditya Bharti"
              type="text"
            />
          </div>
          <div className="mb-4">
            <Input
              value={phoneNo}
              onChange={({ target }) => setPhoneNo(target.value)}
              label="Phone No"
              placeholder="7562062339"
              type="text"
            />
          </div>
          <div className="mb-6">
            <Input
              value={password}
              onChange={({ target }) => setPassword(target.value)}
              placeholder="Min 8 Characters"
              label="Password"
              type="password"
            />
          </div>

          {/* 👇 Register Button with spinner */}
          <button
            className={`btn btn-primary w-full flex items-center justify-center gap-2 ${
              buttonLoading ? 'opacity-70 cursor-not-allowed' : ''
            }`}
            onClick={handleRegister}
            disabled={buttonLoading}
          >
            {buttonLoading && (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            )}
            {buttonLoading ? 'Registering...' : 'Register'}
          </button>

          <p className="text-[13px] text-slate-800 mt-3">
            Already have an account?{' '}
            <button
              className="font-medium text-primary underline cursor-pointer"
              onClick={() => {
                setPage('login');
              }}
            >
              Login
            </button>
          </p>

          {error && <p className="text-red-500 mt-4 text-sm">{error}</p>}
        </div>

        {/* Right: Animation */}
        {/* <motion.div
          className="relative w-full h-full transition-transform duration-700"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 1 }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <Container3D anglex={0.1} angley={0.1}>
            <MovemateBlock />
          </Container3D>
        </motion.div> */}
      </motion.div>
    </>
  );
};

export default AppLayout()(Register) ;
