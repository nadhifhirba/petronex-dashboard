"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  BarChart3,
  Users,
  Package,
  ClipboardList,
  Settings,
  Search,
  LogOut,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Users, label: "Customers" },
  { icon: Package, label: "Products" },
  { icon: ClipboardList, label: "Orders" },
  { icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState("Dashboard");
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <aside className="w-[260px] h-screen sticky top-0 flex flex-col bg-[#111111] z-20">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 h-16 flex-shrink-0">
        <div className="w-8 h-8 rounded-lg bg-[#FF6020] flex items-center justify-center flex-shrink-0">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L22 8.5V15.5L12 22L2 15.5V8.5L12 2Z" fill="white" fillOpacity="0.95" />
          </svg>
        </div>
        <span className="text-white font-bold text-lg tracking-tight">Petronex</span>
      </div>

      {/* Search */}
      <div className="px-4 mb-4">
        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg bg-[#1A1A1A] border transition-all duration-200 ${searchFocused ? "border-[#FF6020]/40" : "border-transparent"}`}>
          <Search size={15} strokeWidth={1.8} className="text-[#6B7280] flex-shrink-0" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent text-sm text-white placeholder-[#6B7280] outline-none w-full"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-0.5">
        <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#6B7280]">Menu</p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.label;
          return (
            <button
              key={item.label}
              onClick={() => setActiveItem(item.label)}
              className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                isActive
                  ? "bg-[#FF6020] text-white shadow-lg shadow-[#FF6020]/20"
                  : "text-[#A0A4A8] hover:bg-[#1A1A1A] hover:text-white"
              }`}
            >
              <Icon size={19} strokeWidth={isActive ? 2 : 1.7} className="flex-shrink-0" />
              <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom: User */}
      <div className="px-4 pb-4 pt-2 border-t border-[#1A1A1A]">
        <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-[#1A1A1A] transition-colors cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FF6020] to-[#FC9F70] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">John Doe</p>
            <p className="text-[11px] text-[#6B7280] truncate">john@petronex.com</p>
          </div>
          <LogOut size={16} strokeWidth={1.7} className="text-[#6B7280] hover:text-white transition-colors" />
        </div>
      </div>
    </aside>
  );
}