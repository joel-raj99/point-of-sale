import { Geist, Geist_Mono } from "next/font/google";
import UserSidebar from "../components/userSidebar";
import UserNavbar from "../components/userNavbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* ✅ Full-page grid: Sidebar + Content */}
        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] min-h-screen w-full">
          
          {/* ✅ Sidebar */}
          <aside className="text-white  p-2">
            <UserSidebar />
          </aside>

          {/* ✅ Right Section: Navbar on top, children below */}
          <div className="flex flex-col flex-1 bg-gray-50">
            {/* ✅ Navbar */}
            <header className="shadow-md">
              <UserNavbar />
            </header>

            {/* ✅ Main Content */}
            <main className="p-4 flex-1 overflow-auto">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
