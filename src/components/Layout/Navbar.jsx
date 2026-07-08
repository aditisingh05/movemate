import { useContext, useEffect, useRef, useState } from 'react';
import { HiOutlineDotsVertical } from 'react-icons/hi';
import { LuMapPinPlus, LuUser } from 'react-icons/lu';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const menuItems = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About Us' },
  { path: '/travel-services', label: 'Travel Services' },
  { path: '/product-service', label: 'Product Service' },
  { path: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const toggleRef = useRef(null);
  const { user } = useContext(AuthContext);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(prev => !prev);

  // Close dropdown when clicking outside of it or the toggle button
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        toggleRef.current &&
        !toggleRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  return (
    <div className="px-2 z-50 sticky top-1.5">
      {/* Navbar */}
      <div className="navbar bg-gray-900 px-6 rounded-2xl py-3 shadow-lg flex justify-between items-center">
        {/* Logo */}
        <Link to="/">
          <div className="flex items-center gap-2">
            <LuMapPinPlus size={30} className="text-white" />
            <span className="text-2xl font-bold text-white">MOVEMATE</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-8 items-center text-lg font-medium text-white">
          {menuItems.map(({ path, label }) => (
            <Link
              key={path}
              to={path}
              className={`transition-transform hover:scale-105 p-1 ${
                isActive(path) ? 'bg-blue-500/90 rounded-full px-2' : ''
              }`}
            >
              {label}
            </Link>
          ))}
          {user ? (
            <Link to="/profile">
              <LuUser size={24} />
            </Link>
          ) : (
            <Link to="/auth">
              <button className="btn btn-primary">Login</button>
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center text-white lg:hidden gap-4">
          {user ? (
            <Link to="/profile">
              <LuUser size={24} />
            </Link>
          ) : (
            <Link to="/auth">
              <button className="btn btn-primary">Login</button>
            </Link>
          )}
          <button ref={toggleRef} onClick={toggleMenu} className="btn btn-ghost">
            <HiOutlineDotsVertical size={25} />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            ref={dropdownRef}
            key="mobile-dropdown"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white text-gray-800 shadow-xl rounded-b-lg overflow-hidden"
          >
            <ul className="flex flex-col divide-y divide-gray-200">
              {menuItems.map(({ path, label }) => (
                <li key={path}>
                  <Link
                    to={path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-6 py-3 hover:bg-indigo-100 transition ${
                      isActive(path) ? 'bg-indigo-100 font-semibold' : ''
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                {user ? (
                  <Link
                    to="/profile"
                    onClick={() => setIsOpen(false)}
                    className="block px-6 py-3 hover:bg-indigo-100 transition"
                  >
                    Profile
                  </Link>
                ) : (
                  <Link
                    to="/auth"
                    onClick={() => setIsOpen(false)}
                    className="block px-6 py-3 hover:bg-indigo-100 transition"
                  >
                    Login
                  </Link>
                )}
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
