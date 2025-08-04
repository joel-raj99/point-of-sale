"use client";
import { useEffect, useState } from "react";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import Userchart from "@/app/components/Userchart";
import UserProductTable from "@/app/components/UserProductTable";

export default function Userdashboard() {
  const stats = [
    { title: "Revenue", value: 12000, prefix: "$", progress: 75, color: "bg-blue-500" },
    { title: "Total Sales", value: 8500, progress: 65, color: "bg-green-500" },
    { title: "Total Orders", value: 1200, progress: 55, color: "bg-yellow-500" },
    { title: "Total Stock", value: 5000, progress: 80, color: "bg-purple-500" },
    { title: "Dispatch", value: 950, progress: 60, color: "bg-orange-500" },
    { title: "Delivery", value: 900, progress: 90, color: "bg-pink-500" },
  ];

  return (
    <div className="p-4 mt-12 min-h-screen bg-gray-50">
      <h1 className="text-lg font-bold mb-6">User Dashboard</h1>

      {/* ✅ Responsive Grid with Equal Heights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-xl p-5 hover:shadow-lg transition flex flex-col justify-between min-h-[160px]"
          >
            <div>
              <h2 className="text-sm font-bold mb-2">{item.title}</h2>
              <p className="flex text-sm font-bold mb-3">
                {item.prefix && item.prefix}
                <CountUp start={0} end={item.value} duration={2.5} separator="," />
              </p>
            </div>

            {/* ✅ Animated Progress Bar */}
            <div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <motion.div
                  className={`h-3 rounded-full ${item.color}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${item.progress}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                ></motion.div>
              </div>
              <p className="text-xs text-gray-500 mt-1">{item.progress}% Completed</p>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ Charts Section */}
      <div className="mt-6">
        <Userchart />
      </div>

      {/* ✅ Table Section */}
      <div className="flex flex-col mt-4">
        <UserProductTable />
      </div>
    </div>
  );
}
