"use client";

import { useState, use } from "react";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Lock,
  PlayCircle,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { mockCourses } from "@/lib/data";
import { cn } from "@/lib/utils";

const lessonTypeIcon = {
  video: PlayCircle,
  text: BookOpen,
  quiz: CheckCircle,
  document: BookOpen,
};

const quizQuestions = [
  {
    id: "q1",
    question: "Which of the following best describes the primary purpose of life insurance?",
    options: [
      "To provide investment returns for policyholders",
      "To provide financial protection to beneficiaries upon the insured's death",
      "To cover medical expenses during illness",
      "To replace property lost or damaged in accidents",
    ],
    correctAnswer: 1,
    explanation:
      "Life insurance primarily provides financial protection and income replacement for beneficiaries upon the insured's death, ensuring their financial security.",
  },
  {
    id: "q2",
    question: "Under Solvency II, what is the purpose of the Solvency Capital Requirement (SCR)?",
    options: [
      "To define minimum capital needed to cover insurance liabilities over the next 12 months",
      "To absorb unexpected losses and give assurance to policyholders over a one-year period at a 99.5% confidence level",
      "To set the maximum premium an insurer may charge",
      "To establish minimum staffing levels in insurance companies",
    ],
    correctAnswer: 1,
    explanation:
      "The SCR is the level of capital required to ensure that insurers can absorb unexpected losses at a 99.5% confidence level over a one-year horizon, protecting policyholders.",
  },
  {
    id: "q3",
    question: "In insurance underwriting, 'adverse selection' refers to:",
    options: [
      "When an insurer selects unprofitable risks intentionally",
      "The tendency for higher-risk individuals to seek insurance more than lower-risk ones",
      "When a policyholder cancels a policy due to high premiums",
      "A reinsurance treaty that adversely affects the cedant",
    ],
    correctAnswer: 1,
    explanation:
      "Adverse selection occurs when individuals with higher-than-average risk are more likely to purchase insurance, leading to an imbalanced risk pool for the insurer.",
  },
];

interface Props {
  params: Promise<{ id: string }>;
}

