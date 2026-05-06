"use client";

import React from "react";
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { MoreHorizontal } from "lucide-react";

const overviewData = [
  { month: "Jan", revenue: 4500, expenses: 2400 },
  { month: "Feb", revenue: 3200, expenses: 1398 },
  { month: "Mar", revenue: 5800, expenses: 3800 },
  { month: "Apr", revenue: 4100, expenses: 3908 },
  { month: "May", revenue: 6400, expenses: 4800 },
  { month: "Jun", revenue: 5500, expenses: 3800 },
  { month: "Jul", revenue: 7200, expenses: 4300 },
];

const salesData = [
  { name: "Existing Customer", value: 65, color: "#FF6020" },
  { name: "New Customer", value: 35, color: "#FC9F70" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-[#E5E7EB] rounded-lg px-3 py-2 shadow-lg">
        <p className="text-xs text-[#6B7280] mb-1 font-medium">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm font-semibold text-[#111827]">
            {entry.name}: ${(entry.value / 1000).toFixed(1)}k
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Charts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
      {/* Overview Chart */}
      <div className="lg:col-span-4 bg-white rounded-xl border border-[#E5E7EB] p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base font-semibold text-[#111827]">Overview</h3>
            <p className="text-sm text-[#9CA3AF] mt-0.5">Monthly revenue performance</p>
          </div>
          <button className="p-1 rounded-md hover:bg-[#F3F4F6] transition-colors">
            <MoreHorizontal size={16} className="text-[#9CA3AF]" />
          </button>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={overviewData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="overviewGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF6020" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#FF6020" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              dy={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              tickFormatter={(v) => `$${v / 1000}k`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#E5E7EB", strokeWidth: 1 }} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#FF6020"
              strokeWidth={2.5}
              fill="url(#overviewGradient)"
              name="Revenue"
              dot={false}
              activeDot={{ r: 4, strokeWidth: 2, fill: "#FF6020", stroke: "#fff" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Sales donut */}
      <div className="lg:col-span-3 bg-white rounded-xl border border-[#E5E7EB] p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-[#111827]">Recent Sales</h3>
          <button className="p-1 rounded-md hover:bg-[#F3F4F6] transition-colors">
            <MoreHorizontal size={16} className="text-[#9CA3AF]" />
          </button>
        </div>
        <div className="flex flex-col items-center">
          <div className="relative w-[200px] h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={salesData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {salesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            {/* Center text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-sm font-medium text-[#6B7280]">You sold</p>
              <p className="text-3xl font-bold text-[#111827]">265</p>
              <p className="text-sm text-[#9CA3AF]">shirts</p>
            </div>
          </div>
          <div className="flex items-center gap-6 mt-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FF6020]" />
              <span className="text-sm text-[#6B7280]">Existing Customer</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FC9F70]" />
              <span className="text-sm text-[#6B7280]">New Customer</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}