import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8 text-center">
                Welcome to Our Service
            </h1>
            <p className="text-lg text-gray-600 mb-12 max-w-2xl text-center">
                Please select your access type to continue.
            </p>
            <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-8">
                
          
          
                <button
                    className="
                        w-64 px-6 py-4 
                        text-white font-semibold 
                        bg-blue-600 rounded-lg 
                        shadow-md 
                        hover:bg-blue-700 
                        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 
                        transition duration-300 ease-in-out
                    "
                >
                    <Link to="/login" className="btn">Login</Link>
                </button>

             
                <button
                    className="
                        w-64 px-6 py-4 
                        text-white font-semibold 
                        bg-green-600 rounded-lg 
                        shadow-md 
                        hover:bg-green-700 
                        focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 
                        transition duration-300 ease-in-out
                    "
                >
                    <Link to="/signup" className="btn">Signup</Link>
                </button>

               
                <button
                    className="
                        w-64 px-6 py-4 
                        text-white font-semibold 
                        bg-red-600 rounded-lg 
                        shadow-md 
                        hover:bg-red-700 
                        focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 
                        transition duration-300 ease-in-out
                    "
                >
                    <Link to="/admin-login" className="btn">Admin Login</Link>
                </button>
            </div>
        </div>
    );
};

export default Landing;