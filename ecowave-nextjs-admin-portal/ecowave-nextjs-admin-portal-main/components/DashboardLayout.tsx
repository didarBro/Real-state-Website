"use client";

import React from "react";
import { SidebarProvider } from "@/contexts/SidebarContext";
import Sidebar from "@/components/ui/Sidebar";
import Navbar from "@/sections/common/Navbar";
import { ProtectedRoute } from "./ProtectedRoute";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <SidebarProvider>
        <div className="flex h-screen bg-gray-100">
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden md:ml-64 transition-all duration-300">
            <Navbar />
            <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6 md:py-20">
              {children}
            </main>
          </div>
        </div>
      </SidebarProvider>
    </ProtectedRoute>
  );
}

