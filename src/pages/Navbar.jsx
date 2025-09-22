import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-slate-900 p-4 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* App Name/Logo */}
        <Link to="/" className="text-white text-2xl font-bold font-inter tracking-wide transition-colors duration-300 hover:text-cyan-400">
          MyApp
        </Link>

        {/* Navigation Links */}
        <div className="flex space-x-6">
          <Link
            to="/login"
            className="text-gray-300 hover:text-white transition-colors duration-300 font-medium px-3 py-2 rounded-md"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="text-gray-300 hover:text-white transition-colors duration-300 font-medium px-3 py-2 rounded-md"
          >
            Signup
          </Link>
          <Link
            to="/admin-login"
            className="bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300"
          >
            Admin Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
