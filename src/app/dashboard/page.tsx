import Link from "next/link";
import {
  Award,
  BookOpen,
  Clock,
  MessageSquare,
  TrendingUp,
  Users,
  Zap,
  AlertCircle,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatsCard from "@/components/dashboard/StatsCard";
import CourseCard from "@/components/courses/CourseCard";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  mockCourses,
  mockEnrollments,
  mockCertificates,
  mockAnnouncements,
} from "@/lib/data";
import { formatDate } from "@/lib/utils";

const currentUser = { id: "u3", name: "David Chen", role: "student" as const };

export default function StudentDashboard() {
  const enrollments = mockEnrollments.filter((e) => e.userId === currentUser.id);
  const enrolledCourses = enrollments.map((e) => {
    const course = mockCourses.find((c) => c.id === e.courseId)!;
    return { ...e, course };
  });
  const activeCourses = enrolledCourses.filter((e) => e.progress < 100);
  const completedCourses = enrolledCourses.filter((e) => e.progress === 100);
  const totalCECredits = mockCertificates
    .filter((c) => c.userId === currentUser.id)
    .reduce((sum, c) => sum + (c.ceCreditHours || 0), 0);
  const totalTimeSpent = enrollments.reduce((sum, e) => sum + e.timeSpent, 0);
  const recommendedCourses = mockCourses
    .filter((c) => !enrollments.find((e) => e.courseId === c.id))
    .slice(0, 3);

  const priorityAnnouncements = mockAnnouncements.filter(
    (a) => a.priority === "high" && a.targetAudience.includes("student")
  );

  return (
    <DashboardLayout role={currentUser.role} userName={currentUser.name}>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome back, {currentUser.name.split(" ")[0]}! 👋
          </h1>
          <p className="text-slate-500 mt-1">
            Continue your insurance learning journey. You&apos;re making great progress.
          </p>
        </div>

        {/* Urgent announcements */}
        {priorityAnnouncements.length > 0 && (
          <div className="space-y-2">
            {priorityAnnouncements.map((a) => (
              <div
                key={a.id}
                className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
              >
                <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-red-800">{a.title}</p>
                  <p className="text-xs text-red-600 mt-0.5">{a.body}</p>
                </div>
                <Badge variant="destructive" className="shrink-0 ml-auto">Urgent</Badge>
              </div>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Active Courses"
            value={activeCourses.length}
            subtitle="Currently enrolled"
            icon={BookOpen}
            color="blue"
            trend={{ value: 25, positive: true }}
          />
          <StatsCard
            title="Completed"
            value={completedCourses.length}
            subtitle="Courses finished"
            icon={TrendingUp}
            color="green"
          />
          <StatsCard
            title="CE Credits"
            value={totalCECredits}
            subtitle="Hours earned"
            icon={Zap}
            color="amber"
            trend={{ value: 15, positive: true }}
          />
          <StatsCard
            title="Learning Time"
            value={`${Math.round(totalTimeSpent / 60)}h`}
            subtitle="Total hours spent"
            icon={Clock}
            color="teal"
          />
        </div>

        {/* Active Courses */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900">Continue Learning</h2>
            <Link href="/dashboard/my-courses">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </div>

          {activeCourses.length === 0 ? (
            <div className="rounded-xl border-2 border-dashed border-slate-200 p-10 text-center">
              <BookOpen className="h-10 w-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 font-medium">No active courses yet</p>
              <Link href="/courses">
                <Button className="mt-3" size="sm">Browse Courses</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {activeCourses.map(({ course, progress, lastAccessedAt }) => (
                <div
                  key={course.id}
                  className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100">
                      <BookOpen className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 truncate">{course.title}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Badge variant="secondary" className="text-xs">{course.level}</Badge>
                        <span className="text-xs text-slate-500">
                          Last accessed: {formatDate(lastAccessedAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="sm:w-48">
                    <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                      <span>Progress</span>
                      <span className="font-bold text-slate-800">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2 mb-3" />
                    <Link href={`/courses/${course.id}/learn`}>
                      <Button size="sm" className="w-full">Continue</Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Certificates */}
          <div className="lg:col-span-1 bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900">My Certificates</h3>
              <Link href="/certificates">
                <Button variant="ghost" size="sm" className="text-xs">View All</Button>
              </Link>
            </div>
            {mockCertificates.filter(c => c.userId === currentUser.id).length === 0 ? (
              <div className="text-center py-6">
                <Award className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500">No certificates yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {mockCertificates.filter(c => c.userId === currentUser.id).map((cert) => (
                  <div key={cert.id} className="flex items-start gap-3 rounded-lg bg-amber-50 border border-amber-100 p-3">
                    <Award className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-800 line-clamp-2">{cert.courseTitle}</p>
                      <p className="text-xs text-slate-500 mt-0.5">Issued: {formatDate(cert.issueDate)}</p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <Zap className="h-3 w-3 text-blue-500" />
                        <span className="text-xs font-medium text-blue-600">{cert.ceCreditHours} CE Credits</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recommended Courses */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900">Recommended For You</h3>
              <Link href="/courses">
                <Button variant="ghost" size="sm" className="text-xs">Browse All</Button>
              </Link>
            </div>
            <div className="space-y-3">
              {recommendedCourses.map((course) => (
                <div key={course.id} className="flex items-center gap-3 rounded-lg border border-slate-100 p-3 hover:border-blue-200 hover:bg-blue-50/30 transition-colors">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                    <BookOpen className="h-5 w-5 text-slate-500" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-800 truncate">{course.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Badge variant="secondary" className="text-xs">{course.level}</Badge>
                      <span className="text-xs text-slate-500">{course.ceCreditHours} CE hrs</span>
                    </div>
                  </div>
                  <Link href={`/courses/${course.id}`}>
                    <Button size="sm" variant="outline" className="shrink-0">Enroll</Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Announcements */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="h-5 w-5 text-blue-600" />
            <h3 className="font-bold text-slate-900">Latest Announcements</h3>
          </div>
          <div className="space-y-3">
            {mockAnnouncements.map((a) => (
              <div key={a.id} className="flex items-start gap-3 rounded-lg border border-slate-100 p-3">
                <div className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                  a.priority === "high" ? "bg-red-500" : a.priority === "medium" ? "bg-amber-500" : "bg-green-500"
                }`} />
                <div>
                  <p className="text-sm font-semibold text-slate-800">{a.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{a.body}</p>
                  <p className="text-xs text-slate-400 mt-1">{formatDate(a.createdAt)} · {a.authorName}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
