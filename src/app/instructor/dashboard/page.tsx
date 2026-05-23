import Link from "next/link";
import {
  Award,
  BookOpen,
  GraduationCap,
  PlusCircle,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatsCard from "@/components/dashboard/StatsCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { mockCourses, mockUsers } from "@/lib/data";
import { formatDate } from "@/lib/utils";

const instructorCourses = mockCourses.filter(
  (c) => c.instructor === "Sarah Mitchell"
);

const totalEnrollments = instructorCourses.reduce(
  (sum, c) => sum + c.enrolledCount,
  0
);
const avgRating =
  instructorCourses.reduce((sum, c) => sum + c.rating, 0) /
  instructorCourses.length;

export default function InstructorDashboard() {
  return (
    <DashboardLayout role="instructor" userName="Sarah Mitchell">
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Instructor Dashboard</h1>
            <p className="text-slate-500 mt-1">
              Manage your courses and track learner progress
            </p>
          </div>
          <Link href="/instructor/create">
            <Button className="gap-2 self-start">
              <PlusCircle className="h-4 w-4" /> Create New Course
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="My Courses"
            value={instructorCourses.length}
            subtitle="Published courses"
            icon={BookOpen}
            color="blue"
          />
          <StatsCard
            title="Total Students"
            value={totalEnrollments.toLocaleString()}
            subtitle="Enrolled learners"
            icon={Users}
            color="teal"
            trend={{ value: 8, positive: true }}
          />
          <StatsCard
            title="Avg. Rating"
            value={avgRating.toFixed(1)}
            subtitle="Out of 5.0"
            icon={Star}
            color="amber"
          />
          <StatsCard
            title="Certificates"
            value={Math.round(totalEnrollments * 0.87)}
            subtitle="Issued by my courses"
            icon={Award}
            color="green"
            trend={{ value: 12, positive: true }}
          />
        </div>

        {/* My Courses */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900">My Courses</h2>
            <Link href="/instructor/my-courses">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </div>
          <div className="space-y-4">
            {instructorCourses.map((course) => (
              <div
                key={course.id}
                className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 hover:shadow-md transition-shadow"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-100">
                  <BookOpen className="h-7 w-7 text-blue-600" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap gap-2 items-center mb-1">
                    <p className="font-semibold text-slate-900">{course.title}</p>
                    <Badge variant="success" className="text-xs">Published</Badge>
                    {course.isCertified && (
                      <Badge variant="warning" className="text-xs gap-1">
                        <Award className="h-3 w-3" /> Certified
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mb-2">{course.category} · Level: {course.level}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-slate-400" />
                      {course.enrolledCount.toLocaleString()} enrolled
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                      {course.rating} ({course.reviewCount} reviews)
                    </span>
                    <span className="flex items-center gap-1">
                      <TrendingUp className="h-3.5 w-3.5 text-green-500" />
                      {course.completionRate}% completion
                    </span>
                  </div>
                </div>

                <div className="sm:w-40 shrink-0">
                  <p className="text-xs text-slate-500 mb-1">Completion Rate</p>
                  <Progress value={course.completionRate} className="h-2 mb-3" />
                  <Link href={`/courses/${course.id}`}>
                    <Button variant="outline" size="sm" className="w-full">View Course</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Top students */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900 mb-4">Recent Learners</h3>
            <div className="space-y-3">
              {mockUsers.filter(u => u.role === "student").map((user) => (
                <div key={user.id} className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
                    {user.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800">{user.name}</p>
                    <p className="text-xs text-slate-500">{user.department}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold text-slate-800">{user.completedCourses}</p>
                    <p className="text-xs text-slate-500">courses done</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Course performance */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900 mb-4">Course Performance</h3>
            <div className="space-y-4">
              {instructorCourses.map((course) => (
                <div key={course.id}>
                  <div className="flex justify-between mb-1">
                    <p className="text-sm font-medium text-slate-700 truncate pr-2">{course.title}</p>
                    <span className="text-sm font-bold text-slate-900 shrink-0">{course.completionRate}%</span>
                  </div>
                  <Progress value={course.completionRate} className="h-2" />
                  <p className="text-xs text-slate-500 mt-1">
                    {course.enrolledCount.toLocaleString()} learners · {formatDate(course.updatedAt)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
