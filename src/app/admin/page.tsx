"use client";

import {
  Award,
  BookOpen,
  TrendingUp,
  Users,
  Zap,
  BarChart3,
  GraduationCap,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from "recharts";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatsCard from "@/components/dashboard/StatsCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  adminStats,
  mockCourses,
  mockUsers,
  monthlyEnrollmentData,
  categoryEnrollmentData,
} from "@/lib/data";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

const COLORS = ["#2563eb", "#0d9488", "#7c3aed", "#f59e0b", "#dc2626", "#16a34a", "#6366f1", "#d97706"];

export default function AdminDashboard() {
  const recentUsers = mockUsers.slice(0, 5);
  const topCourses = [...mockCourses].sort((a, b) => b.enrolledCount - a.enrolledCount).slice(0, 5);

  return (
    <DashboardLayout role="admin" userName="James Okafor">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
            <p className="text-slate-500 mt-1">
              Platform overview — InsureLearn Academy LMS
            </p>
          </div>
          <div className="flex gap-2">
            <Link href="/admin/courses">
              <Button variant="outline" size="sm" className="gap-1.5">
                <BookOpen className="h-4 w-4" /> Manage Courses
              </Button>
            </Link>
            <Link href="/admin/users">
              <Button size="sm" className="gap-1.5">
                <Users className="h-4 w-4" /> Manage Users
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Total Users"
            value={adminStats.totalUsers}
            subtitle="Registered learners"
            icon={Users}
            color="blue"
            trend={{ value: 12, positive: true }}
          />
          <StatsCard
            title="Total Courses"
            value={adminStats.totalCourses}
            subtitle="Published & active"
            icon={BookOpen}
            color="purple"
            trend={{ value: 8, positive: true }}
          />
          <StatsCard
            title="Enrollments"
            value={adminStats.totalEnrollments}
            subtitle="All-time total"
            icon={GraduationCap}
            color="teal"
            trend={{ value: 18, positive: true }}
          />
          <StatsCard
            title="Completion Rate"
            value={`${adminStats.completionRate}%`}
            subtitle="Platform average"
            icon={TrendingUp}
            color="green"
            trend={{ value: 3, positive: true }}
          />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Active Learners"
            value={adminStats.activeLearners}
            subtitle="Last 30 days"
            icon={Users}
            color="amber"
          />
          <StatsCard
            title="Certificates Issued"
            value={adminStats.certificatesIssued}
            subtitle="All-time"
            icon={Award}
            color="green"
            trend={{ value: 22, positive: true }}
          />
          <StatsCard
            title="Avg. Rating"
            value={`${adminStats.avgRating}/5`}
            subtitle="Across all courses"
            icon={BarChart3}
            color="blue"
          />
          <StatsCard
            title="CE Credits Issued"
            value={adminStats.totalCECredits.toLocaleString()}
            subtitle="Total credit hours"
            icon={Zap}
            color="purple"
            trend={{ value: 15, positive: true }}
          />
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Enrollment trend */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="font-bold text-slate-900 mb-1">Monthly Enrollments & Completions</h3>
            <p className="text-xs text-slate-500 mb-5">12-month overview — 2024</p>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyEnrollmentData} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    fontSize: "12px",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Bar dataKey="enrollments" name="Enrollments" fill="#2563eb" radius={[4, 4, 0, 0]} />
                <Bar dataKey="completions" name="Completions" fill="#0d9488" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Category breakdown */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="font-bold text-slate-900 mb-1">Enrollments by Category</h3>
            <p className="text-xs text-slate-500 mb-4">Distribution across course categories</p>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={categoryEnrollmentData}
                  cx="50%"
                  cy="45%"
                  outerRadius={85}
                  dataKey="value"
                  nameKey="category"
                >
                  {categoryEnrollmentData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [(value as number).toLocaleString(), name]}
                  contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "11px" }}
                />
                <Legend
                  wrapperStyle={{ fontSize: "10px" }}
                  formatter={(value) => value.length > 18 ? value.slice(0, 18) + "…" : value}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Completion trend line chart */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="font-bold text-slate-900 mb-1">Completion Rate Trend</h3>
          <p className="text-xs text-slate-500 mb-5">Monthly completion percentage across the platform</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyEnrollmentData.map(d => ({
              ...d,
              rate: Math.round((d.completions / d.enrollments) * 100)
            }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} />
              <YAxis unit="%" domain={[60, 100]} tick={{ fontSize: 11, fill: "#94a3b8" }} />
              <Tooltip
                formatter={(v) => [`${v}%`, "Completion Rate"]}
                contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "12px" }}
              />
              <Line type="monotone" dataKey="rate" stroke="#7c3aed" strokeWidth={2.5} dot={{ r: 4, fill: "#7c3aed" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bottom grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Top courses */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900">Top Courses by Enrollment</h3>
              <Link href="/admin/courses">
                <Button variant="ghost" size="sm" className="text-xs">View All</Button>
              </Link>
            </div>
            <div className="space-y-3">
              {topCourses.map((course, idx) => (
                <div key={course.id} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                    {idx + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{course.title}</p>
                    <p className="text-xs text-slate-500">{course.enrolledCount.toLocaleString()} enrolled</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold text-slate-800">{course.completionRate}%</p>
                    <p className="text-xs text-slate-500">completion</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent users */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900">Recent Users</h3>
              <Link href="/admin/users">
                <Button variant="ghost" size="sm" className="text-xs">View All</Button>
              </Link>
            </div>
            <div className="space-y-3">
              {recentUsers.map((user) => (
                <div key={user.id} className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
                    {user.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{user.name}</p>
                    <p className="text-xs text-slate-500">{user.department}</p>
                  </div>
                  <Badge
                    variant={user.role === "admin" ? "purple" : user.role === "instructor" ? "info" : "secondary"}
                    className="shrink-0 capitalize"
                  >
                    {user.role}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Compliance Overview */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="h-5 w-5 text-amber-500" />
            <h3 className="font-bold text-slate-900">Compliance Training Status</h3>
            <Badge variant="warning" className="ml-auto">Action Required</Badge>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                dept: "Sales Division",
                total: 145,
                completed: 112,
                color: "bg-green-500",
              },
              {
                dept: "Underwriting",
                total: 89,
                completed: 54,
                color: "bg-amber-500",
              },
              {
                dept: "Claims Department",
                total: 67,
                completed: 31,
                color: "bg-red-500",
              },
            ].map((item) => (
              <div key={item.dept} className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                <div className="flex justify-between mb-2">
                  <p className="text-sm font-semibold text-slate-800">{item.dept}</p>
                  {item.completed / item.total >= 0.8 ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-amber-500" />
                  )}
                </div>
                <p className="text-2xl font-bold text-slate-900 mb-1">
                  {Math.round((item.completed / item.total) * 100)}%
                </p>
                <p className="text-xs text-slate-500 mb-2">
                  {item.completed}/{item.total} employees completed
                </p>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color} rounded-full`}
                    style={{ width: `${(item.completed / item.total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
