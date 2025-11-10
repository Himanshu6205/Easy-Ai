import { Menu, X } from "lucide-react";
import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { SignIn, useUser } from "@clerk/clerk-react";

const Layout = () => {
  const navigate = useNavigate();
  const [sidebar, setSidebar] = useState(false);
  const { user } = useUser();

  return user ? (
    <div className="flex flex-col items-start justify-start h-screen relative">
      {/* Navbar */}
      <nav className="w-full flex justify-between items-center px-8 min-h-14 border-b border-gray-200 bg-white z-50">
        <h1
          onClick={() => navigate("/")}
          className="flex items-center cursor-pointer font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 px-10 py-2.5 text-2xl"
        >
          EasyAi
        </h1>

        {/* Mobile Toggle Button */}
        {sidebar ? (
          <X
            onClick={() => setSidebar(false)}
            className="w-6 h-6 text-gray-600 sm:hidden"
          />
        ) : (
          <Menu
            onClick={() => setSidebar(true)}
            className="w-6 h-6 text-gray-600 sm:hidden"
          />
        )}
      </nav>

      {/* Main Layout */}
      <div className="flex-1 w-full flex h-[calc(100vh-64px)] relative">
        {/* Sidebar */}
        <Sidebar Sidebar={sidebar} setSidebar={setSidebar} />

        {/* Overlay Background (Visible only on mobile when sidebar is open) */}
        {sidebar && (
          <div
            onClick={() => setSidebar(false)}
            className="sm:hidden fixed inset-0 bg-black/20 backdrop-blur-[2px] transition-opacity duration-300 z-40"
          ></div>
        )}

        {/* Main content */}
        <div className="flex-1 bg-[#F4F7FB] overflow-y-auto z-0">
          <Outlet />
        </div>
      </div>
    </div>
  ) : (
    <div className="flex items-center justify-center h-screen">
      <SignIn />
    </div>
  );
};

export default Layout;
