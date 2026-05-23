import Link from "next/link";
import {
  Award,
  BookOpen,
  Clock,
  Star,
  Users,
  GraduationCap,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { formatDuration } from "@/lib/utils";
import type { Course } from "@/types";

interface CourseCardProps {
  course: Course;
  progress?: number;
  enrolled?: boolean;
  compact?: boolean;
}

const levelColors = {
  Beginner: "success",
  Intermediate: "warning",
  Advanced: "destructive",
} as const;

const categoryColors: Record<string, string> = {
  "Life Insurance": "bg-blue-100 text-blue-700",
  "General Insurance": "bg-teal-100 text-teal-700",
  "Compliance & Regulatory": "bg-purple-100 text-purple-700",
  "Sales & Marketing": "bg-orange-100 text-orange-700",
  "Risk Management": "bg-red-100 text-red-700",
  "Customer Service": "bg-green-100 text-green-700",
  Underwriting: "bg-indigo-100 text-indigo-700",
  Claims: "bg-yellow-100 text-yellow-700",
};

export default function CourseCard({ course, progress, enrolled, compact }: CourseCardProps) {
  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);

  return (
    <div className="group flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-blue-200 transition-all duration-200">
      {/* Thumbnail */}
      <div className="relative h-44 bg-gradient-to-br from-slate-700 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
          <div className="h-14 w-14 rounded-full bg-white/10 flex items-center justify-center mb-3">
            <BookOpen className="h-7 w-7 text-white/90" />
          </div>
          <div
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              categoryColors[course.category] || "bg-blue-100 text-blue-700"
            }`}
          >
            {course.category}
          </div>
        </div>

        {/* Certified badge */}
        {course.isCertified && (
          <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-xs font-bold text-amber-900 shadow-sm">
            <Award className="h-3 w-3" /> Certified
          </div>
        )}

        {/* CE Credits */}
        {course.ceCreditHours && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-700">
            <Zap className="h-3 w-3 text-blue-600" /> {course.ceCreditHours} CE Credits
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant={levelColors[course.level]}>{course.level}</Badge>
          <span className="text-xs text-slate-500">{course.language}</span>
        </div>

        <h3 className="font-semibold text-slate-900 leading-snug mb-1 group-hover:text-blue-700 transition-colors line-clamp-2">
          {course.title}
        </h3>

        {!compact && (
          <p className="text-xs text-slate-500 mb-3 line-clamp-2 leading-relaxed">
            {course.description}
          </p>
        )}

        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3.5 w-3.5 ${
                  i < Math.floor(course.rating)
                    ? "text-amber-400 fill-amber-400"
                    : "text-slate-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-semibold text-slate-700">{course.rating}</span>
          <span className="text-xs text-slate-400">({course.reviewCount})</span>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            {formatDuration(course.duration)}
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="h-3.5 w-3.5 text-slate-400" />
            {totalLessons} lessons
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5 text-slate-400" />
            {course.enrolledCount.toLocaleString()}
          </div>
        </div>

        <div className="flex items-center gap-1.5 mb-4">
          <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center">
            <GraduationCap className="h-3.5 w-3.5 text-blue-600" />
          </div>
          <span className="text-xs text-slate-600 font-medium">{course.instructor}</span>
        </div>

        {/* Progress bar for enrolled */}
        {enrolled && progress !== undefined && (
          <div className="mb-3">
            <div className="flex justify-between text-xs text-slate-500 mb-1.5">
              <span>Progress</span>
              <span className="font-semibold text-slate-700">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        <div className="mt-auto">
          <Link href={`/courses/${course.id}`}>
            <Button
              variant={enrolled ? "outline" : "default"}
              className="w-full"
              size="sm"
            >
              {enrolled
                ? progress === 100
                  ? "Review Course"
                  : "Continue Learning"
                : "View Course"}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
