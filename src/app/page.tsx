"use client";

import React, { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import StatCards from "@/components/StatCards";
import Charts from "@/components/Charts";
import TransactionsTable from "@/components/TransactionsTable";
import MobileDashboard from "@/components/MobileDashboard";

function LoadingSkeleton() {
  return (
    <div className="flex min-h-screen bg-[#F3F4F6]">
      {/* Sidebar skeleton */}
      <div className="w-[260px] h-screen bg-[#111] flex-shrink-0 p-4">
        <div className="skeleton h-8 w-24 mb-8" />
        <div className="skeleton h-10 w-full mb-4 rounded-lg" />
        <div className="space-y-2 mt-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton h-10 w-full rounded-lg" />
          ))}
        </div>
        <div className="mt-auto pt-8">
          <div className="skeleton h-12 w-full rounded-lg" />
        </div>
      </div>
      {/* Main skeleton */}
      <div className="flex-1 p-8">
        <div className="skeleton h-12 w-48 mb-8" />
        <div className="grid grid-cols-4 gap-6 mb-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton h-32 rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-7 gap-6 mb-6">
          <div className="col-span-4 skeleton h-80 rounded-xl" />
          <div className="col-span-3 skeleton h-80 rounded-xl" />
        </div>
        <div className="skeleton h-64 rounded-xl" />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (loading) return <LoadingSkeleton />;

  if (isMobile) return <MobileDashboard />;

  return (
    <div className="flex min-h-screen bg-[#F3F4F6]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 p-8 space-y-6 overflow-auto">
          <StatCards />
          <Charts />
          <TransactionsTable />
        </main>
      </div>
    </div>
  );
}