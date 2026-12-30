
"use client";

import { useState } from "react";
import Header from "@/src/components/Layout.tsx/Header";
import Sidebar from "@/src/components/Layout.tsx/Sidebar";

export default function MainLayoutClient({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">

      {/* Header - Top */}
      <Header
        open={open}
        onMenuClick={() => setOpen((current) => !current)}
      />

      {/* Sidebar + Main Content */}
      <div className="relative flex flex-1 min-h-0">

        {/* Sidebar - Left */}
        <Sidebar
          open={open}
          onClose={() => setOpen(false)}
        />

        {/* Middle Content + Footer */}
        <div className="flex min-w-0 flex-1 flex-col">

          {/* Dynamic Child Pages */}
          <main className="min-w-0 flex-1 p-5 md:p-8">
            {children}
          </main>

          {/* Footer - Bottom */}
          {footer}

        </div>
      </div>
    </div>
  );
}
