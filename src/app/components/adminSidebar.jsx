"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaTachometerAlt, FaStore, FaFileInvoiceDollar, FaChartBar, FaUserCog, FaSignOutAlt } from "react-icons/fa";

export default function AdminSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", path: "/admindashboard", icon: <FaTachometerAlt size={20} /> },
    { name: "Create Store", path: "/create-store", icon: <FaStore size={20} /> },
    { name: "Create Bills", path: "/create-bills", icon: <FaFileInvoiceDollar size={20} /> },
    { name: "Report", path: "/report", icon: <FaChartBar size={20} /> },
    { name: "Settings", path: "/settings", icon: <FaUserCog size={20} /> },
    { name: " Profile", path: "/profile", icon: <FaUserCog size={20} /> },
    { name: " Payment", path: "/payment", icon: <FaUserCog size={20} /> },
    { name: "Logout", path: "/logout", icon: <FaSignOutAlt size={20} /> },
  ];

  return (
    <div className="fixed text-white h-screen w-full md:w-full flex flex-col p-4">
        <div className="flex justify-center mb-3 mr-3">
              <Image
                src="/logo/logo.png"
                alt="User Panel Logo"
                width={190}
                height={50}
                priority
                className="object-contain"
              />
            </div>

      <nav className="flex flex-col space-y-5 ">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`flex w-full items-center gap-4 p-4 rounded-md transition duration-200 
              hover:bg-white hover:text-black 
              ${pathname === item.path ? "bg-white text-black font-semibold" : ""}`}
          >
            {item.icon}
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}
