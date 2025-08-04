import { Geist, Geist_Mono } from "next/font/google";
import AdminSidebar from "../components/adminSidebar";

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
        <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] min-h-screen w-full">
          {/* ✅ Sidebar */}
          <aside className="bg-violet-600 text-white p-4">
            <AdminSidebar />
          </aside>

          {/* ✅ Main Content */}
          <main className=" p-4 flex flex-col flex-1 overflow-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
