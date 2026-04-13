// types/index.ts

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
  weight: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  color: string;
  createdAt: Date;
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
  dueDate: Date;
  type: AssignmentType;
  priority: Priority;
  submitted: boolean;
}

export interface Grade {
  id: string;
  assignmentId: string;
  assignmentTitle?: string;
  courseId: string;
  score: number;
  maxPoints: number;
  category: string;
  date: Date;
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