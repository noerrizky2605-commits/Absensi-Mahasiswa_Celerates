import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaUserGraduate,
  FaHome,
  FaPlus,
} from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <FaUserGraduate className="text-white text-2xl" />
            <span className="text-white font-bold text-xl hidden sm:block">
              Absensi Mahasiswa
            </span>
            <span className="text-white font-bold text-lg sm:hidden">
              Absensi
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/"
              className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${
                isActive("/")
                  ? "bg-white text-blue-600 font-semibold"
                  : "text-white hover:bg-blue-700"
              }`}
            >
              <FaHome />
              <span>Home</span>
            </Link>
            <Link
              to="/tambah"
              className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${
                isActive("/tambah")
                  ? "bg-white text-blue-600 font-semibold"
                  : "text-white hover:bg-blue-700"
              }`}
            >
              <FaPlus />
              <span>Tambah Absensi</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            <div className="flex flex-col space-y-2">
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-all ${
                  isActive("/")
                    ? "bg-white text-blue-600 font-semibold"
                    : "text-white hover:bg-blue-700"
                }`}
              >
                <FaHome />
                <span>Home</span>
              </Link>
              <Link
                to="/tambah"
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-all ${
                  isActive("/tambah")
                    ? "bg-white text-blue-600 font-semibold"
                    : "text-white hover:bg-blue-700"
                }`}
              >
                <FaPlus />
                <span>Tambah Absensi</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
