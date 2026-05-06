"use client";

import React from "react";

const transactions = [
  {
    id: 1,
    name: "Olivia Martin",
    email: "olivia.martin@email.com",
    amount: "$1,999.00",
    status: "Completed",
    statusColor: "text-[#59D368] bg-[#59D368]/10",
    avatar: "OM",
    avatarBg: "from-[#929CE7] to-[#6B6ACA]",
  },
  {
    id: 2,
    name: "Jackson Lee",
    email: "jackson.lee@email.com",
    amount: "$39.00",
    status: "Completed",
    statusColor: "text-[#59D368] bg-[#59D368]/10",
    avatar: "JL",
    avatarBg: "from-[#FF6020] to-[#E8551B]",
  },
  {
    id: 3,
    name: "Isabella Nguyen",
    email: "isabella.nguyen@email.com",
    amount: "$299.00",
    status: "Processing",
    statusColor: "text-[#F59E0B] bg-[#F59E0B]/10",
    avatar: "IN",
    avatarBg: "from-[#59D368] to-[#3BAF4B]",
  },
  {
    id: 4,
    name: "William Kim",
    email: "will@email.com",
    amount: "$99.00",
    status: "Completed",
    statusColor: "text-[#59D368] bg-[#59D368]/10",
    avatar: "WK",
    avatarBg: "from-[#FDF56A] to-[#E0C822]",
  },
  {
    id: 5,
    name: "Sofia Davis",
    email: "sofia.davis@email.com",
    amount: "$39.00",
    status: "Failed",
    statusColor: "text-[#EF4444] bg-[#EF4444]/10",
    avatar: "SD",
    avatarBg: "from-[#EF4444] to-[#DC2626]",
  },
];

export default function TransactionsTable() {
  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB]">
      <div className="flex items-center justify-between px-6 py-5 border-b border-[#E5E7EB]">
        <h3 className="text-base font-semibold text-[#111827]">Recent Transactions</h3>
        <button className="text-sm text-[#FF6020] hover:text-[#E8551B] transition-colors font-medium">
          View All
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#F9FAFB]">
              <th className="text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider px-6 py-3">
                Customer
              </th>
              <th className="text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider px-6 py-3">
                Email
              </th>
              <th className="text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider px-6 py-3">
                Status
              </th>
              <th className="text-right text-xs font-medium text-[#6B7280] uppercase tracking-wider px-6 py-3">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr
                key={tx.id}
                className="border-t border-[#F3F4F6] hover:bg-[#F9FAFB] transition-colors cursor-pointer"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${tx.avatarBg} flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0`}>
                      {tx.avatar}
                    </div>
                    <span className="text-sm font-medium text-[#111827]">{tx.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-[#6B7280]">{tx.email}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${tx.statusColor}`}>
                    <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${tx.status === "Completed" ? "bg-[#59D368]" : tx.status === "Processing" ? "bg-[#F59E0B]" : "bg-[#EF4444]"}`} />
                    {tx.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right text-sm font-semibold text-[#111827]">{tx.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}