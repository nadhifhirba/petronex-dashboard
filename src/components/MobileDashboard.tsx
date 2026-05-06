"use client";

import React, { useState } from "react";
import {
  Home,
  BarChart3,
  Plus,
  CreditCard,
  User,
  ArrowUpRight,
  ArrowDownLeft,
  Bell,
  Search,
} from "lucide-react";

const transactions = [
  { name: "Netflix", date: "Jan 15", amount: "-$15.99", type: "expense" as const, icon: "N", color: "from-[#E50914] to-[#B91C1C]" },
  { name: "Salary Deposit", date: "Jan 14", amount: "+$4,500.00", type: "income" as const, icon: "SD", color: "from-[#34D399] to-[#10B981]" },
  { name: "Apple Store", date: "Jan 13", amount: "-$249.00", type: "expense" as const, icon: "AS", color: "from-[#94A3B8] to-[#64748B]" },
  { name: "Freelance Payment", date: "Jan 12", amount: "+$850.00", type: "income" as const, icon: "FP", color: "from-[#FF6020] to-[#E8551B]" },
];

const bottomNavItems = [
  { icon: Home, label: "Home", active: true },
  { icon: BarChart3, label: "Portfolio", active: false },
  { icon: Plus, label: "", active: false, isCenter: true },
  { icon: CreditCard, label: "Cards", active: false },
  { icon: User, label: "Account", active: false },
];

export default function MobileDashboard() {
  const [activeNav, setActiveNav] = useState(0);

  return (
    <div className="min-h-[100dvh] bg-[#F3F4F6] flex flex-col">
      {/* Dark header */}
      <div className="bg-[#111] px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-[#A0A4A8] text-sm">Good morning</p>
            <h1 className="text-xl font-semibold text-white">Alex Johnson</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center border border-[#333]">
                <Search size={18} className="text-[#A0A4A8]" />
              </div>
            </div>
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center border border-[#333]">
                <Bell size={18} className="text-[#A0A4A8]" />
              </div>
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-[#FF6020] rounded-full border-2 border-[#111]" />
            </div>
          </div>
        </div>

        {/* Balance Card */}
        <div className="bg-gradient-to-br from-[#FF6020] via-[#FA7A3C] to-[#FC9F70] rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-6 -translate-x-6" />
          <p className="text-white/80 text-sm mb-1">Total Balance</p>
          <p className="text-3xl font-bold text-white mb-4 tracking-tight">$24,563.00</p>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1.5">
              <ArrowUpRight size={14} className="text-white" />
              <span className="text-sm font-medium text-white">$12,450</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1.5">
              <ArrowDownLeft size={14} className="text-white" />
              <span className="text-sm font-medium text-white">$8,240</span>
            </div>
          </div>
          <p className="text-white/70 text-xs mt-3">+12.5% from last month</p>
        </div>
      </div>

      {/* Quick Actions - on light bg */}
      <div className="px-6 -mt-4 relative z-10">
        <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-4 flex items-center justify-around">
          {[
            { icon: ArrowUpRight, label: "Send", color: "bg-[#FF6020]" },
            { icon: ArrowDownLeft, label: "Receive", color: "bg-[#929CE7]" },
            { icon: Plus, label: "Pay", color: "bg-[#59D368]" },
            { icon: CreditCard, label: "Top up", color: "bg-[#F59E0B]" },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <div key={action.label} className="flex flex-col items-center gap-1.5">
                <div className={`w-12 h-12 rounded-full ${action.color} flex items-center justify-center shadow-sm`}>
                  <Icon size={20} className="text-white" strokeWidth={2} />
                </div>
                <span className="text-[11px] text-[#6B7280] font-medium">{action.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="flex items-center justify-between px-6 mt-6 mb-3">
        <h2 className="text-base font-semibold text-[#111827]">Recent Transactions</h2>
        <button className="text-sm text-[#FF6020] font-medium">See All</button>
      </div>
      <div className="px-6 space-y-3 pb-28">
        {transactions.map((tx) => (
          <div key={tx.name} className="flex items-center justify-between p-4 rounded-xl bg-white border border-[#E5E7EB]">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tx.color} flex items-center justify-center text-white text-[10px] font-bold`}>
                {tx.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-[#111827]">{tx.name}</p>
                <p className="text-xs text-[#9CA3AF]">{tx.date}</p>
              </div>
            </div>
            <span className={`text-sm font-semibold ${tx.type === "income" ? "text-[#59D368]" : "text-[#111827]"}`}>
              {tx.amount}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E5E7EB] px-6 py-2.5">
        <div className="flex items-center justify-around max-w-[430px] mx-auto">
          {bottomNavItems.map((item, i) => {
            const Icon = item.icon;
            const isActive = i === activeNav;
            if (item.isCenter) {
              return (
                <button
                  key="center"
                  className="w-12 h-12 rounded-full bg-[#FF6020] flex items-center justify-center -mt-5 shadow-lg shadow-[#FF6020]/30"
                >
                  <Plus size={22} className="text-white" strokeWidth={2.5} />
                </button>
              );
            }
            return (
              <button
                key={item.label}
                onClick={() => setActiveNav(i)}
                className="flex flex-col items-center gap-0.5 relative"
              >
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2 : 1.5}
                  className={isActive ? "text-[#FF6020]" : "text-[#9CA3AF]"}
                />
                <span className={`text-[10px] ${isActive ? "text-[#FF6020] font-medium" : "text-[#9CA3AF]"}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}