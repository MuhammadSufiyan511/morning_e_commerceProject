import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/authContext.jsx';

const Navbar = () => {
  const { user, logOut, login } = useContext(AuthContext);
  
  return (
    <nav className="w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white px-8 py-4 shadow-lg">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <Link to="/">
          <h1 className="font-bold text-2xl tracking-wide cursor-pointer hover:text-yellow-300 transition">
            Simple <span className="text-yellow-300">My Products </span> Shop
          </h1>
        </Link> 

        {/* Navigation Links */}
        <div className="flex items-center gap-8">
          <Link 
            to="/" 
            className="text-lg font-medium hover:text-yellow-300 transition hover:scale-105 transform"
          >
            Home
          </Link>
          
          {user && (
            <Link 
              to="/products" 
              className="text-lg font-medium hover:text-yellow-300 transition hover:scale-105 transform"
            >
              Products
            </Link>
          )}
          
          <Link 
            to="/about" 
            className="text-lg font-medium hover:text-yellow-300 transition hover:scale-105 transform"
          >
            About
          </Link>
          
          <Link 
            to="/contact" 
            className="text-lg font-medium hover:text-yellow-300 transition hover:scale-105 transform"
          >
            Contact
          </Link>
        </div>

        {/* User Info & Auth Buttons */}
        <div className="flex items-center gap-6">
          {/* Show only if user logged in */}
          {user && (
            <p className="text-lg font-medium bg-white/20 px-4 py-1 rounded-full">
              Welcome, <span className="font-semibold">{user}</span>
            </p>
          )}

          {/* Login/Logout Buttons */}
          {!user ? (
            <div className="flex gap-3">
              <Link to="/login">
                <button className="bg-green-500 hover:bg-green-600 transition px-5 py-2 rounded-lg font-semibold shadow-md">
                  Login
                </button>
              </Link>
              <Link to="/register">
                <button className="bg-purple-500 hover:bg-purple-600 transition px-5 py-2 rounded-lg font-semibold shadow-md">
                  Register
                </button>
              </Link>
            </div>
          ) : (
            <button
              onClick={logOut}
              className="bg-red-500 hover:bg-red-600 transition px-5 py-2 rounded-lg font-semibold shadow-md"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;