// types/index.ts

// Color hex pattern - template literal type for compile-time validation
export type HexColor = `#${string}`;

export interface User {
  uid: string;
  email: string;
}

export interface Module {
  id: string;
  title: string;
  completed: boolean;
}

export interface GradeCategory {
  name: string;
  /** Weight as a percentage (0-100) */
  weight: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  /** Hex color code (e.g., #FF5733, #FFF) */
  color: HexColor;
  /** ISO 8601 date string */
  createdAt: string;
  modules: Module[];
  gradeCategories: GradeCategory[];
}

export type AssignmentType = 'homework' | 'quiz' | 'exam' | 'project';
export type Priority = 'low' | 'medium' | 'high';

export interface Assignment {
  id: string;
  title: string;
  courseId: string;
  courseName?: string;
  /** ISO 8601 date string */
  dueDate: string;
  type: AssignmentType;
  priority: Priority;
  submitted: boolean;
}

export interface Grade {
  id: string;
  assignmentId: string;
  assignmentTitle?: string;
  courseId: string;
  /** Score (non-negative number) */
  score: number;
  /** Maximum points (non-negative number) */
  maxPoints: number;
  category: string;
  /** ISO 8601 date string */
  date: string;
}

export type ThemeMode = 'light' | 'dark';

export interface ThemeColors {
  background: string;
  surface: string;
  primary: string;
  accent: string;
  textPrimary: string;
  textSecondary: string;
  success: string;
  warning: string;
  danger: string;
}