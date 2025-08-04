"use client";
import { useState, useRef, useEffect } from "react";
import { FaBell, FaUserCircle, FaCog, FaSignOutAlt, FaSearch } from "react-icons/fa";

export default function UserNavbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="bg-white shadow-md p-3 flex justify-between items-center fixed w-full top-0 z-5 ml-6">
      {/* ✅ Left Side - Search Bar */}
      <div className="flex items-center w-full md:w-1/3">
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search..."
            className="w-full border border-gray-300 rounded-md pl-10 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <FaSearch className="absolute top-3 left-3 text-gray-400" />
        </div>
      </div>

      {/* ✅ Right Side Icons */}
      <div className="flex items-center gap-5 ml-4 mr-54">
        {/* Notification Bell */}
        <button className="relative text-gray-600 hover:text-blue-500">
          <FaBell size={20} />
          <span className="absolute top-0 right-0 bg-red-500 text-white text-xs px-1 rounded-full">
            3
          </span>
        </button>

        {/* Profile Avatar */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2"
          >
            <img
              src="/avatar.jpg"
              alt="Profile"
              className="w-9 h-9 rounded-full border-2 border-gray-300 object-cover"
            />
          </button>

          {/* ✅ Dropdown Menu */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg py-2 z-50">
              <button className="w-full flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100">
                <FaUserCircle /> Profile
              </button>
              <button className="w-full flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100">
                <FaCog /> Settings
              </button>
              <button className="w-full flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100">
                <FaSignOutAlt /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
