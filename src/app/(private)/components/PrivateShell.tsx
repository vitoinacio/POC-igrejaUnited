"use client";

import { useState } from "react";
import { PrivateHeader } from "./PrivateHeader";
import { PrivateSidebar } from "./PrivateSidebar";

export function PrivateShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <PrivateHeader onMenuClick={() => setSidebarOpen(true)} />
      <div className="flex">
        <PrivateSidebar />
        <main className="flex-1 min-h-[calc(100vh-4rem)] transition-all duration-300 lg:ml-64 ml-0">
          <div className="page-shell p-6 lg:p-8">{children}</div>
        </main>
      </div>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 lg:hidden bg-black/50"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
