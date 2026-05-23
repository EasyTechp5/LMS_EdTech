"use client";

import { useState } from "react";
import Link from "next/link";
import { Building, ChevronRight, Eye, EyeOff, Lock, Mail, Shield, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const departments = [
  "Life Insurance Division",
  "General Insurance Division",
  "Sales & Marketing",
  "Underwriting",
  "Claims",
  "Risk Management",
  "Compliance & Legal",
  "Customer Service",
  "Finance & Actuarial",
  "Human Resources",
  "Other",
];

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 shadow-lg">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-white">InsureLearn</span>
              <span className="text-xl font-bold text-blue-400"> Academy</span>
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-white mb-2">Create Your Account</h1>
          <p className="text-slate-400 text-sm">Join 50,000+ insurance professionals</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Steps */}
          <div className="flex items-center gap-2 mb-6">
            {[1, 2].map((s) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                    step >= s ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {s}
                </div>
                <div className={`text-xs font-medium ${step >= s ? "text-slate-700" : "text-slate-400"}`}>
                  {s === 1 ? "Personal Info" : "Professional Details"}
                </div>
                {s < 2 && <div className={`flex-1 h-0.5 ${step > s ? "bg-blue-600" : "bg-slate-200"}`} />}
              </div>
            ))}
          </div>

          {step === 1 ? (
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">First Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input placeholder="John" className="pl-10" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Last Name</label>
                  <Input placeholder="Doe" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Work Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input type="email" placeholder="john.doe@company.com" className="pl-10" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Min. 8 characters"
                    className="pl-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <div className="flex gap-1 mt-2">
                  {["bg-red-400", "bg-yellow-400", "bg-blue-400", "bg-green-500"].map((c, i) => (
                    <div key={i} className={`h-1 flex-1 rounded-full ${i < 2 ? c : "bg-slate-200"}`} />
                  ))}
                </div>
              </div>

              <Button type="submit" className="w-full mt-2 gap-2" size="lg">
                Continue <ChevronRight className="h-4 w-4" />
              </Button>
            </form>
          ) : (
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Company / Organization</label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input placeholder="Your company name" className="pl-10" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Department</label>
                <select className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Select your department</option>
                  {departments.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Role</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: "student", label: "Learner / Employee" },
                    { value: "instructor", label: "Instructor / Trainer" },
                  ].map((r) => (
                    <label key={r.value} className="flex items-center gap-2 rounded-lg border border-slate-200 p-3 cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-colors">
                      <input type="radio" name="role" value={r.value} className="text-blue-600" />
                      <span className="text-sm font-medium text-slate-700">{r.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Insurance Specialty</label>
                <select className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Select your specialty</option>
                  <option>Life Insurance</option>
                  <option>General Insurance</option>
                  <option>Health Insurance</option>
                  <option>Reinsurance</option>
                  <option>InsurTech</option>
                </select>
              </div>

              <div className="flex items-start gap-2">
                <input type="checkbox" id="terms" className="mt-0.5 rounded border-slate-300" />
                <label htmlFor="terms" className="text-xs text-slate-600 leading-relaxed">
                  I agree to the{" "}
                  <Link href="#" className="text-blue-600 hover:underline">Terms of Service</Link>
                  {" "}and{" "}
                  <Link href="#" className="text-blue-600 hover:underline">Privacy Policy</Link>.
                  I understand that my learning data may be shared with my organization.
                </label>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Link href="/dashboard" className="flex-1">
                  <Button className="w-full">Create Account</Button>
                </Link>
              </div>
            </form>
          )}

          <p className="text-center text-sm text-slate-600 mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-blue-600 font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
