"use client";

import { useAuth } from "@/contexts/AuthContext";
import { Home, Award, UsersRound, MessageSquare, Briefcase, BookOpen, User, Newspaper, FileText } from "lucide-react";
import Link from "next/link";

const THEME_COLOR = '#3DB246';

export default function DashboardPage() {
  const { user } = useAuth();

  const quickLinks = [
    { name: 'Achievements', href: '/dashboard/achievements', icon: Award, color: 'text-blue-600' },
    { name: 'Team Members', href: '/dashboard/teamMembers', icon: UsersRound, color: 'text-green-600' },
    { name: 'Testimonials', href: '/dashboard/testimonials', icon: MessageSquare, color: 'text-purple-600' },
    { name: 'Company Info', href: '/dashboard/companyInfo', icon: Briefcase, color: 'text-orange-600' },
    { name: 'Blog', href: '/dashboard/blog', icon: FileText, color: 'text-teal-600' },
    { name: 'Services', href: '/dashboard/services', icon: BookOpen, color: 'text-indigo-600' },
    { name: 'Projects', href: '/dashboard/projects', icon: BookOpen, color: 'text-pink-600' },
    { name: 'Honored', href: '/dashboard/honored', icon: Award, color: 'text-yellow-600' },
    { name: 'Media & Publications', href: '/dashboard/media-publications', icon: Newspaper, color: 'text-red-600' },
  ];

  return (
    <div className="p-6 md:p-10 bg-gray-50 min-h-screen ">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
            Welcome to EcoWave Admin Portal
          </h1>
          <p className="text-lg text-gray-600">
            Welcome back, <span className="font-semibold" style={{ color: THEME_COLOR }}>
              {user?.name || user?.email || "Admin"}
            </span>!
          </p>
        </div>

        {/* Quick Access Cards */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Access</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-all duration-200 hover:scale-105 group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg bg-gray-50 group-hover:bg-opacity-80 transition ${link.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-[#3DB246] transition">
                        {link.name}
                      </h3>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Info Section */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg" style={{ backgroundColor: THEME_COLOR + '20' }}>
              <Home className="w-6 h-6" style={{ color: THEME_COLOR }} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Getting Started</h3>
              <p className="text-gray-600 leading-relaxed">
                Use the sidebar navigation or the quick access cards above to manage your content. 
                You can manage achievements, team members, testimonials, company information, blog posts, 
                services, projects, honored entries, and media publications from this admin portal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
