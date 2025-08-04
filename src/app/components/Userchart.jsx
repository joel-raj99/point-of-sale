"use client";
import { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Userchart() {
  // ✅ Available years for dropdown
  const years = [2022, 2023, 2024, 2025];

  // ✅ State for selected year and filter type
  const [selectedYear, setSelectedYear] = useState(2025);
  const [filterType, setFilterType] = useState("monthly"); // daily | monthly | yearly

  // ✅ Example dataset for different filters
  const dataSets = {
    daily: {
      labels: Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`),
      datasets: [
        {
          label: "Sales",
          data: Array.from({ length: 30 }, () => Math.floor(Math.random() * 500)),
          backgroundColor: "#3b82f6",
        },
        {
          label: "Revenue ($)",
          data: Array.from({ length: 30 }, () => Math.floor(Math.random() * 2000)),
          backgroundColor: "#10b981",
        },
        {
          label: "Stock",
          data: Array.from({ length: 30 }, () => Math.floor(Math.random() * 1000)),
          backgroundColor: "#f59e0b",
        },
        {
          label: "Delivery",
          data: Array.from({ length: 30 }, () => Math.floor(Math.random() * 400)),
          backgroundColor: "#ef4444",
        },
      ],
    },
    monthly: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      datasets: [
        {
          label: "Sales",
          data: [1200, 1900, 3000, 2500, 3500, 4200, 3800, 4500, 5000, 4800, 5200, 6000],
          backgroundColor: "#3b82f6",
        },
        {
          label: "Revenue ($)",
          data: [8000, 12000, 15000, 13000, 17000, 20000, 19000, 22000, 25000, 24000, 26000, 30000],
          backgroundColor: "#10b981",
        },
        {
          label: "Stock",
          data: [5000, 4800, 4600, 4400, 4300, 4200, 4000, 3900, 3700, 3600, 3500, 3400],
          backgroundColor: "#f59e0b",
        },
        {
          label: "Delivery",
          data: [900, 1200, 1500, 1400, 1600, 1700, 1800, 1900, 2100, 2200, 2300, 2500],
          backgroundColor: "#ef4444",
        },
      ],
    },
    yearly: {
      labels: ["2021", "2022", "2023", "2024", "2025"],
      datasets: [
        {
          label: "Sales",
          data: [15000, 22000, 32000, 40000, 45000],
          backgroundColor: "#3b82f6",
        },
        {
          label: "Revenue ($)",
          data: [120000, 180000, 250000, 300000, 350000],
          backgroundColor: "#10b981",
        },
        {
          label: "Stock",
          data: [60000, 58000, 55000, 50000, 48000],
          backgroundColor: "#f59e0b",
        },
        {
          label: "Delivery",
          data: [15000, 20000, 25000, 30000, 35000],
          backgroundColor: "#ef4444",
        },
      ],
    },
  };

  // ✅ Chart Options
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
        labels: { font: { size: 10 } },
      },
      title: {
        display: true,
        text: `${filterType.charAt(0).toUpperCase() + filterType.slice(1)} Data - ${selectedYear}`,
        font: { size: 14 },
      },
    },
    scales: {
      x: {
        grid: { display: false },
      },
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 500,
        },
      },
    },
  };

  return (
    <div className="p-4  rounded-lg">
      <div className="flex flex-wrap gap-3 mb-4 justify-between">
        {/* Year Dropdown */}
        <select
          className="border border-cyan-300 rounded-md px-3 py-2"
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
        >
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>

        {/* Filter Type Dropdown */}
        <select
          className="border border-cyan-300 rounded-md px-3 py-2"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="daily">Daily</option>
          <option value="monthly">Monthly</option>
          <option value="yearly">Yearly</option>
        </select>
      </div>

      <div className="bg-white shadow-md rounded-xl p-3">
        <Bar data={dataSets[filterType]} options={chartOptions} />
      </div>
    </div>
  );
}
