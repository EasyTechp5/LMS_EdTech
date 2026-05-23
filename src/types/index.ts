export type UserRole = "admin" | "instructor" | "student";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  joinDate: string;
  completedCourses: number;
  totalCertificates: number;
  activeEnrollments: number;
}

export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";
export type CourseStatus = "Published" | "Draft" | "Archived";
export type CourseCategory =
  | "Life Insurance"
  | "General Insurance"
  | "Compliance & Regulatory"
  | "Sales & Marketing"
  | "Customer Service"
  | "Risk Management"
  | "Underwriting"
  | "Claims";

export interface Lesson {
  id: string;
  title: string;
  type: "video" | "text" | "quiz" | "document";
  duration: number; // minutes
  order: number;
  completed?: boolean;
  locked?: boolean;
  videoUrl?: string;
  content?: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
  completed?: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: CourseCategory;
  level: CourseLevel;
  status: CourseStatus;
  instructor: string;
  instructorAvatar?: string;
  instructorBio?: string;
  thumbnail: string;
  duration: number; // total minutes
  modules: Module[];
  enrolledCount: number;
  rating: number;
  reviewCount: number;
  completionRate: number;
  createdAt: string;
  updatedAt: string;
  isCertified: boolean;
  ceCreditHours?: number;
  price?: number;
  language: string;
  tags: string[];
  prerequisites?: string[];
  objectives: string[];
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  enrolledAt: string;
  progress: number;
  completedAt?: string;
  lastAccessedAt: string;
  certificateIssued?: boolean;
  certificateId?: string;
  score?: number;
  timeSpent: number; // minutes
}

export interface Certificate {
  id: string;
  userId: string;
  userName: string;
  courseId: string;
  courseTitle: string;
  issueDate: string;
  expiryDate?: string;
  credentialId: string;
  ceCreditHours?: number;
  instructorName: string;
  organizationName: string;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  authorId: string;
  authorName: string;
  priority: "low" | "medium" | "high";
  targetAudience: UserRole[];
}

export interface DashboardStats {
  totalCourses: number;
  totalUsers: number;
  totalEnrollments: number;
  completionRate: number;
  activeLearners: number;
  certificatesIssued: number;
  avgRating: number;
  totalCECredits: number;
}
