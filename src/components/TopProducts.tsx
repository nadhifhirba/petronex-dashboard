"use client";

import React from "react";

const products = [
  { name: "Premium Plan", sales: 847, percentage: 78, revenue: "$12,450" },
  { name: "Basic Plan", sales: 623, percentage: 65, revenue: "$8,920" },
  { name: "Enterprise Plan", sales: 412, percentage: 42, revenue: "$6,180" },
  { name: "Starter Plan", sales: 289, percentage: 28, revenue: "$4,335" },
];

const barColors = [
  "from-[#38bdf8] to-[#0ea5e9]",
  "from-[#34d399] to-[#10b981]",
  "from-[#fbbf24] to-[#f59e0b]",
  "from-[#a78bfa] to-[#8b5cf6]",
];

export default function TopProducts() {
  return (
    <div className="bg-[#111827] border border-[#1e2a3a] rounded-[14px] card-depth">
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#1e2a3a]">
        <div>
          <h3 className="text-[15px] font-semibold text-white tracking-tight">Top Products</h3>
          <p className="text-[12px] text-[#484f58] mt-0.5">Best selling products this month</p>
        </div>
        <button className="text-[12px] text-[#38bdf8] hover:text-[#7dd3fc] transition-colors font-medium active:scale-[0.97]">
          View All
        </button>
      </div>
      <div className="px-5 py-4 space-y-4">
        {products.map((product, i) => (
          <div key={product.name} className="group">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-[8px] bg-gradient-to-br ${barColors[i]} flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-black/20`}>
                  {i + 1}
                </div>
                <div>
                  <span className="text-[13px] font-medium text-white">{product.name}</span>
                  <div className="text-[11px] text-[#484f58] font-[family-name:var(--font-geist-mono)]">{product.sales} sales · {product.revenue}</div>
                </div>
              </div>
              <span className="text-[13px] font-semibold text-[#7c879a] font-[family-name:var(--font-geist-mono)]">{product.percentage}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#0d1117] rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${barColors[i]} rounded-full transition-all duration-700 ease-out group-hover:opacity-90`}
                style={{ width: `${product.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}