export default function LearnPage({ params }: Props) {
  const { id } = use(params);
  const course = mockCourses.find((c) => c.id === id);

  const allLessons = course?.modules.flatMap((m) => m.lessons) ?? [];
  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(
    new Set(allLessons.filter((l) => l.completed).map((l) => l.id))
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500">Course not found.</p>
      </div>
    );
  }

  const currentLesson = allLessons[currentLessonIdx];
  const progressPercent = Math.round((completedLessons.size / allLessons.length) * 100);
  const moduleForLesson = course.modules.find((m) =>
    m.lessons.some((l) => l.id === currentLesson?.id)
  );

  const handleComplete = () => {
    if (!currentLesson) return;
    setCompletedLessons((prev) => new Set([...prev, currentLesson.id]));
    if (currentLessonIdx < allLessons.length - 1) {
      setCurrentLessonIdx((prev) => prev + 1);
      setQuizSubmitted(false);
      setQuizAnswers({});
    }
  };

  const quizScore =
    quizSubmitted
      ? quizQuestions.filter((q, i) => quizAnswers[q.id] === q.correctAnswer).length
      : 0;

  return (
    <div className="flex h-screen bg-slate-900 overflow-hidden">
      {/* Sidebar */}
      <aside
        className={cn(
          "flex flex-col bg-slate-800 border-r border-slate-700 transition-all duration-300 overflow-hidden",
          sidebarOpen ? "w-80" : "w-0"
        )}
      >
        <div className="p-4 border-b border-slate-700">
          <Link
            href={`/courses/${course.id}`}
            className="flex items-center gap-2 text-slate-300 hover:text-white text-sm mb-3"
          >
            <ChevronLeft className="h-4 w-4" /> Back to Course
          </Link>
          <h2 className="text-white font-semibold text-sm line-clamp-2">{course.title}</h2>
          <div className="mt-2">
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>Progress</span>
              <span className="text-white font-medium">{progressPercent}%</span>
            </div>
            <Progress value={progressPercent} className="h-1.5 bg-slate-700 [&>div]:bg-blue-500" />
            <p className="text-xs text-slate-500 mt-1">
              {completedLessons.size}/{allLessons.length} lessons
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-2">
          {course.modules.map((module, mIdx) => (
            <div key={module.id} className="mb-1">
              <div className="px-4 py-2">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Module {mIdx + 1}: {module.title}
                </p>
              </div>
              {module.lessons.map((lesson) => {
                const globalIdx = allLessons.findIndex((l) => l.id === lesson.id);
                const isActive = currentLessonIdx === globalIdx;
                const isDone = completedLessons.has(lesson.id);
                const Icon = lessonTypeIcon[lesson.type];

                return (
                  <button
                    key={lesson.id}
                    onClick={() => {
                      if (!lesson.locked) {
                        setCurrentLessonIdx(globalIdx);
                        setQuizSubmitted(false);
                        setQuizAnswers({});
                      }
                    }}
                    disabled={lesson.locked && !isDone}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 text-left text-sm transition-colors",
                      isActive
                        ? "bg-blue-600 text-white"
                        : lesson.locked
                        ? "text-slate-600 cursor-not-allowed"
                        : "text-slate-300 hover:bg-slate-700/60 hover:text-white"
                    )}
                  >
                    {isDone ? (
                      <CheckCircle className="h-4 w-4 text-green-400 shrink-0" />
                    ) : lesson.locked ? (
                      <Lock className="h-4 w-4 shrink-0" />
                    ) : (
                      <Icon className="h-4 w-4 shrink-0" />
                    )}
                    <span className="truncate flex-1">{lesson.title}</span>
                    <span className="text-xs shrink-0 opacity-70">{lesson.duration}m</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between h-14 px-4 bg-slate-800 border-b border-slate-700 shrink-0">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex items-center gap-2 text-slate-300 hover:text-white text-sm"
          >
            {sidebarOpen ? <X className="h-4 w-4" /> : <BookOpen className="h-4 w-4" />}
            <span className="hidden sm:inline">{sidebarOpen ? "Hide" : "Show"} Contents</span>
          </button>

          <div className="text-center">
            <p className="text-white text-sm font-medium truncate max-w-xs">
              {currentLesson?.title}
            </p>
            <p className="text-xs text-slate-400">{moduleForLesson?.title}</p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="ghost"
              className="text-slate-300 hover:text-white"
              onClick={() => {
                if (currentLessonIdx > 0) {
                  setCurrentLessonIdx((p) => p - 1);
                  setQuizSubmitted(false);
                  setQuizAnswers({});
                }
              }}
              disabled={currentLessonIdx === 0}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="text-slate-300 hover:text-white"
              onClick={() => {
                if (currentLessonIdx < allLessons.length - 1) {
                  setCurrentLessonIdx((p) => p + 1);
                  setQuizSubmitted(false);
                  setQuizAnswers({});
                }
              }}
              disabled={currentLessonIdx === allLessons.length - 1}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Lesson content */}
        <div className="flex-1 overflow-y-auto bg-white">
          {currentLesson?.type === "video" && (
            <div className="max-w-4xl mx-auto p-6">
              {/* Video placeholder */}
              <div className="aspect-video bg-slate-900 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <div className="text-center text-white">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 mx-auto mb-4 cursor-pointer hover:bg-blue-500 transition-colors shadow-lg">
                    <PlayCircle className="h-9 w-9" />
                  </div>
                  <p className="font-semibold text-lg mb-1">{currentLesson.title}</p>
                  <p className="text-slate-400 text-sm">{currentLesson.duration} minutes</p>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-bold text-slate-900">{currentLesson.title}</h1>
                <Badge variant="info" className="gap-1">
                  <PlayCircle className="h-3 w-3" /> Video Lesson
                </Badge>
              </div>

              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  In this lesson, you will explore the fundamental concepts of{" "}
                  <strong>{currentLesson.title.toLowerCase()}</strong>. The content covers
                  internationally recognized principles aligned with LOMA, CII, and CPCU
                  standards, ensuring your knowledge meets global insurance industry benchmarks.
                </p>
                <p className="text-slate-600 leading-relaxed mt-3">
                  Key topics include regulatory frameworks, practical applications, case studies
                  from global insurance markets, and best practices that are applicable across
                  multiple jurisdictions.
                </p>
              </div>

              <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200">
                <Button variant="outline" onClick={() => currentLessonIdx > 0 && setCurrentLessonIdx(p => p - 1)} disabled={currentLessonIdx === 0}>
                  <ChevronLeft className="h-4 w-4 mr-1" /> Previous
                </Button>
                <Button onClick={handleComplete} className="gap-2">
                  <CheckCircle className="h-4 w-4" />
                  {completedLessons.has(currentLesson.id) ? "Completed ✓" : "Mark Complete & Continue"}
                </Button>
              </div>
            </div>
          )}

          {currentLesson?.type === "text" && (
            <div className="max-w-3xl mx-auto p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary" className="gap-1">
                  <BookOpen className="h-3 w-3" /> Reading
                </Badge>
                <span className="text-sm text-slate-500">{currentLesson.duration} min read</span>
              </div>
              <h1 className="text-2xl font-bold text-slate-900 mb-6">{currentLesson.title}</h1>

              <div className="prose prose-slate max-w-none space-y-4 text-slate-700 leading-relaxed">
                <p>
                  Insurance is a risk management mechanism that transfers the risk of financial
                  loss from an individual or entity to an insurer. In exchange for a premium
                  payment, the insurer agrees to compensate the insured for covered losses.
                </p>
                <h3 className="text-lg font-semibold text-slate-900">Core Principles of Insurance</h3>
                <p>
                  The practice of insurance is governed by several fundamental principles that
                  distinguish it from gambling or speculation. These principles are recognized
                  across all major insurance regulatory frameworks worldwide:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Utmost Good Faith (Uberrimae Fidei):</strong> Both parties must disclose all material facts honestly.</li>
                  <li><strong>Insurable Interest:</strong> The policyholder must have a financial interest in the subject matter insured.</li>
                  <li><strong>Indemnity:</strong> Insurance should restore the insured to their pre-loss financial position, not result in profit.</li>
                  <li><strong>Subrogation:</strong> The insurer acquires the right to pursue third parties after paying a claim.</li>
                  <li><strong>Contribution:</strong> If multiple policies cover the same risk, they share the loss proportionally.</li>
                  <li><strong>Proximate Cause:</strong> The dominant cause of loss must be an insured peril for a claim to be valid.</li>
                </ul>
                <h3 className="text-lg font-semibold text-slate-900">International Regulatory Standards</h3>
                <p>
                  The International Association of Insurance Supervisors (IAIS) sets global
                  standards through its Insurance Core Principles (ICPs), which are adopted by
                  over 200 jurisdictions. Understanding these standards is essential for any
                  insurance professional operating in today&apos;s global market.
                </p>
              </div>

              <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200">
                <Button variant="outline" onClick={() => currentLessonIdx > 0 && setCurrentLessonIdx(p => p - 1)} disabled={currentLessonIdx === 0}>
                  <ChevronLeft className="h-4 w-4 mr-1" /> Previous
                </Button>
                <Button onClick={handleComplete} className="gap-2">
                  <CheckCircle className="h-4 w-4" />
                  {completedLessons.has(currentLesson.id) ? "Completed ✓" : "Mark Complete & Continue"}
                </Button>
              </div>
            </div>
          )}

          {currentLesson?.type === "quiz" && (
            <div className="max-w-3xl mx-auto p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="info" className="gap-1">
                  <CheckCircle className="h-3 w-3" /> Knowledge Check
                </Badge>
                <span className="text-sm text-slate-500">{quizQuestions.length} questions</span>
              </div>
              <h1 className="text-2xl font-bold text-slate-900 mb-2">{currentLesson.title}</h1>
              <p className="text-slate-500 mb-6">
                Test your understanding of the material covered in this module.
                A score of 70% or higher is required to pass.
              </p>

              {!quizSubmitted ? (
                <div className="space-y-6">
                  {quizQuestions.map((q, qIdx) => (
                    <div key={q.id} className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                      <p className="font-semibold text-slate-900 mb-4">
                        <span className="text-blue-600 mr-2">Q{qIdx + 1}.</span>
                        {q.question}
                      </p>
                      <div className="space-y-2">
                        {q.options.map((opt, oIdx) => (
                          <label
                            key={oIdx}
                            className={cn(
                              "flex items-center gap-3 rounded-lg border p-3 cursor-pointer transition-colors",
                              quizAnswers[q.id] === oIdx
                                ? "border-blue-500 bg-blue-50"
                                : "border-slate-200 hover:border-blue-200 hover:bg-blue-50/40"
                            )}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              value={oIdx}
                              checked={quizAnswers[q.id] === oIdx}
                              onChange={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                              className="text-blue-600"
                            />
                            <span className="text-sm text-slate-700">{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}

                  <Button
                    onClick={() => setQuizSubmitted(true)}
                    disabled={Object.keys(quizAnswers).length < quizQuestions.length}
                    className="w-full gap-2"
                    size="lg"
                  >
                    <CheckCircle className="h-4 w-4" /> Submit Answers
                  </Button>
                </div>
              ) : (
                <div>
                  <div className={cn(
                    "rounded-xl p-5 mb-6 text-center border",
                    quizScore / quizQuestions.length >= 0.7
                      ? "bg-green-50 border-green-200"
                      : "bg-red-50 border-red-200"
                  )}>
                    <p className="text-4xl font-bold mb-1" style={{ color: quizScore / quizQuestions.length >= 0.7 ? "#16a34a" : "#dc2626" }}>
                      {Math.round((quizScore / quizQuestions.length) * 100)}%
                    </p>
                    <p className="font-semibold text-slate-800">
                      {quizScore}/{quizQuestions.length} correct
                    </p>
                    <p className="text-sm text-slate-600 mt-1">
                      {quizScore / quizQuestions.length >= 0.7
                        ? "Excellent! You passed this assessment."
                        : "You need 70% to pass. Review the material and try again."}
                    </p>
                  </div>

                  <div className="space-y-4 mb-6">
                    {quizQuestions.map((q, qIdx) => {
                      const userAns = quizAnswers[q.id];
                      const correct = userAns === q.correctAnswer;
                      return (
                        <div key={q.id} className={cn("rounded-xl p-4 border", correct ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200")}>
                          <p className="font-medium text-slate-900 mb-2 text-sm">
                            Q{qIdx + 1}. {q.question}
                          </p>
                          <p className="text-sm mb-1">
                            <span className="text-slate-500">Your answer: </span>
                            <span className={correct ? "text-green-700 font-medium" : "text-red-700 font-medium line-through"}>
                              {q.options[userAns]}
                            </span>
                          </p>
                          {!correct && (
                            <p className="text-sm text-green-700 font-medium mb-1">
                              Correct: {q.options[q.correctAnswer]}
                            </p>
                          )}
                          <p className="text-xs text-slate-500 mt-2 bg-white/60 rounded p-2">
                            💡 {q.explanation}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex gap-3">
                    {quizScore / quizQuestions.length < 0.7 && (
                      <Button variant="outline" className="flex-1" onClick={() => { setQuizSubmitted(false); setQuizAnswers({}); }}>
                        Retry Quiz
                      </Button>
                    )}
                    {quizScore / quizQuestions.length >= 0.7 && (
                      <Button className="flex-1 gap-2" onClick={handleComplete}>
                        <CheckCircle className="h-4 w-4" /> Continue to Next Lesson
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
