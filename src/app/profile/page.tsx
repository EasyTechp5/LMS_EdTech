"use client";

import { useState } from "react";
import {
  Award,
  Bell,
  BookOpen,
  Camera,
  CheckCircle,
  Globe,
  Lock,
  Mail,
  Save,
  Shield,
  User,
  Zap,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockUsers, mockEnrollments, mockCertificates } from "@/lib/data";
import { formatDate } from "@/lib/utils";

const currentUser = mockUsers.find((u) => u.id === "u3")!;
const enrollments = mockEnrollments.filter((e) => e.userId === "u3");
const certs = mockCertificates.filter((c) => c.userId === "u3");
const totalCECredits = certs.reduce((sum, c) => sum + (c.ceCreditHours || 0), 0);

export default function ProfilePage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <DashboardLayout role="student" userName={currentUser.name}>
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>

        {/* Profile header */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <div className="relative">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-600 text-white text-2xl font-bold shadow-lg">
                {currentUser.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <button className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-white border-2 border-slate-200 hover:border-blue-300 shadow-sm">
                <Camera className="h-3.5 w-3.5 text-slate-600" />
              </button>
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h2 className="text-xl font-bold text-slate-900">{currentUser.name}</h2>
                <Badge variant="info" className="capitalize">{currentUser.role}</Badge>
              </div>
              <p className="text-slate-500 text-sm">{currentUser.email}</p>
              <p className="text-slate-400 text-sm">{currentUser.department}</p>
              <div className="flex flex-wrap gap-4 mt-3 text-sm text-slate-600">
                <span className="flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-blue-500" />
                  {currentUser.completedCourses} courses completed
                </span>
                <span className="flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-amber-500" />
                  {currentUser.totalCertificates} certificates
                </span>
                <span className="flex items-center gap-1.5">
                  <Zap className="h-4 w-4 text-teal-500" />
                  {totalCECredits} CE credits
                </span>
              </div>
            </div>
          </div>

          {/* Profile completion */}
          <div className="mt-5 p-4 bg-blue-50 rounded-xl border border-blue-100">
            <div className="flex justify-between mb-2">
              <p className="text-sm font-semibold text-blue-900">Profile Completion</p>
              <span className="text-sm font-bold text-blue-700">75%</span>
            </div>
            <Progress value={75} className="h-2 mb-2" />
            <p className="text-xs text-blue-600">
              Complete your profile to unlock personalized course recommendations.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="personal">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="personal" className="gap-1.5">
              <User className="h-4 w-4" /> Personal
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-1.5">
              <Lock className="h-4 w-4" /> Security
            </TabsTrigger>
            <TabsTrigger value="learning" className="gap-1.5">
              <BookOpen className="h-4 w-4" /> Learning
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-1.5">
              <Bell className="h-4 w-4" /> Notifications
            </TabsTrigger>
          </TabsList>

          <TabsContent value="personal">
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
              <h3 className="font-bold text-slate-900">Personal Information</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">First Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input defaultValue="David" className="pl-10" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Last Name</label>
                  <Input defaultValue="Chen" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input defaultValue={currentUser.email} className="pl-10" type="email" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Department</label>
                  <Input defaultValue={currentUser.department} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Job Title</label>
                  <Input defaultValue="Insurance Sales Executive" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone</label>
                  <Input placeholder="+1 234 567 8900" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Bio</label>
                <textarea
                  className="flex min-h-[80px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="Tell us about your insurance experience and career goals..."
                  defaultValue="Sales professional with 5 years in life and health insurance. Passionate about continuous learning and professional development."
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Insurance Specialty</label>
                <select className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Life Insurance</option>
                  <option>General Insurance</option>
                  <option>Health Insurance</option>
                  <option>Reinsurance</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Location</label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input placeholder="City, Country" className="pl-10" />
                </div>
              </div>

              <Button onClick={handleSave} className="gap-2">
                {saved ? (
                  <>
                    <CheckCircle className="h-4 w-4" /> Saved!
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" /> Save Changes
                  </>
                )}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="security">
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
              <h3 className="font-bold text-slate-900">Security Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Current Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input type="password" placeholder="••••••••" className="pl-10" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">New Password</label>
                  <Input type="password" placeholder="Min. 8 characters" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Confirm New Password</label>
                  <Input type="password" placeholder="Repeat new password" />
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Two-Factor Authentication</p>
                    <p className="text-xs text-slate-500 mt-0.5">Add an extra layer of security to your account</p>
                  </div>
                  <Badge variant="secondary">Disabled</Badge>
                </div>
                <Button variant="outline" size="sm" className="gap-1.5">
                  <Shield className="h-4 w-4" /> Enable 2FA
                </Button>
              </div>

              <Button className="gap-2">
                <Save className="h-4 w-4" /> Update Password
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="learning">
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
              <h3 className="font-bold text-slate-900">Learning Summary</h3>

              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { label: "Enrolled Courses", value: enrollments.length, color: "text-blue-600 bg-blue-50" },
                  { label: "Completed Courses", value: currentUser.completedCourses, color: "text-green-600 bg-green-50" },
                  { label: "CE Credits Earned", value: totalCECredits, color: "text-teal-600 bg-teal-50" },
                ].map((item) => (
                  <div key={item.label} className={`rounded-xl p-4 ${item.color}`}>
                    <p className="text-2xl font-bold">{item.value}</p>
                    <p className="text-sm mt-0.5">{item.label}</p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-semibold text-slate-900 mb-3">Active Enrollments</h4>
                <div className="space-y-3">
                  {enrollments.filter(e => e.progress < 100).map((e) => (
                    <div key={e.id} className="rounded-lg border border-slate-100 p-3">
                      <p className="text-sm font-medium text-slate-800">Course ID: {e.courseId}</p>
                      <div className="flex justify-between text-xs text-slate-500 mt-1 mb-1.5">
                        <span>Progress</span>
                        <span>{e.progress}%</span>
                      </div>
                      <Progress value={e.progress} className="h-1.5" />
                      <p className="text-xs text-slate-400 mt-1">
                        Last accessed: {formatDate(e.lastAccessedAt)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="notifications">
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <h3 className="font-bold text-slate-900">Notification Preferences</h3>
              {[
                { label: "Course announcements", desc: "New announcements from your enrolled courses", checked: true },
                { label: "Compliance reminders", desc: "Alerts for mandatory training deadlines", checked: true },
                { label: "Certificate expiry alerts", desc: "Notifications before certificates expire", checked: true },
                { label: "New course recommendations", desc: "Personalized course suggestions", checked: false },
                { label: "Weekly learning digest", desc: "Summary of your learning progress", checked: true },
                { label: "CE credit reports", desc: "Quarterly CE credit hour reports", checked: true },
              ].map((item) => (
                <div key={item.label} className="flex items-start justify-between gap-3 rounded-lg border border-slate-100 p-4 hover:bg-slate-50">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{item.label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex cursor-pointer items-center shrink-0">
                    <input type="checkbox" defaultChecked={item.checked} className="peer sr-only" />
                    <div className="peer h-5 w-9 rounded-full bg-slate-200 after:absolute after:left-0.5 after:top-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-blue-600 peer-checked:after:translate-x-4" />
                  </label>
                </div>
              ))}
              <Button className="gap-2">
                <Save className="h-4 w-4" /> Save Preferences
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
