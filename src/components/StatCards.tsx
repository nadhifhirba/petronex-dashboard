"use client";

import React from "react";
import {
  DollarSign,
  TrendingUp,
  ShoppingCart,
  Users,
} from "lucide-react";

const stats = [
  {
    label: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1%",
    fromText: "from last month",
    trend: "up" as const,
    icon: DollarSign,
    iconBg: "bg-[#FF6020]/10",
    iconColor: "text-[#FF6020]",
  },
  {
    label: "Subscriptions",
    value: "+2,350",
    change: "+180.1%",
    fromText: "from last month",
    trend: "up" as const,
    icon: Users,
    iconBg: "bg-[#929CE7]/15",
    iconColor: "text-[#929CE7]",
  },
  {
    label: "Sales",
    value: "+12,234",
    change: "+19%",
    fromText: "from last month",
    trend: "up" as const,
    icon: ShoppingCart,
    iconBg: "bg-[#59D368]/15",
    iconColor: "text-[#59D368]",
  },
  {
    label: "Active Now",
    value: "+573",
    change: "+201",
    fromText: "since last hour",
    trend: "up" as const,
    icon: TrendingUp,
    iconBg: "bg-[#FDF56A]/15",
    iconColor: "text-[#D4C022]",
  },
];

export default function StatCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className={`bg-white rounded-xl p-6 border border-[#E5E7EB] hover:shadow-md transition-shadow duration-200 animate-fade-in stagger-${i + 1}`}
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-[#6B7280]">{stat.label}</p>
              <div className={`w-10 h-10 rounded-full ${stat.iconBg} flex items-center justify-center`}>
                <Icon size={20} className={stat.iconColor} strokeWidth={2} />
              </div>
            </div>
            <div className="text-2xl font-bold text-[#111827] tracking-tight">{stat.value}</div>
            <div className="flex items-center gap-1.5 mt-1">
              <span className={`text-sm font-medium ${stat.trend === "up" ? "text-[#59D368]" : "text-[#EF4444]"}`}>
                {stat.change}
              </span>
              <span className="text-sm text-[#9CA3AF]">{stat.fromText}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}