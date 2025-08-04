"use client";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Link from "next/link";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async () => {
    if (!username || !email || !password) {
      toast.error("Please fill all the fields");
      return;
    }

    try {
      // ✅ Send role = "user" by default
      const response = await axios.post('/api/Auth/Signup', {
        username,
        email,
        password,
        role: "user"
      });

      if (response.status === 200 || response.status === 201) {
        const { user } = response.data;

        // ✅ Store role in sessionStorage
        sessionStorage.setItem("role", user.role || "user");

        toast.warning("Signup successful!");
        console.log(response.data);

        setTimeout(() => {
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
    <div className="flex min-h-screen items-center justify-center bg-white p-4 ">
      <div className="flex flex-col md:flex-row w-full h-full max-w-4xl bg-white rounded-sm shadow-lg overflow-hidden animate-flip-up animate-once">
        <ToastContainer position="top-center" autoClose={3000} hideProgressBar={false}  />

        {/* Left Column - Image */}
        <div className="w-full md:w-1/2">
          <img
            src="/image/mobile.jpg"
            alt="Signup"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right Column - Form */}
        <div className="w-full md:w-1/2 flex flex-col justify-center p-8">
          <h1 className="text-sm font-bold text-gray-800 mb-6 text-center">
            Signup to Your Account
          </h1>

          {/* Username */}
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 border rounded-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          {/* Password */}
          <div className="mb-4 relative">
            <label className="block text-gray-700 font-medium mb-1">
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute text-amber-300 right-6 top-10 text-lg text-gray-500"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Signup Button */}
          <button
            type="button"
            onClick={handleSignup}
            className="w-full bg-yellow-400 text-black py-2 rounded-sm font-semibold hover:bg-yellow-500 transition"
          >
            Signup
          </button>

          {/* Login Link */}
          <div className="text-center mt-4">
            <span>
              Do you have an account?
              <Link href="../../../Auth/Login" className="text-yellow-400 ml-2">
                Login your Account
              </Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
