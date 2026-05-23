import Link from "next/link";
import {
  Award,
  BookOpen,
  CheckCircle,
  ChevronRight,
  Clock,
  Globe,
  GraduationCap,
  PlayCircle,
  Shield,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/layout/Navbar";
import CourseCard from "@/components/courses/CourseCard";
import { mockCourses } from "@/lib/data";

const features = [
  {
    icon: Award,
    title: "Internationally Accredited",
    description:
      "Courses aligned with LOMA, CII, CPCU, and IAIS global standards, ensuring your certifications are recognized worldwide.",
    color: "text-amber-600 bg-amber-50",
  },
  {
    icon: Globe,
    title: "CE Credit Compliant",
    description:
      "Earn Continuing Education credits accepted by major insurance regulatory bodies across 50+ jurisdictions.",
    color: "text-blue-600 bg-blue-50",
  },
  {
    icon: TrendingUp,
    title: "Progress Tracking",
    description:
      "Real-time dashboards track learning progress, CE credit accumulation, and certification status.",
    color: "text-green-600 bg-green-50",
  },
  {
    icon: Shield,
    title: "Compliance Ready",
    description:
      "Automated compliance reporting for regulators, managers, and audit teams with exportable CE records.",
    color: "text-purple-600 bg-purple-50",
  },
  {
    icon: Users,
    title: "Expert Instructors",
    description:
      "Learn from LOMA-certified instructors, chartered insurance professionals, and industry veterans.",
    color: "text-teal-600 bg-teal-50",
  },
  {
    icon: Zap,
    title: "Microlearning Format",
    description:
      "Bite-sized lessons designed for busy insurance professionals — learn at your own pace, anytime, anywhere.",
    color: "text-orange-600 bg-orange-50",
  },
];

const testimonials = [
  {
    name: "Chinwe Obi",
    role: "Senior Underwriter, AXA",
    country: "Nigeria",
    rating: 5,
    text: "InsureLearn Academy completely transformed my underwriting skills. The CPCU-aligned curriculum is world-class and the certificates are recognized by my employer.",
  },
  {
    name: "Marcus Hartmann",
    role: "Compliance Officer, Allianz",
    country: "Germany",
    rating: 5,
    text: "The Solvency II compliance course is incredibly detailed. As a compliance officer, I need accurate, up-to-date content — InsureLearn delivers exactly that.",
  },
  {
    name: "Priya Nair",
    role: "Insurance Agent, LIC",
    country: "India",
    rating: 5,
    text: "The life insurance fundamentals course helped me pass my IRDAI exam on the first attempt. Excellent structured learning path and the quizzes are very relevant.",
  },
];

const stats = [
  { value: "50,000+", label: "Professionals Trained" },
  { value: "180+", label: "Countries Reached" },
  { value: "95%", label: "Pass Rate" },
  { value: "4.8/5", label: "Average Rating" },
];

const accreditations = ["LOMA", "CII", "CPCU", "IAIS", "ACII", "CLU", "ChFC", "ARM"];

export default function LandingPage() {
  const featuredCourses = mockCourses.slice(0, 6);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 py-24 sm:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-blue-400 blur-3xl" />
          <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-blue-600 blur-3xl" />
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 border border-blue-500/30 px-4 py-1.5 text-sm text-blue-200 font-medium mb-6">
            <Globe className="h-3.5 w-3.5" />
            Globally Recognized Insurance Education
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 max-w-4xl mx-auto">
            The World&apos;s Leading
            <span className="text-blue-400"> Insurance </span>
            Learning Platform
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Master life &amp; general insurance through internationally accredited courses.
            Earn CE credits, professional certifications, and advance your career.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/register">
              <Button size="lg" className="gap-2 bg-blue-500 hover:bg-blue-400 text-white shadow-lg">
                Start Learning Free <ChevronRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/courses">
              <Button size="lg" className="gap-2 border-2 border-white/30 bg-transparent text-white hover:bg-white/10">
                <PlayCircle className="h-5 w-5" /> Browse Courses
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditation bar */}
      <section className="border-b border-slate-200 bg-slate-50 py-5">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Aligned with:</p>
            {accreditations.map((a) => (
              <span key={a} className="text-sm font-bold text-slate-700 bg-white border border-slate-200 rounded-lg px-3 py-1.5 shadow-sm">
                {a}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="inline-flex items-center rounded-full bg-blue-100 text-blue-700 border border-blue-200 px-3 py-1 text-xs font-semibold mb-4">
              Why InsureLearn?
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Built for Insurance Professionals
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Every feature designed to meet the specific learning, compliance, and career
              development needs of insurance professionals.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-200 bg-white p-6 hover:shadow-md hover:border-blue-200 transition-all duration-200"
              >
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl mb-4 ${feature.color}`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Preview */}
      <section className="py-20 sm:py-24 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="inline-flex items-center rounded-full bg-blue-100 text-blue-700 border border-blue-200 px-3 py-1 text-xs font-semibold mb-3">
                Course Catalog
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Popular Insurance Courses</h2>
              <p className="text-slate-600 mt-2">Professional training aligned with global insurance standards</p>
            </div>
            <Link href="/courses">
              <Button variant="outline" className="gap-2 shrink-0">
                View All Courses <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="inline-flex items-center rounded-full bg-green-100 text-green-700 border border-green-200 px-3 py-1 text-xs font-semibold mb-4">
              Simple Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">How InsureLearn Works</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { step: "01", icon: Users, title: "Create Account", desc: "Register and select your professional role and specialty area", color: "bg-blue-600" },
              { step: "02", icon: BookOpen, title: "Enroll in Courses", desc: "Browse and enroll in courses relevant to your insurance specialty", color: "bg-teal-600" },
              { step: "03", icon: PlayCircle, title: "Learn at Your Pace", desc: "Complete video lessons, readings, and assessments on your schedule", color: "bg-purple-600" },
              { step: "04", icon: Award, title: "Earn Certificates", desc: "Receive internationally recognized certificates with CE credit hours", color: "bg-amber-500" },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="relative inline-flex mb-5">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${item.color} shadow-lg`}>
                    <item.icon className="h-7 w-7 text-white" />
                  </div>
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-white text-xs font-bold">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-24 bg-blue-950">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="inline-flex items-center rounded-full bg-blue-500/20 text-blue-200 border border-blue-500/30 px-3 py-1 text-xs font-semibold mb-4">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Trusted by Professionals Worldwide
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-xl bg-white/10 border border-white/10 p-6">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-200 text-sm leading-relaxed mb-5">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white font-bold text-sm shrink-0">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-slate-400 text-xs">{t.role}</p>
                    <p className="text-slate-500 text-xs">{t.country}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <span className="inline-flex items-center rounded-full bg-blue-100 text-blue-700 border border-blue-200 px-3 py-1 text-xs font-semibold mb-4">
                Platform Benefits
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
                Everything to Advance Your Insurance Career
              </h2>
              <div className="space-y-3">
                {[
                  "Access 50+ professional insurance courses",
                  "Earn CE credits accepted in 50+ jurisdictions",
                  "Download verifiable digital certificates",
                  "Track compliance training for your team",
                  "Mobile-friendly learning — study anywhere",
                  "Expert Q&A with industry practitioners",
                  "Annual CE credit hour reports",
                  "Regulatory compliance audit trail",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                    <span className="text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: BookOpen, value: "50+", label: "Insurance Courses", color: "bg-blue-600" },
                { icon: Award, value: "25K+", label: "Certificates Issued", color: "bg-amber-500" },
                { icon: Clock, value: "500+", label: "CE Credit Hours", color: "bg-teal-600" },
                { icon: GraduationCap, value: "8", label: "Course Categories", color: "bg-purple-600" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-slate-200 p-5 text-center hover:shadow-md transition-shadow">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${item.color} mb-3`}>
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-2xl font-bold text-slate-900">{item.value}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Elevate Your Insurance Career?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
            Join 50,000+ insurance professionals who have earned internationally recognized
            certifications through InsureLearn Academy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50 shadow-lg gap-2">
                <GraduationCap className="h-5 w-5" /> Start Your Free Trial
              </Button>
            </Link>
            <Link href="/courses">
              <Button size="lg" className="border-2 border-white/40 bg-transparent text-white hover:bg-white/10">
                Explore Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2 sm:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <span className="text-white font-bold text-lg">InsureLearn</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                The globally recognized learning platform for insurance professionals.
              </p>
            </div>
            {[
              { title: "Courses", links: ["Life Insurance", "General Insurance", "Compliance", "Risk Management"] },
              { title: "Platform", links: ["Dashboard", "Certificates", "CE Credits", "Mobile App"] },
              { title: "Company", links: ["About Us", "Accreditations", "Contact", "Privacy Policy"] },
            ].map((col) => (
              <div key={col.title}>
                <p className="text-white font-semibold mb-3">{col.title}</p>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <span className="text-slate-400 text-sm hover:text-white cursor-pointer transition-colors">{link}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-slate-500 text-sm">© 2025 InsureLearn Academy. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <span className="text-slate-500 text-xs">Accredited by:</span>
              {["LOMA", "CII", "CPCU"].map((a) => (
                <span key={a} className="text-xs text-slate-400 bg-slate-800 rounded px-2 py-0.5 font-medium">{a}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
