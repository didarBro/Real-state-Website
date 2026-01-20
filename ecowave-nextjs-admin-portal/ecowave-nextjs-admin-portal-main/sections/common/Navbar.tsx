// components/Navbar.tsx

'use client'; // Required to use the hook

import React from 'react';
import { Bell, User, Menu } from 'lucide-react';
import { useSidebar } from '@/contexts/SidebarContext';
import { useAuth } from '@/contexts/AuthContext';

const Navbar: React.FC = () => {
  const { toggleSidebar } = useSidebar(); // Get toggle function from context
  const { user } = useAuth();

  return (
    <header className="fixed top-0 z-50 left-0 md:left-64 right-0 h-16 bg-[#191919] border-b border-[#333333] z-10 transition-all duration-300">
      <div className="flex justify-between items-center h-full px-4 md:px-6">
        
        {/* Left Side: Menu Button (Visible on Mobile) */}
        <button 
          className="p-2 rounded-md text-gray-400 hover:text-white md:hidden"
          onClick={toggleSidebar} // Use toggle from context
        >
          <Menu className="h-6 w-6" />
        </button>

        {/* Center: Title */}
        <div className="text-lg font-bold text-white hidden md:block">
          Ecowave Admin Portal
        </div>

        {/* Right Side: Icons & User Info */}
        <div className="flex items-center space-x-4">
          {/* <button className="p-2 rounded-full text-gray-400 hover:bg-[#262626] hover:text-white transition duration-150">
            <Bell className="h-5 w-5" />
          </button> */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-[#3DB246] flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            {user && (
              <span className="text-sm text-gray-300 hidden lg:block">
                {user.name || user.email}
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;