import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Award,
  BookOpen,
  CheckCircle,
  Clock,
  Globe,
  GraduationCap,
  Lock,
  PlayCircle,
  Star,
  Users,
  Zap,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { mockCourses, mockEnrollments } from "@/lib/data";
import { formatDate, formatDuration } from "@/lib/utils";

interface Props {
  params: Promise<{ id: string }>;
}

const lessonTypeIcon = {
  video: PlayCircle,
  text: BookOpen,
  quiz: CheckCircle,
  document: BookOpen,
};

export default async function CourseDetailPage({ params }: Props) {
  const { id } = await params;
  const course = mockCourses.find((c) => c.id === id);
  if (!course) notFound();

  const enrollment = mockEnrollments.find(
    (e) => e.courseId === id && e.userId === "u3"
  );
  const isEnrolled = !!enrollment;
  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar userRole="student" userName="David Chen" />

      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge className="bg-blue-500/20 text-blue-200 border-blue-500/30">
                  {course.category}
                </Badge>
                <Badge className="bg-white/10 text-white border-white/20">
                  {course.level}
                </Badge>
                {course.isCertified && (
                  <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30">
                    <Award className="h-3 w-3 mr-1" /> Certified
                  </Badge>
                )}
              </div>

              <h1 className="text-3xl font-bold text-white mb-4 leading-tight">
                {course.title}
              </h1>

              <p className="text-slate-300 mb-6 leading-relaxed">{course.description}</p>

              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
                <div className="flex items-center gap-1">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < Math.floor(course.rating) ? "text-amber-400 fill-amber-400" : "text-slate-600"}`} />
                    ))}
                  </div>
                  <span className="font-semibold text-white ml-1">{course.rating}</span>
                  <span>({course.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {course.enrolledCount.toLocaleString()} enrolled
                </div>
                <div className="flex items-center gap-1">
                  <Globe className="h-4 w-4" />
                  {course.language}
                </div>
                <div className="text-slate-400 text-xs">
                  Updated {formatDate(course.updatedAt)}
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{course.instructor}</p>
                  <p className="text-slate-400 text-xs">{course.instructorBio}</p>
                </div>
              </div>
            </div>

            {/* Enrollment card */}
            <div className="bg-white rounded-2xl shadow-2xl p-6">
              <div className="h-36 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center mb-5">
                <div className="text-center text-white">
                  <BookOpen className="h-12 w-12 mx-auto mb-2 opacity-80" />
                  <p className="font-semibold">{course.category}</p>
                </div>
              </div>

              {isEnrolled && enrollment && (
                <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                  <div className="flex justify-between text-xs text-slate-600 mb-1.5">
                    <span>Your Progress</span>
                    <span className="font-bold text-slate-900">{enrollment.progress}%</span>
                  </div>
                  <Progress value={enrollment.progress} className="h-2.5" />
                  <p className="text-xs text-slate-500 mt-1.5">
                    {Math.round((enrollment.progress / 100) * totalLessons)} of {totalLessons} lessons completed
                  </p>
                </div>
              )}

              <div className="space-y-2.5 mb-5">
                {[
                  { icon: Clock, label: "Duration", value: formatDuration(course.duration) },
                  { icon: BookOpen, label: "Lessons", value: `${totalLessons} lessons in ${course.modules.length} modules` },
                  { icon: GraduationCap, label: "Certificate", value: course.isCertified ? "Yes — Internationally Recognized" : "Completion badge" },
                  { icon: Zap, label: "CE Credits", value: course.ceCreditHours ? `${course.ceCreditHours} credit hours` : "N/A" },
                  { icon: Users, label: "Completion Rate", value: `${course.completionRate}% of learners complete` },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3 text-sm">
                    <Icon className="h-4 w-4 text-slate-400 shrink-0" />
                    <span className="text-slate-500">{label}:</span>
                    <span className="font-medium text-slate-800">{value}</span>
                  </div>
                ))}
              </div>

              {isEnrolled ? (
                <Link href={`/courses/${course.id}/learn`}>
                  <Button className="w-full gap-2" size="lg">
                    <PlayCircle className="h-5 w-5" />
                    {enrollment!.progress === 100 ? "Review Course" : "Continue Learning"}
                  </Button>
                </Link>
              ) : (
                <>
                  <Link href={`/courses/${course.id}/learn`}>
                    <Button className="w-full gap-2 mb-2" size="lg">
                      <PlayCircle className="h-5 w-5" /> Enroll Now — Free
                    </Button>
                  </Link>
                  <p className="text-center text-xs text-slate-500">30-day access included. CE credits upon completion.</p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Objectives */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4">What You&apos;ll Learn</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {course.objectives.map((obj) => (
                  <div key={obj} className="flex items-start gap-2.5">
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">{obj}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-slate-900">Course Curriculum</h2>
                <span className="text-sm text-slate-500">
                  {course.modules.length} modules · {totalLessons} lessons · {formatDuration(course.duration)}
                </span>
              </div>

              <div className="space-y-3">
                {course.modules.map((module, mIdx) => (
                  <details key={module.id} className="group border border-slate-200 rounded-xl overflow-hidden" open={mIdx === 0}>
                    <summary className="flex items-center justify-between p-4 bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors list-none">
                      <div className="flex items-center gap-3">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white text-xs font-bold">
                          {mIdx + 1}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{module.title}</p>
                          <p className="text-xs text-slate-500">{module.lessons.length} lessons</p>
                        </div>
                      </div>
                      <span className="text-slate-400 text-sm font-medium group-open:hidden">▸</span>
                      <span className="text-slate-400 text-sm font-medium hidden group-open:inline">▾</span>
                    </summary>
                    <div className="divide-y divide-slate-100">
                      {module.lessons.map((lesson) => {
                        const Icon = lessonTypeIcon[lesson.type];
                        return (
                          <div key={lesson.id} className="flex items-center gap-3 px-4 py-3">
                            <Icon className={`h-4 w-4 shrink-0 ${lesson.completed ? "text-green-500" : lesson.locked ? "text-slate-300" : "text-blue-500"}`} />
                            <span className={`flex-1 text-sm ${lesson.locked ? "text-slate-400" : "text-slate-700"}`}>
                              {lesson.title}
                            </span>
                            {lesson.locked && <Lock className="h-3.5 w-3.5 text-slate-300" />}
                            {lesson.completed && <CheckCircle className="h-4 w-4 text-green-500" />}
                            <span className="text-xs text-slate-400 shrink-0">{lesson.duration}m</span>
                          </div>
                        );
                      })}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Tags */}
            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <h3 className="font-semibold text-slate-900 mb-3">Topics Covered</h3>
              <div className="flex flex-wrap gap-2">
                {course.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* CE Credit Info */}
            {course.ceCreditHours && (
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-5 text-white">
                <Zap className="h-6 w-6 mb-2 opacity-80" />
                <p className="font-bold text-xl mb-1">{course.ceCreditHours} CE Credit Hours</p>
                <p className="text-blue-100 text-sm">
                  Recognized by major insurance regulatory bodies. Credits automatically recorded upon completion.
                </p>
              </div>
            )}

            {/* Stats */}
            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <h3 className="font-semibold text-slate-900 mb-3">Course Stats</h3>
              <div className="space-y-2">
                {[
                  { label: "Enrolled Learners", value: course.enrolledCount.toLocaleString() },
                  { label: "Average Rating", value: `${course.rating} / 5.0` },
                  { label: "Completion Rate", value: `${course.completionRate}%` },
                  { label: "Created", value: formatDate(course.createdAt) },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-slate-500">{label}</span>
                    <span className="font-semibold text-slate-800">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
