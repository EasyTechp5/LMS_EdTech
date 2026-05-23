"use client";

import { useState } from "react";
import { Search, SlidersHorizontal, BookOpen } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import CourseCard from "@/components/courses/CourseCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockCourses } from "@/lib/data";
import type { CourseCategory, CourseLevel } from "@/types";

const categories: CourseCategory[] = [
  "Life Insurance",
  "General Insurance",
  "Compliance & Regulatory",
  "Sales & Marketing",
  "Risk Management",
  "Underwriting",
  "Claims",
  "Customer Service",
];

const levels: CourseLevel[] = ["Beginner", "Intermediate", "Advanced"];

export default function CourseCatalogPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory | "All">("All");
  const [selectedLevel, setSelectedLevel] = useState<CourseLevel | "All">("All");
  const [certifiedOnly, setCertifiedOnly] = useState(false);

  const filtered = mockCourses.filter((c) => {
    const matchesSearch =
      search === "" ||
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase()) ||
      c.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = selectedCategory === "All" || c.category === selectedCategory;
    const matchesLevel = selectedLevel === "All" || c.level === selectedLevel;
    const matchesCertified = !certifiedOnly || c.isCertified;
    return matchesSearch && matchesCategory && matchesLevel && matchesCertified;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar userRole="student" userName="David Chen" />

      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 py-12 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-3xl font-bold text-white mb-2">Insurance Course Catalog</h1>
          <p className="text-slate-300 mb-6">
            {mockCourses.length} professionally accredited courses across all insurance disciplines
          </p>
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search courses by topic, skill, or keyword..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 h-12 rounded-xl border-0 shadow-lg text-base"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters sidebar */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="bg-white rounded-xl border border-slate-200 p-5 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <SlidersHorizontal className="h-4 w-4 text-slate-600" />
                <h3 className="font-semibold text-slate-900">Filters</h3>
                {(selectedCategory !== "All" || selectedLevel !== "All" || certifiedOnly) && (
                  <button
                    onClick={() => {
                      setSelectedCategory("All");
                      setSelectedLevel("All");
                      setCertifiedOnly(false);
                    }}
                    className="ml-auto text-xs text-blue-600 hover:underline"
                  >
                    Clear all
                  </button>
                )}
              </div>

              <div className="mb-5">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Category</p>
                <div className="space-y-1">
                  {(["All", ...categories] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat as CourseCategory | "All")}
                      className={`w-full text-left rounded-lg px-3 py-2 text-sm transition-colors ${
                        selectedCategory === cat
                          ? "bg-blue-600 text-white font-medium"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Level</p>
                <div className="space-y-1">
                  {(["All", ...levels] as const).map((level) => (
                    <button
                      key={level}
                      onClick={() => setSelectedLevel(level as CourseLevel | "All")}
                      className={`w-full text-left rounded-lg px-3 py-2 text-sm transition-colors ${
                        selectedLevel === level
                          ? "bg-blue-600 text-white font-medium"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Certification</p>
                <label className="flex items-center gap-2 cursor-pointer rounded-lg px-3 py-2 hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={certifiedOnly}
                    onChange={(e) => setCertifiedOnly(e.target.checked)}
                    className="rounded border-slate-300 text-blue-600"
                  />
                  <span className="text-sm text-slate-700">Certified courses only</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Course grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-slate-600">
                Showing <span className="font-semibold text-slate-900">{filtered.length}</span> courses
                {selectedCategory !== "All" && (
                  <> in <span className="font-semibold">{selectedCategory}</span></>
                )}
              </p>
              <div className="flex items-center gap-2">
                {selectedCategory !== "All" && (
                  <Badge variant="info">{selectedCategory}</Badge>
                )}
                {selectedLevel !== "All" && (
                  <Badge variant="secondary">{selectedLevel}</Badge>
                )}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-xl border-2 border-dashed border-slate-200 p-14 text-center">
                <BookOpen className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500 font-medium text-lg mb-1">No courses found</p>
                <p className="text-slate-400 text-sm">Try adjusting your search or filters</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearch("");
                    setSelectedCategory("All");
                    setSelectedLevel("All");
                    setCertifiedOnly(false);
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
