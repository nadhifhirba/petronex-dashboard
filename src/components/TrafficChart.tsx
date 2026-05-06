"use client";

import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "Direct", value: 42, color: "#38bdf8" },
  { name: "Organic", value: 28, color: "#34d399" },
  { name: "Referral", value: 18, color: "#fbbf24" },
  { name: "Social", value: 12, color: "#a78bfa" },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#111827] border border-[#2d3a4d] rounded-[10px] px-3 py-2 shadow-2xl">
        <p className="text-[13px] font-semibold text-white">
          {payload[0].name}: {payload[0].value}%
        </p>
      </div>
    );
  }
  return null;
};

export default function TrafficChart() {
  return (
    <div className="bg-[#111827] border border-[#1e2a3a] rounded-[14px] p-5 card-depth">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-[15px] font-semibold text-white tracking-tight">Traffic Source</h3>
          <p className="text-[12px] text-[#484f58] mt-0.5">Where visitors come from</p>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="w-[140px] h-[140px] flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={42}
                outerRadius={65}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 space-y-3">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-[13px] text-[#7c879a]">{item.name}</span>
              </div>
              <span className="text-[13px] font-semibold text-white font-[family-name:var(--font-geist-mono)]">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}