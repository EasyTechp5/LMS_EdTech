"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Clock,
  Edit,
  Eye,
  MoreVertical,
  Plus,
  Search,
  Star,
  Trash2,
  Users,
  Zap,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockCourses } from "@/lib/data";
import { formatDate, formatDuration } from "@/lib/utils";
import type { CourseStatus } from "@/types";

const statusColor: Record<CourseStatus, string> = {
  Published: "success",
  Draft: "warning",
  Archived: "secondary",
};

export default function AdminCoursesPage() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<CourseStatus | "All">("All");

  const filtered = mockCourses.filter((c) => {
    const matchSearch =
      search === "" ||
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase()) ||
      c.instructor.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "All" || c.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <DashboardLayout role="admin" userName="James Okafor">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Course Management</h1>
            <p className="text-slate-500 mt-1">
              {mockCourses.filter(c => c.status === "Published").length} published ·{" "}
              {mockCourses.filter(c => c.status === "Draft").length} draft
            </p>
          </div>
          <Link href="/instructor/create">
            <Button className="gap-2 self-start">
              <Plus className="h-4 w-4" /> Create Course
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            {(["All", "Published", "Draft", "Archived"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  filterStatus === s
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Course table */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  {["Course", "Category", "Instructor", "Enrollments", "Rating", "CE Hrs", "Status", "Updated", "Actions"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((course) => (
                  <tr key={course.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3 max-w-xs">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100">
                          <BookOpen className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">{course.title}</p>
                          <p className="text-xs text-slate-500 flex items-center gap-1">
                            <Clock className="h-3 w-3" /> {formatDuration(course.duration)}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap">{course.category}</td>
                    <td className="px-4 py-3.5 text-sm text-slate-700 whitespace-nowrap">{course.instructor}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1 text-sm text-slate-700">
                        <Users className="h-3.5 w-3.5 text-slate-400" />
                        {course.enrolledCount.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1 text-sm text-slate-700">
                        <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                        {course.rating}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1 text-sm text-slate-700">
                        <Zap className="h-3.5 w-3.5 text-blue-500" />
                        {course.ceCreditHours ?? "—"}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge variant={statusColor[course.status] as "success" | "warning" | "secondary"}>
                        {course.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-500 whitespace-nowrap">
                      {formatDate(course.updatedAt)}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1">
                        <Link href={`/courses/${course.id}`}>
                          <button className="rounded p-1.5 hover:bg-slate-100 text-slate-400 hover:text-blue-600" title="Preview">
                            <Eye className="h-4 w-4" />
                          </button>
                        </Link>
                        <button className="rounded p-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-700" title="Edit">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="rounded p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-500" title="Delete">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-10 text-slate-500">No courses match your search.</div>
          )}
          <div className="flex items-center justify-between px-4 py-3 border-t border-slate-200 bg-slate-50">
            <p className="text-xs text-slate-500">Showing {filtered.length} of {mockCourses.length} courses</p>
            <div className="flex gap-1">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="outline" size="sm" disabled>Next</Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
