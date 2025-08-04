"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { 
  FaTachometerAlt, 
  FaFileInvoiceDollar, 
  FaBoxes, 
  FaChartBar, 
  FaWarehouse, 
 
  FaChevronDown,
  FaMoneyCheckAlt
} from "react-icons/fa";

export default function UserSidebar() {
  const pathname = usePathname();

  // Dropdown states
  const [openBills, setOpenBills] = useState(false);
  const [openStocks, setOpenStocks] = useState(false);
  const [openPayments, setOpenPayments] = useState(false);

  // ✅ Auto-expand dropdowns based on current path
  useEffect(() => {
    if (pathname.startsWith("/bills")) setOpenBills(true);
    if (pathname.startsWith("/stocks")) setOpenStocks(true);
    if (pathname.startsWith("/payments")) setOpenPayments(true);
  }, [pathname]);

  return (
    <div className="fixed top-0 left-0 h-screen w-56 bg-cyan-400 text-white p-1 overflow-y-auto shadow-lg">
      {/* ✅ Logo */}
      <div className="flex justify-center mb-4">
        <Image
          src="/logo/logo.png"
          alt="User Panel Logo"
          width={180}
          height={50}
          priority
          className="object-contain"
        />
      </div>

      <nav className="flex flex-col space-y-2">
        {/* Dashboard */}
        <Link
          href="/userdashboard"
          className={`flex items-center gap-3 p-3 rounded-md transition duration-200 
            hover:bg-white hover:text-black 
            ${pathname === "/userdashboard" ? "bg-white text-black font-semibold" : ""}`}
        >
          <FaTachometerAlt size={20} />
          Dashboard
        </Link>

        {/* Bills Dropdown */}
        <button
          onClick={() => setOpenBills(!openBills)}
          className="flex justify-between items-center gap-3 p-3 rounded-md transition duration-200 hover:bg-white hover:text-black"
        >
          <div className="flex items-center gap-3">
            <FaFileInvoiceDollar size={20} />
            Bills
          </div>
          <FaChevronDown className={`transition-transform duration-300 ${openBills ? "rotate-180" : ""}`} />
        </button>
        {openBills && (
          <div className="ml-6 flex flex-col space-y-2">
            <Link href="/userdashboard/bills/add" className={`p-2 rounded-md text-sm transition duration-200 hover:bg-white hover:text-black ${pathname === "/bills/add" ? "bg-white text-black font-semibold" : ""}`}>➕ Add New Bill</Link>
            <Link href="/bills/view" className={`p-2 rounded-md text-sm transition duration-200 hover:bg-white hover:text-black ${pathname === "/bills/view" ? "bg-white text-black font-semibold" : ""}`}>👁️ View Bills</Link>
            <Link href="/bills/edit" className={`p-2 rounded-md text-sm transition duration-200 hover:bg-white hover:text-black ${pathname === "/bills/edit" ? "bg-white text-black font-semibold" : ""}`}>✏️ Edit Bills</Link>
          </div>
        )}

        {/* Stocks Dropdown */}
        <button
          onClick={() => setOpenStocks(!openStocks)}
          className="flex justify-between items-center gap-3 p-3 rounded-md transition duration-200 hover:bg-white hover:text-black"
        >
          <div className="flex items-center gap-3">
            <FaBoxes size={20} />
            Stocks
          </div>
          <FaChevronDown className={`transition-transform duration-300 ${openStocks ? "rotate-180" : ""}`} />
        </button>
        {openStocks && (
          <div className="ml-6 flex flex-col space-y-2">
            <Link href="/stocks/add" className={`p-2 rounded-md text-sm transition duration-200 hover:bg-white hover:text-black ${pathname === "/stocks/add" ? "bg-white text-black font-semibold" : ""}`}>➕ Add New Stock</Link>
            <Link href="/stocks/view" className={`p-2 rounded-md text-sm transition duration-200 hover:bg-white hover:text-black ${pathname === "/stocks/view" ? "bg-white text-black font-semibold" : ""}`}>👁️ View Stock</Link>
          </div>
        )}

        {/* Payment Report Dropdown */}
        <button
          onClick={() => setOpenPayments(!openPayments)}
          className="flex justify-between items-center gap-3 p-3 rounded-md transition duration-200 hover:bg-white hover:text-black"
        >
          <div className="flex items-center gap-3">
            <FaMoneyCheckAlt size={20} />
            Payment
          </div>
          <FaChevronDown className={`transition-transform duration-300 ${openPayments ? "rotate-180" : ""}`} />
        </button>
        {openPayments && (
          <div className="ml-6 flex flex-col space-y-2">
            <Link href="/payments/view" className={`p-2 rounded-md text-sm transition duration-200 hover:bg-white hover:text-black ${pathname === "/payments/view" ? "bg-white text-black font-semibold" : ""}`}>📑 View Report</Link>
          </div>
        )}

        {/* Other Links */}
        <Link href="/report" className={`flex items-center gap-3 p-3 rounded-md transition duration-200 hover:bg-white hover:text-black ${pathname === "/report" ? "bg-white text-black font-semibold" : ""}`}><FaChartBar size={20} />Report</Link>
        <Link href="/inventory" className={`flex items-center gap-3 p-3 rounded-md transition duration-200 hover:bg-white hover:text-black ${pathname === "/inventory" ? "bg-white text-black font-semibold" : ""}`}><FaWarehouse size={20} />Inventory</Link>
       
      </nav>
    </div>
  );
}
