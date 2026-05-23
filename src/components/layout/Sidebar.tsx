"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  BarChart3,
  BookOpen,
  ChevronRight,
  ClipboardList,
  GraduationCap,
  Home,
  LayoutDashboard,
  MessageSquare,
  PlusCircle,
  Settings,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types";

const studentLinks = [
  { href: "/dashboard", icon: Home, label: "My Dashboard" },
  { href: "/courses", icon: BookOpen, label: "Course Catalog" },
  { href: "/dashboard/my-courses", icon: GraduationCap, label: "My Learning" },
  { href: "/certificates", icon: Award, label: "Certificates" },
  { href: "/profile", icon: Settings, label: "Profile & Settings" },
];

const instructorLinks = [
  { href: "/instructor/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/courses", icon: BookOpen, label: "Course Catalog" },
  { href: "/instructor/my-courses", icon: ClipboardList, label: "My Courses" },
  { href: "/instructor/create", icon: PlusCircle, label: "Create Course" },
  { href: "/instructor/students", icon: Users, label: "My Students" },
  { href: "/certificates", icon: Award, label: "Certificates" },
  { href: "/profile", icon: Settings, label: "Profile" },
];

const adminLinks = [
  { href: "/admin", icon: LayoutDashboard, label: "Admin Overview" },
  { href: "/admin/courses", icon: BookOpen, label: "Course Management" },
  { href: "/admin/users", icon: Users, label: "User Management" },
  { href: "/admin/reports", icon: BarChart3, label: "Reports & Analytics" },
  { href: "/admin/announcements", icon: MessageSquare, label: "Announcements" },
  { href: "/admin/settings", icon: Settings, label: "System Settings" },
];

interface SidebarProps {
  role: UserRole;
  userName: string;
}

export default function Sidebar({ role, userName }: SidebarProps) {
  const pathname = usePathname();

  const links =
    role === "admin"
      ? adminLinks
      : role === "instructor"
      ? instructorLinks
      : studentLinks;

  const roleColor =
    role === "admin"
      ? "bg-purple-600"
      : role === "instructor"
      ? "bg-blue-600"
      : "bg-teal-600";

  const roleBg =
    role === "admin"
      ? "bg-purple-50 text-purple-700"
      : role === "instructor"
      ? "bg-blue-50 text-blue-700"
      : "bg-teal-50 text-teal-700";

  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-screen bg-white border-r border-slate-200 pt-6 pb-8">
      {/* Role indicator */}
      <div className="px-4 mb-6">
        <div className={cn("flex items-center gap-3 rounded-xl p-3", roleBg)}>
          <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg text-white font-bold text-sm", roleColor)}>
            {userName.split(" ").map(n => n[0]).join("").toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-semibold">{userName}</p>
            <p className="text-xs capitalize font-medium opacity-75">{role} Portal</p>
          </div>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-3 space-y-0.5">
        <p className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Navigation
        </p>
        {links.map(({ href, icon: Icon, label }) => {
          const active =
            pathname === href ||
            (href !== "/courses" && href !== "/admin" && href !== "/dashboard" && pathname.startsWith(href));
          return (
            <Link key={href} href={href}>
              <div
                className={cn(
                  "flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150",
                  active
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" />
                  {label}
                </div>
                {active && <ChevronRight className="h-3.5 w-3.5 opacity-70" />}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom info */}
      <div className="px-4 mt-4">
        <div className="rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 p-4 text-white">
          <GraduationCap className="h-6 w-6 mb-2 opacity-80" />
          <p className="text-sm font-semibold mb-1">InsureLearn Academy</p>
          <p className="text-xs opacity-75">Internationally recognized insurance training platform</p>
        </div>
      </div>
    </aside>
  );
}
