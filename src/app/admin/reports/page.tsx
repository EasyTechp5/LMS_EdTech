"use client";

import { Download, FileText, Filter, TrendingUp, Users, Zap } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, AreaChart, Area,
} from "recharts";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { monthlyEnrollmentData, mockCourses, adminStats } from "@/lib/data";

export default function AdminReportsPage() {
  const ceByMonth = monthlyEnrollmentData.map((d) => ({
    ...d,
    ceCredits: Math.round(d.completions * 8.5),
  }));

  return (
    <DashboardLayout role="admin" userName="James Okafor">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Reports & Analytics</h1>
            <p className="text-slate-500 mt-1">Platform-wide learning analytics and compliance reports</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-1.5">
              <Filter className="h-4 w-4" /> Filter
            </Button>
            <Button size="sm" className="gap-1.5">
              <Download className="h-4 w-4" /> Export Report
            </Button>
          </div>
        </div>

        {/* Quick stat tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "YTD Enrollments", value: "6,012", change: "+18%", icon: Users, color: "bg-blue-50 text-blue-700" },
            { label: "Completion Rate", value: `${adminStats.completionRate}%`, change: "+3%", icon: TrendingUp, color: "bg-green-50 text-green-700" },
            { label: "CE Credits Issued", value: adminStats.totalCECredits.toLocaleString(), change: "+22%", icon: Zap, color: "bg-teal-50 text-teal-700" },
            { label: "Avg. Score", value: "87.4%", change: "+1.2%", icon: FileText, color: "bg-purple-50 text-purple-700" },
          ].map((item) => (
            <div key={item.label} className="bg-white rounded-xl border border-slate-200 p-4">
              <div className={`inline-flex h-9 w-9 items-center justify-center rounded-lg mb-3 ${item.color}`}>
                <item.icon className="h-5 w-5" />
              </div>
              <p className="text-2xl font-bold text-slate-900">{item.value}</p>
              <p className="text-xs text-slate-500 mt-0.5">{item.label}</p>
              <Badge variant="success" className="mt-1.5 text-xs">{item.change}</Badge>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Enrollment area chart */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="font-bold text-slate-900 mb-1">Enrollment Trend</h3>
            <p className="text-xs text-slate-500 mb-5">Monthly new enrollments — 2024</p>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={monthlyEnrollmentData}>
                <defs>
                  <linearGradient id="enrollGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} />
                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "12px" }} />
                <Area type="monotone" dataKey="enrollments" name="Enrollments" stroke="#2563eb" fill="url(#enrollGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* CE Credits line chart */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="font-bold text-slate-900 mb-1">CE Credits Issued</h3>
            <p className="text-xs text-slate-500 mb-5">Monthly CE credit hours issued — 2024</p>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={ceByMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} />
                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "12px" }} />
                <Line type="monotone" dataKey="ceCredits" name="CE Credits" stroke="#0d9488" strokeWidth={2.5} dot={{ r: 3, fill: "#0d9488" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Completion by category bar */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="font-bold text-slate-900 mb-1">Completion Rate by Course Category</h3>
          <p className="text-xs text-slate-500 mb-5">Average course completion across all categories</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart
              data={mockCourses.map(c => ({ name: c.category.split(" ")[0], rate: c.completionRate, course: c.title }))}
              layout="vertical"
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" domain={[0, 100]} unit="%" tick={{ fontSize: 11, fill: "#94a3b8" }} />
              <YAxis type="category" dataKey="name" width={90} tick={{ fontSize: 11, fill: "#64748b" }} />
              <Tooltip
                formatter={(v) => [`${v}%`, "Completion Rate"]}
                labelFormatter={(l) => `Category: ${l}`}
                contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "12px" }}
              />
              <Bar dataKey="rate" name="Completion %" fill="#2563eb" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Downloadable reports */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-bold text-slate-900 mb-4">Available Reports</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { title: "CE Credit Hour Report — Q1 2025", desc: "Full breakdown of CE credits by employee and course", type: "Compliance" },
              { title: "Compliance Training Status", desc: "Department-level mandatory training completion", type: "Compliance" },
              { title: "User Enrollment Report", desc: "All user enrollments with progress status", type: "Analytics" },
              { title: "Course Performance Report", desc: "Rating, completion, and engagement metrics per course", type: "Analytics" },
              { title: "Certificate Audit Trail", desc: "All issued certificates with verification IDs", type: "Audit" },
              { title: "Platform Usage Statistics", desc: "Monthly active users, time-on-platform, and engagement", type: "Analytics" },
            ].map((report) => (
              <div key={report.title} className="flex flex-col rounded-xl border border-slate-200 p-4 hover:border-blue-200 hover:shadow-sm transition-all">
                <div className="flex items-start justify-between mb-2">
                  <FileText className="h-5 w-5 text-blue-500 shrink-0" />
                  <Badge
                    variant={report.type === "Compliance" ? "warning" : report.type === "Audit" ? "purple" : "info"}
                    className="text-xs"
                  >
                    {report.type}
                  </Badge>
                </div>
                <p className="text-sm font-semibold text-slate-800 mb-1">{report.title}</p>
                <p className="text-xs text-slate-500 mb-3 flex-1">{report.desc}</p>
                <Button size="sm" variant="outline" className="w-full gap-1.5">
                  <Download className="h-3.5 w-3.5" /> Download CSV
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
