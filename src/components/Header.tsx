"use client";

import React, { useState } from "react";
import { Search, Bell, HelpCircle, ChevronRight } from "lucide-react";

export default function Header() {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header className="h-16 flex items-center justify-between px-8 border-b border-[#E5E7EB] bg-white">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-bold text-[#111827]">Dashboard</h1>
        <ChevronRight size={16} className="text-[#9CA3AF]" />
        <span className="text-sm text-[#6B7280]">Overview</span>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-200 ${
            searchFocused
              ? "bg-white border-[#FF6020]/30 w-64 shadow-sm shadow-[#FF6020]/5"
              : "bg-[#F9FAFB] border-[#E5E7EB] w-48"
          }`}
        >
          <Search size={16} strokeWidth={1.8} className="text-[#9CA3AF] flex-shrink-0" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent text-sm text-[#111827] placeholder-[#9CA3AF] outline-none w-full"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
        </div>

        {/* Icons */}
        <button className="relative w-10 h-10 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] flex items-center justify-center hover:bg-[#F3F4F6] transition-colors">
          <Bell size={18} strokeWidth={1.8} className="text-[#6B7280]" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-[#EF4444] rounded-full ring-2 ring-white" />
        </button>

        <button className="w-10 h-10 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] flex items-center justify-center hover:bg-[#F3F4F6] transition-colors">
          <HelpCircle size={18} strokeWidth={1.8} className="text-[#6B7280]" />
        </button>

        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF6020] to-[#FC9F70] flex items-center justify-center text-white text-sm font-bold cursor-pointer ring-2 ring-white shadow-sm">
          JD
        </div>
      </div>
    </header>
  );
}