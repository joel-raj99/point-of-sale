"use client";
import { useState, useEffect } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Link from "next/link";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Reset() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // ✅ Get email from localStorage on page load
  useEffect(() => {
    const storedEmail = localStorage.getItem("email");
    if (storedEmail) {
      setEmail(storedEmail);
    }
  }, []);

  const handleResetPassword = async () => {
    if (!email || !newPassword) {
      toast.error("Please fill all the fields");
      return;
    }

    try {
      const response = await axios.post('/api/Auth/reset', {
        email,
        password: newPassword
      });

      if (response.status === 200) {
        toast.warning("Password reset successful!");
        setTimeout(() => {
          localStorage.removeItem("email"); // ✅ Clear email after reset
          window.location.href = '/Auth/Login';
        }, 1000);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong. Please try again!"
      );
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white p-4">
      <div className="flex flex-col md:flex-row w-full h-full max-w-4xl bg-white rounded-sm shadow-lg overflow-hidden">
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />

        {/* Left Column - Image */}
        <div className="w-full md:w-1/2">
          <img
            src="/image/Reset.png"
            alt="Reset Password"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right Column - Form */}
        <div className="w-full md:w-1/2 flex flex-col justify-center p-8">
          <h1 className="text-sm font-bold text-gray-800 mb-6 text-center">
            Reset Your Password
          </h1>

          {/* Email (Auto-filled from localStorage) */}
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              readOnly
              className="w-full px-4 py-2 border bg-gray-100 rounded-sm focus:outline-none cursor-not-allowed"
            />
          </div>

          {/* New Password */}
          <div className="mb-4 relative">
            <label className="block text-gray-700 font-medium mb-1">
              New Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your new password"
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-9 text-gray-500"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Reset Button */}
          <button
            type="button"
            onClick={handleResetPassword}
            className="w-full bg-yellow-400 text-black py-2 rounded-sm font-semibold hover:bg-yellow-500 transition"
          >
            Reset Password
          </button>

          <div className="text-center mt-4">
            <span>
              Remember your password?
              <Link href="/Auth/Login" className="text-yellow-400 ml-2">
                Login
              </Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
