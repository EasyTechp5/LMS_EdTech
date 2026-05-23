"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Bell,
  BookOpen,
  ChevronDown,
  GraduationCap,
  LogOut,
  Menu,
  Settings,
  Shield,
  User,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { COMPANY_NAME } from "@/lib/data";

interface NavbarProps {
  userRole?: "admin" | "instructor" | "student" | null;
  userName?: string;
}

export default function Navbar({ userRole, userName }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const initials = userName
    ? userName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "U";

  const dashboardHref =
    userRole === "admin"
      ? "/admin"
      : userRole === "instructor"
      ? "/instructor/dashboard"
      : "/dashboard";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 shadow-sm group-hover:bg-blue-700 transition-colors">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <div className="hidden sm:block">
            <span className="text-lg font-bold text-slate-900">InsureLearn</span>
            <span className="text-lg font-bold text-blue-600"> Academy</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          <Link href="/courses">
            <Button variant="ghost" size="sm" className="gap-1.5">
              <BookOpen className="h-4 w-4" />
              Courses
            </Button>
          </Link>
          {userRole && (
            <Link href={dashboardHref}>
              <Button variant="ghost" size="sm" className="gap-1.5">
                <GraduationCap className="h-4 w-4" />
                Dashboard
              </Button>
            </Link>
          )}
          {userRole === "admin" && (
            <Link href="/admin">
              <Button variant="ghost" size="sm" className="gap-1.5 text-purple-700 hover:text-purple-800 hover:bg-purple-50">
                <Settings className="h-4 w-4" />
                Admin
              </Button>
            </Link>
          )}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {userRole ? (
            <>
              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
                  className="relative flex h-9 w-9 items-center justify-center rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <Bell className="h-5 w-5 text-slate-600" />
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500" />
                </button>
                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 bg-white shadow-lg p-2">
                    <p className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Notifications
                    </p>
                    {[
                      { title: "New course published", time: "2m ago", dot: "bg-blue-500" },
                      { title: "Compliance deadline: June 30", time: "1h ago", dot: "bg-red-500" },
                      { title: "Certificate available", time: "3h ago", dot: "bg-green-500" },
                    ].map((n, i) => (
                      <div key={i} className="flex items-start gap-3 rounded-lg px-3 py-2 hover:bg-slate-50 cursor-pointer">
                        <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.dot}`} />
                        <div>
                          <p className="text-sm font-medium text-slate-800">{n.title}</p>
                          <p className="text-xs text-slate-500">{n.time}</p>
                        </div>
                      </div>
                    ))}
                    <div className="border-t border-slate-100 mt-1 pt-1">
                      <button className="w-full rounded-lg px-3 py-2 text-xs text-blue-600 hover:bg-blue-50 font-medium">
                        View all notifications
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Profile */}
              <div className="relative">
                <button
                  onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-slate-100 transition-colors"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                  </Avatar>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-semibold text-slate-800 leading-none">{userName}</p>
                    <p className="text-xs text-slate-500 capitalize mt-0.5">{userRole}</p>
                  </div>
                  <ChevronDown className="h-4 w-4 text-slate-400 hidden sm:block" />
                </button>
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-52 rounded-xl border border-slate-200 bg-white shadow-lg py-1">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-sm font-semibold text-slate-800">{userName}</p>
                      <Badge
                        variant={userRole === "admin" ? "purple" : userRole === "instructor" ? "info" : "secondary"}
                        className="mt-1 capitalize"
                      >
                        {userRole}
                      </Badge>
                    </div>
                    <Link href="/profile" onClick={() => setProfileOpen(false)}>
                      <div className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 cursor-pointer">
                        <User className="h-4 w-4" /> My Profile
                      </div>
                    </Link>
                    <Link href="/certificates" onClick={() => setProfileOpen(false)}>
                      <div className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 cursor-pointer">
                        <GraduationCap className="h-4 w-4" /> My Certificates
                      </div>
                    </Link>
                    <div className="border-t border-slate-100 mt-1">
                      <Link href="/" onClick={() => setProfileOpen(false)}>
                        <div className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer">
                          <LogOut className="h-4 w-4" /> Sign Out
                        </div>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link href="/login">
                <Button variant="outline" size="sm">Sign In</Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Get Started</Button>
              </Link>
            </div>
          )}

          {/* Mobile toggle */}
          <button
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg hover:bg-slate-100"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
          <Link href="/courses" onClick={() => setMenuOpen(false)}>
            <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <BookOpen className="h-4 w-4" /> Courses
            </div>
          </Link>
          {userRole && (
            <Link href={dashboardHref} onClick={() => setMenuOpen(false)}>
              <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                <GraduationCap className="h-4 w-4" /> Dashboard
              </div>
            </Link>
          )}
          {!userRole && (
            <div className="flex gap-2 pt-2">
              <Link href="/login" className="flex-1" onClick={() => setMenuOpen(false)}>
                <Button variant="outline" className="w-full">Sign In</Button>
              </Link>
              <Link href="/register" className="flex-1" onClick={() => setMenuOpen(false)}>
                <Button className="w-full">Get Started</Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
