"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Plus, Trash2, GripVertical, BookOpen, Save, Eye } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const categories = [
  "Life Insurance",
  "General Insurance",
  "Compliance & Regulatory",
  "Sales & Marketing",
  "Risk Management",
  "Underwriting",
  "Claims",
  "Customer Service",
];

interface ModuleEntry {
  id: string;
  title: string;
  lessons: { id: string; title: string; type: string; duration: number }[];
}

export default function CreateCoursePage() {
  const [step, setStep] = useState(1);
  const [modules, setModules] = useState<ModuleEntry[]>([
    {
      id: "m1",
      title: "Module 1: Introduction",
      lessons: [{ id: "l1", title: "Welcome & Overview", type: "video", duration: 10 }],
    },
  ]);

  const addModule = () => {
    const id = `m${modules.length + 1}`;
    setModules([...modules, { id, title: `Module ${modules.length + 1}`, lessons: [] }]);
  };

  const addLesson = (moduleId: string) => {
    setModules(modules.map(m =>
      m.id === moduleId
        ? {
            ...m,
            lessons: [...m.lessons, {
              id: `l${Date.now()}`,
              title: "New Lesson",
              type: "video",
              duration: 15,
            }],
          }
        : m
    ));
  };

  const removeModule = (moduleId: string) => {
    setModules(modules.filter(m => m.id !== moduleId));
  };

  const steps = [
    { n: 1, label: "Basic Info" },
    { n: 2, label: "Curriculum" },
    { n: 3, label: "Settings" },
    { n: 4, label: "Review" },
  ];

  return (
    <DashboardLayout role="instructor" userName="Sarah Mitchell">
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Create New Course</h1>
          <p className="text-slate-500 mt-1">Build a professionally accredited insurance course</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2">
          {steps.map((s, idx) => (
            <div key={s.n} className="flex items-center gap-2 flex-1">
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  step >= s.n ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-500"
                }`}
                onClick={() => setStep(s.n)}
              >
                {s.n}
              </div>
              <span className={`text-xs font-medium hidden sm:inline ${step >= s.n ? "text-slate-700" : "text-slate-400"}`}>
                {s.label}
              </span>
              {idx < steps.length - 1 && (
                <ChevronRight className="h-4 w-4 text-slate-300 shrink-0" />
              )}
            </div>
          ))}
        </div>

        {/* Step content */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Course Information</h2>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Course Title *</label>
                <Input placeholder="e.g. Advanced Life Insurance Underwriting" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Description *</label>
                <textarea
                  className="flex min-h-[100px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="Describe what learners will gain from this course. Align with international standards..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Category *</label>
                  <select className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Select category</option>
                    {categories.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Level *</label>
                  <select className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Learning Objectives</label>
                <p className="text-xs text-slate-500 mb-2">Add what learners will be able to do after completing this course (one per line)</p>
                <textarea
                  className="flex min-h-[80px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="Explain the fundamentals of life insurance&#10;Apply underwriting principles&#10;Navigate compliance requirements"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">Course Curriculum</h2>
                <Button size="sm" variant="outline" className="gap-1.5" onClick={addModule}>
                  <Plus className="h-4 w-4" /> Add Module
                </Button>
              </div>

              <div className="space-y-3">
                {modules.map((module, mIdx) => (
                  <div key={module.id} className="border border-slate-200 rounded-xl overflow-hidden">
                    <div className="flex items-center gap-2 bg-slate-50 px-4 py-3 border-b border-slate-200">
                      <GripVertical className="h-4 w-4 text-slate-300 cursor-grab" />
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white text-xs font-bold shrink-0">
                        {mIdx + 1}
                      </span>
                      <Input
                        defaultValue={module.title}
                        className="flex-1 h-8 text-sm font-medium border-0 bg-transparent focus:ring-1"
                      />
                      <button
                        onClick={() => removeModule(module.id)}
                        className="text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="p-3 space-y-2">
                      {module.lessons.map((lesson) => (
                        <div key={lesson.id} className="flex items-center gap-2 rounded-lg border border-slate-100 px-3 py-2 bg-white">
                          <GripVertical className="h-4 w-4 text-slate-200 cursor-grab" />
                          <BookOpen className="h-4 w-4 text-blue-500 shrink-0" />
                          <Input
                            defaultValue={lesson.title}
                            className="flex-1 h-7 text-sm border-0 bg-transparent focus:ring-1 p-0"
                          />
                          <select
                            defaultValue={lesson.type}
                            className="text-xs rounded border border-slate-200 px-2 py-1 text-slate-600 bg-white focus:outline-none"
                          >
                            <option value="video">Video</option>
                            <option value="text">Text</option>
                            <option value="quiz">Quiz</option>
                            <option value="document">Document</option>
                          </select>
                          <input
                            type="number"
                            defaultValue={lesson.duration}
                            className="w-14 text-xs rounded border border-slate-200 px-2 py-1 text-slate-600 focus:outline-none focus:ring-1"
                            placeholder="min"
                          />
                          <button className="text-slate-300 hover:text-red-400">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() => addLesson(module.id)}
                        className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 font-medium px-2 py-1.5 rounded hover:bg-blue-50 w-full transition-colors"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add Lesson
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-slate-900">Course Settings</h2>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">CE Credit Hours</label>
                  <Input type="number" placeholder="e.g. 8" />
                  <p className="text-xs text-slate-500 mt-1">Required for regulatory compliance tracking</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Language</label>
                  <select className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>English</option>
                    <option>French</option>
                    <option>Spanish</option>
                    <option>Arabic</option>
                    <option>Portuguese</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Accreditation & Certification</label>
                <div className="space-y-2">
                  {[
                    { id: "certified", label: "Issue internationally recognized certificate on completion", checked: true },
                    { id: "loma", label: "Align with LOMA curriculum standards" },
                    { id: "cii", label: "CII (Chartered Insurance Institute) aligned" },
                    { id: "cpcu", label: "CPCU (Chartered Property Casualty Underwriter) aligned" },
                  ].map((opt) => (
                    <label key={opt.id} className="flex items-center gap-2 cursor-pointer rounded-lg border border-slate-100 p-3 hover:bg-slate-50">
                      <input type="checkbox" defaultChecked={opt.checked} className="rounded text-blue-600" />
                      <span className="text-sm text-slate-700">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Passing Score for Quiz Assessment (%)</label>
                <Input type="number" placeholder="70" defaultValue={70} />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Tags</label>
                <Input placeholder="life insurance, underwriting, LOMA, compliance (comma-separated)" />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-slate-900">Review & Publish</h2>
              <div className="rounded-xl bg-blue-50 border border-blue-200 p-5">
                <div className="flex items-start gap-3">
                  <BookOpen className="h-6 w-6 text-blue-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-blue-900">Course Ready for Review</p>
                    <p className="text-sm text-blue-700 mt-1">
                      Your course will be reviewed by our content team to ensure it meets international
                      insurance education standards before publishing. Review typically takes 1–2 business days.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { label: "Course Title", value: "Your course title", ok: true },
                  { label: "Description", value: "Comprehensive description added", ok: true },
                  { label: "Category", value: "Life Insurance", ok: true },
                  { label: "Curriculum", value: `${modules.length} module(s), ${modules.reduce((sum, m) => sum + m.lessons.length, 0)} lesson(s)`, ok: modules.length > 0 },
                  { label: "CE Credits", value: "Not set (optional)", ok: true },
                  { label: "Certificate", value: "Will be issued on completion", ok: true },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
                    <span className="text-sm text-slate-600">{item.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-800">{item.value}</span>
                      <span className={`h-2 w-2 rounded-full ${item.ok ? "bg-green-500" : "bg-red-500"}`} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 pt-2">
                <Button variant="outline" className="flex-1 gap-1.5">
                  <Save className="h-4 w-4" /> Save as Draft
                </Button>
                <Link href="/instructor/dashboard" className="flex-1">
                  <Button className="w-full gap-1.5">
                    <Eye className="h-4 w-4" /> Submit for Review
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
          >
            ← Previous
          </Button>
          {step < 4 ? (
            <Button onClick={() => setStep(Math.min(4, step + 1))} className="gap-2">
              Next Step <ChevronRight className="h-4 w-4" />
            </Button>
          ) : null}
        </div>
      </div>
    </DashboardLayout>
  );
}
