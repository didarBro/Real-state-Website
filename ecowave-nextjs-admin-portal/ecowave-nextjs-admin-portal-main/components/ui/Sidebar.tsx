

'use client'; 

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogOut, Home, User, Briefcase, UsersRound, Layers, BookOpen, MessageSquare, ChevronDown, ChevronRight, Award, Newspaper, FileText, Building2 } from 'lucide-react';
import { useSidebar } from '@/contexts/SidebarContext';
import { useAuth } from '@/contexts/AuthContext';
import Image from 'next/image';

interface NavItem {
  id: number;
  name: string;
  href?: string;
  icon: React.ElementType;
  children?: NavItem[];
}

const navItems: NavItem[] = [
  { 
    id: 2, 
    name: 'Home', 
    icon: Home,
    children: [
      { id: 21, name: 'Achievements', href: '/dashboard/achievements', icon: Layers },
      { id: 22, name: 'Team Members', href: '/dashboard/teamMembers', icon: UsersRound },
      { id: 23, name: 'Testimonials', href: '/dashboard/testimonials', icon: MessageSquare },
      { id: 24, name: 'Company Info', href: '/dashboard/companyInfo', icon: Briefcase },
      { id: 25, name: 'Partners', href: '/dashboard/partner', icon: Building2 },
    ]
  },
  { 
    id: 5, 
    name: 'Owner', 
    icon: User,
    children: [
      { id: 51, name: 'Honored', href: '/dashboard/honored', icon: Award },
      { id: 52, name: 'Media & Publications', href: '/dashboard/media-publications', icon: Newspaper },
    ]
  },
  { id: 3, name: 'Services', href: '/dashboard/services', icon: BookOpen },
  { id: 4, name: 'Projects', href: '/dashboard/projects', icon: BookOpen },
  { id: 6, name: 'Blog', href: '/dashboard/blog', icon: FileText },
];
// ...

const Sidebar: React.FC = () => {
  const { isSidebarOpen, toggleSidebar } = useSidebar(); // Get state and toggle from context
  const { logout, user } = useAuth();
  const router = useRouter();
  const pathName = usePathname();
  const [expandedGroups, setExpandedGroups] = useState<number[]>([2]); // Home group expanded by default

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const toggleGroup = (id: number) => {
    setExpandedGroups(prev => 
      prev.includes(id) ? prev.filter(gId => gId !== id) : [...prev, id]
    );
  };

  return (
    <>
      <div
        className={`fixed inset-0 bg-black opacity-50 z-20 md:hidden ${isSidebarOpen ? 'block' : 'hidden'}`}
        onClick={toggleSidebar} // Use toggle from context
      />

      <div
        className={`fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } md:translate-x-0 transition-transform duration-300 ease-in-out 
        w-64 bg-[#191919] text-white flex flex-col z-30 `}
      >
        {/* TOP: Image/Logo Area */}
        <div className="p-4 flex-shrink-0 border-b border-[#333333]">
          <Link href="/dashboard" >
              {/* <span className="text-[#3DB246] text-xl font-bold">eco</span>
              <span className="text-white text-xl font-bold">Wave</span> */}
              <Image src="/images/logo/logo.png" alt="eco Wave Logo" width={200} height={100} />
          </Link>
          {/* <p className="text-[#3DB246] text-xs mt-1">Admin Portal</p> */}
          {/* {user && (
            <p className="text-gray-400 text-sm mt-2">{user.email}</p>
          )} */}
          {/* Close button for mobile */}
          <button className="md:hidden absolute top-4 right-4 text-gray-400 hover:text-white" onClick={toggleSidebar}>
            {/* <Close className="h-6 w-6 transform " /> */}
            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit={10} strokeWidth={1.5} d="m7.757 16.243l8.486-8.486m0 8.486L7.757 7.757"></path></svg>
          </button>
        </div>

        {/* MIDDLE: Navigation */}
        <nav className="flex-1 overflow-y-auto p-2 scrollbar-hide">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isExpanded = expandedGroups.includes(item.id);
            const hasChildren = item.children && item.children.length > 0;

            // If item has children (it's a group)
            if (hasChildren) {
              return (
                <div key={item.id}>
                  {/* Group Header */}
                  <button
                    onClick={() => toggleGroup(item.id)}
                    className="w-full group flex items-center justify-between p-3 my-1 rounded-lg text-gray-300 hover:bg-[#262626] hover:text-[#3DB246] transition duration-150 ease-in-out"
                  >
                    <div className="flex items-center">
                      <Icon className="w-5 h-5 mr-3 group-hover:text-[#3DB246]" />
                      <span className="font-medium">{item.name}</span>
                    </div>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>

                  {/* Children */}
                  {isExpanded && item.children && (
                    <div className="ml-4 border-l-2 border-[#333333]">
                      {item.children.map((child) => {
                        const ChildIcon = child.icon;
                        return (
                          <Link
                            key={child.id}
                            href={child.href!}
                            className={`${
                              child.href === pathName
                                ? 'bg-[#262626] text-[#3DB246]'
                                : 'hover:bg-[#262626] hover:text-[#3DB246] text-gray-300'
                            } group flex items-center p-3 pl-4 my-1 rounded-lg transition duration-150 ease-in-out`}
                          >
                            <ChildIcon className={`w-4 h-4 mr-3 ${child.href === pathName ? 'text-[#3DB246]' : 'group-hover:text-[#3DB246]'}`} />
                            <span className="font-medium text-sm">{child.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            // Regular nav item (no children)
            return (
              <Link
                key={item.id}
                href={item.href!}
                className={`${
                  item.href === pathName
                    ? 'bg-[#262626] text-[#3DB246]'
                    : 'hover:bg-[#262626] hover:text-[#3DB246] text-gray-300'
                } group flex items-center p-3 my-1 rounded-lg transition duration-150 ease-in-out`}
              >
                <Icon className={`w-5 h-5 mr-3 ${item.href === pathName ? 'text-[#3DB246]' : 'group-hover:text-[#3DB246]'}`} />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 flex-shrink-0 border-t  border-[#333333]">
          <button
            onClick={handleLogout}
            className="w-full flex items-center cursor-pointer justify-center p-3 rounded-lg bg-[#262626] text-white font-semibold hover:bg-[#333333] transition duration-150"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Logout
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;