
"use client";

import { ReactNode, useState } from "react";
import DashboardSidebar from "./DashboardSidebar";
import DashboardTopbar from "./DashboardTopbar";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 lg:flex">
      {/* Desktop Sidebar */}
      <div className="hidden w-64 shrink-0 lg:block">
        <DashboardSidebar />
      </div>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-72 bg-white shadow-xl">
            <div className="flex justify-end p-3">
              <button
                onClick={() => setSidebarOpen(false)}
                className="rounded-lg px-3 py-2 text-gray-600 hover:bg-gray-100"
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>
            <DashboardSidebar />
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="flex-1 bg-black/40"
            aria-label="Close sidebar"
          />
        </div>
      )}

      {/* Main Content */}
      <main className="min-w-0 flex-1">
        <div className="flex items-center gap-3 border-b border-gray-200 bg-white px-4 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="py-4 text-xl"
            aria-label="Open menu"
          >
            ☰
          </button>
          <span className="font-bold text-blue-600">
            geturs.earn
          </span>
        </div>

        <DashboardTopbar />

        <div className="p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
