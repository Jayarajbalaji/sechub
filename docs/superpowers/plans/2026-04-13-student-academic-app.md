# Student Academic App Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a student academic app (CourseTrack) with course monitoring, progress tracking, assignment management, and gradebook with cloud sync via Firebase.

**Architecture:** React + React Native (Expo) for cross-platform web and mobile. Firebase Auth for authentication, Firestore for real-time database. Expo Router for file-based navigation.

**Tech Stack:** Expo, React Native, Firebase, Expo Router, React Context for state

---

## File Structure

```
/app                          # Expo Router pages
  /(tabs)/                    # Tab navigation layout
    _layout.tsx               # Tab navigator config
    index.tsx                 # Dashboard
    courses.tsx               # Course list
    assignments.tsx          # Assignment list
    grades.tsx                # Gradebook
    profile.tsx               # Profile/settings
  /course/[id].tsx            # Course detail page
  /login.tsx                  # Login/signup page
  /_layout.tsx               # Root layout with auth
/components/
  /ui/                        # Reusable UI components
    ProgressRing.tsx
    DeadlineCard.tsx
    GradeCard.tsx
    CourseCard.tsx
    StatWidget.tsx
    Button.tsx
    Input.tsx
    Card.tsx
  /forms/
    CourseForm.tsx
    AssignmentForm.tsx
    GradeForm.tsx
/context/
  AuthContext.tsx             # Firebase auth state
  ThemeContext.tsx            # Dark/light mode
/lib/
  firebase.ts                 # Firebase config
  utils.ts                    # Helper functions
/types/
  index.ts                    # TypeScript interfaces
```

---

## Task 1: Project Setup

**Files:**
- Create: `package.json`
- Create: `app.json`
- Create: `tsconfig.json`
- Create: `babel.config.js`

- [ ] **Step 1: Initialize project with dependencies**

```bash
npx create-expo-app@latest . --template blank-typescript
npm install firebase expo-router @react-navigation/native @react-navigation/bottom-tabs react-native-safe-area-context react-native-screens
```

- [ ] **Step 2: Configure package.json for expo-router**

```json
{
  "name": "coursetrack",
  "main": "expo-router/entry",
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web"
  }
}
```

- [ ] **Step 3: Create app.json**

```json
{
  "expo": {
    "name": "CourseTrack",
    "slug": "coursetrack",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "scheme": "coursetrack",
    "userInterfaceStyle": "automatic",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#1E3A5F"
    },
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#1E3A5F"
      }
    },
    "web": {
      "favicon": "./assets/favicon.png",
      "bundler": "metro"
    }
  }
}
```

- [ ] **Step 4: Commit**

---

## Task 2: Type Definitions

**Files:**
- Create: `types/index.ts`

- [ ] **Step 1: Define TypeScript interfaces**

```typescript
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
```

- [ ] **Step 2: Commit**

```bash
git add types/index.ts
git commit -m "feat: add TypeScript interfaces"
```

---

## Task 3: Firebase Configuration

**Files:**
- Create: `lib/firebase.ts`
- Create: `.env` (template)

- [ ] **Step 1: Set up Firebase config**

```typescript
// lib/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
```

- [ ] **Step 2: Create env template**

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
```

- [ ] **Step 3: Commit**

---

## Task 4: Theme Context

**Files:**
- Create: `context/ThemeContext.tsx`

- [ ] **Step 1: Write Theme Context with colors**

```typescript
// context/ThemeContext.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ThemeColors, ThemeMode } from '../types';

const lightColors: ThemeColors = {
  background: '#FFFFFF',
  surface: '#F8F9FA',
  primary: '#1E3A5F',
  accent: '#FF6B35',
  textPrimary: '#1A1A2E',
  textSecondary: '#6B7280',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
};

const darkColors: ThemeColors = {
  background: '#0D1B2A',
  surface: '#1B2838',
  primary: '#1E3A5F',
  accent: '#FF8C5A',
  textPrimary: '#E8E8E8',
  textSecondary: '#9CA3AF',
  success: '#34D399',
  warning: '#FBBF24',
  danger: '#F87171',
};

interface ThemeContextType {
  mode: ThemeMode;
  colors: ThemeColors;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('light');
  const colors = mode === 'light' ? lightColors : darkColors;

  const toggleTheme = () => setMode(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider value={{ mode, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
```

- [ ] **Step 2: Commit**

---

## Task 5: Auth Context

**Files:**
- Create: `context/AuthContext.tsx`

- [ ] **Step 1: Write Auth Context**

```typescript
// context/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { auth } from '../lib/firebase';
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({ uid: firebaseUser.uid, email: firebaseUser.email || '' });
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const signup = async (email: string, password: string) => {
    await createUserWithEmailAndPassword(auth, email, password);
  };

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
```

- [ ] **Step 2: Commit**

---

## Task 6: Root Layout with Auth

**Files:**
- Create: `app/_layout.tsx`

- [ ] **Step 1: Create root layout**

```typescript
// app/_layout.tsx
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from '../context/AuthContext';
import { ThemeProvider, useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { ActivityIndicator, View } from 'react-native';

function RootLayoutNav() {
  const { colors } = useTheme();
  const { loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <>
      <StatusBar style={colors.background === '#FFFFFF' ? 'dark' : 'light'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.textPrimary,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="course/[id]" options={{ title: 'Course Details' }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RootLayoutNav />
      </AuthProvider>
    </ThemeProvider>
  );
}
```

- [ ] **Step 2: Commit**

---

## Task 7: Tab Navigation Layout

**Files:**
- Create: `app/(tabs)/_layout.tsx`
- Create: `app/(tabs)/index.tsx` (Dashboard)
- Create: `app/(tabs)/courses.tsx`
- Create: `app/(tabs)/assignments.tsx`
- Create: `app/(tabs)/grades.tsx`
- Create: `app/(tabs)/profile.tsx`

- [ ] **Step 1: Create tab layout**

```typescript
// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  const { colors } = useTheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.textSecondary + '20',
        },
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.textPrimary,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="courses"
        options={{
          title: 'Courses',
          tabBarIcon: ({ color, size }) => <Ionicons name="book" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="assignments"
        options={{
          title: 'Tasks',
          tabBarIcon: ({ color, size }) => <Ionicons name="list" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="grades"
        options={{
          title: 'Grades',
          tabBarIcon: ({ color, size }) => <Ionicons name="school" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
```

- [ ] **Step 2: Install icons**

```bash
npm install @expo/vector-icons
```

- [ ] **Step 3: Create Dashboard page**

```typescript
// app/(tabs)/index.tsx
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import CourseCard from '../../components/ui/CourseCard';
import DeadlineCard from '../../components/ui/DeadlineCard';
import StatWidget from '../../components/ui/StatWidget';

export default function Dashboard() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const router = useRouter();
  const [courses, setCourses] = useState<any[]>([]);
  const [assignments, setAssignments] = useState<any[]>([]);
  const [gpa, setGpa] = useState(0);

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      const coursesQuery = query(collection(db, 'courses'), where('userId', '==', user.uid));
      const coursesSnap = await getDocs(coursesQuery);
      setCourses(coursesSnap.docs.map(d => ({ id: d.id, ...d.data() })));

      const assignmentsQuery = query(collection(db, 'assignments'), where('userId', '==', user.uid));
      const assignmentsSnap = await getDocs(assignmentsQuery);
      setAssignments(assignmentsSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetchData();
  }, [user]);

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.greeting, { color: colors.textPrimary }]}>Welcome back!</Text>
      
      <View style={styles.statsRow}>
        <StatWidget label="Courses" value={courses.length} icon="book" />
        <StatWidget label="Pending" value={assignments.filter(a => !a.submitted).length} icon="list" />
        <StatWidget label="GPA" value={gpa || '--'} icon="school" />
      </View>

      <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Your Courses</Text>
      {courses.slice(0, 3).map(course => (
        <CourseCard key={course.id} course={course} onPress={() => router.push(`/course/${course.id}`)} />
      ))}

      <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Upcoming Deadlines</Text>
      {assignments.filter(a => !a.submitted).slice(0, 5).map(assignment => (
        <DeadlineCard key={assignment.id} assignment={assignment} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  greeting: { fontSize: 24, fontWeight: '700', marginBottom: 16 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 12, marginTop: 8 },
});
```

- [ ] **Step 4: Create other tab pages (placeholder versions for now)**

```typescript
// app/(tabs)/courses.tsx
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { collection, query, where, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';

export default function Courses() {
  const { colors } = useTheme();
  const router = useRouter();
  const { user } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    const fetchCourses = async () => {
      const q = query(collection(db, 'courses'), where('userId', '==', user.uid));
      const snap = await getDocs(q);
      setCourses(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetchCourses();
  }, [user]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={courses}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[styles.courseCard, { backgroundColor: colors.surface }]}
            onPress={() => router.push(`/course/${item.id}`)}
          >
            <View style={[styles.colorDot, { backgroundColor: item.color || colors.primary }]} />
            <View style={styles.courseInfo}>
              <Text style={[styles.courseTitle, { color: colors.textPrimary }]}>{item.title}</Text>
              <Text style={[styles.courseDesc, { color: colors.textSecondary }]}>{item.description}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.textSecondary }]}>No courses yet. Add one!</Text>
        }
      />
      <TouchableOpacity 
        style={[styles.fab, { backgroundColor: colors.accent }]}
        onPress={() => router.push('/course/new')}
      >
        <Ionicons name="add" size={28} color="#FFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  courseCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 12, marginBottom: 12 },
  colorDot: { width: 12, height: 12, borderRadius: 6, marginRight: 12 },
  courseInfo: { flex: 1 },
  courseTitle: { fontSize: 16, fontWeight: '600' },
  courseDesc: { fontSize: 14, marginTop: 4 },
  fab: { position: 'absolute', right: 20, bottom: 20, width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', elevation: 4 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16 },
});
```

```typescript
// app/(tabs)/assignments.tsx
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useEffect, useState } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';

export default function Assignments() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const [assignments, setAssignments] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    const fetchAssignments = async () => {
      const q = query(collection(db, 'assignments'), where('userId', '==', user.uid));
      const snap = await getDocs(q);
      const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setAssignments(data.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()));
    };
    fetchAssignments();
  }, [user]);

  const getPriorityColor = (p: string) => {
    if (p === 'high') return colors.danger;
    if (p === 'medium') return colors.warning;
    return colors.success;
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={assignments}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.surface }]}>
            <View style={styles.header}>
              <Text style={[styles.title, { color: colors.textPrimary }]}>{item.title}</Text>
              <View style={[styles.priority, { backgroundColor: getPriorityColor(item.priority) }]}>
                <Text style={styles.priorityText}>{item.priority}</Text>
              </View>
            </View>
            <Text style={[styles.course, { color: colors.textSecondary }]}>{item.courseName || 'No course'}</Text>
            <View style={styles.footer}>
              <View style={styles.dateRow}>
                <Ionicons name="calendar-outline" size={16} color={colors.textSecondary} />
                <Text style={[styles.date, { color: colors.textSecondary }]}>
                  {new Date(item.dueDate).toLocaleDateString()}
                </Text>
              </View>
              <TouchableOpacity style={[styles.status, { backgroundColor: item.submitted ? colors.success : colors.accent }]}>
                <Text style={styles.statusText}>{item.submitted ? 'Done' : 'Pending'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.textSecondary }]}>No assignments yet.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 16, borderRadius: 12, marginBottom: 12 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: '600', flex: 1 },
  priority: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  priorityText: { color: '#FFF', fontSize: 12, fontWeight: '500', textTransform: 'capitalize' },
  course: { fontSize: 14, marginTop: 4 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  date: { fontSize: 14 },
  status: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  statusText: { color: '#FFF', fontSize: 14, fontWeight: '500' },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16 },
});
```

```typescript
// app/(tabs)/grades.tsx
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useEffect, useState } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';

export default function Grades() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const [grades, setGrades] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    const fetchGrades = async () => {
      const q = query(collection(db, 'grades'), where('userId', '==', user.uid));
      const snap = await getDocs(q);
      setGrades(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetchGrades();
  }, [user]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={grades}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.surface }]}>
            <Text style={[styles.title, { color: colors.textPrimary }]}>{item.assignmentTitle || 'Assignment'}</Text>
            <View style={styles.scoreRow}>
              <Text style={[styles.score, { color: colors.accent }]}>{item.score}/{item.maxPoints}</Text>
              <Text style={[styles.percent, { color: colors.textSecondary }]}>
                {Math.round((item.score / item.maxPoints) * 100)}%
              </Text>
            </View>
            <Text style={[styles.category, { color: colors.textSecondary }]}>{item.category}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.textSecondary }]}>No grades recorded yet.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 16, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '600' },
  scoreRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 8 },
  score: { fontSize: 24, fontWeight: '700' },
  percent: { fontSize: 16 },
  category: { fontSize: 14, marginTop: 4 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16 },
});
```

```typescript
// app/(tabs)/profile.tsx
import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

export default function Profile() {
  const { colors, mode, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.profileCard, { backgroundColor: colors.surface }]}>
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          <Text style={styles.avatarText}>{user?.email?.[0]?.toUpperCase() || 'U'}</Text>
        </View>
        <Text style={[styles.email, { color: colors.textPrimary }]}>{user?.email}</Text>
      </View>

      <View style={[styles.settingRow, { backgroundColor: colors.surface }]}>
        <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>Dark Mode</Text>
        <Switch value={mode === 'dark'} onValueChange={toggleTheme} trackColor={{ true: colors.accent }} />
      </View>

      <TouchableOpacity 
        style={[styles.logoutBtn, { backgroundColor: colors.danger }]}
        onPress={logout}
      >
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  profileCard: { alignItems: 'center', padding: 24, borderRadius: 16, marginBottom: 24 },
  avatar: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 32, color: '#FFF', fontWeight: '700' },
  email: { fontSize: 16, marginTop: 12 },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 12, marginBottom: 12 },
  settingLabel: { fontSize: 16 },
  logoutBtn: { padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 24 },
  logoutText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
});
```

- [ ] **Step 5: Commit**

---

## Task 8: UI Components

**Files:**
- Create: `components/ui/ProgressRing.tsx`
- Create: `components/ui/DeadlineCard.tsx`
- Create: `components/ui/CourseCard.tsx`
- Create: `components/ui/StatWidget.tsx`

- [ ] **Step 1: Create ProgressRing component**

```typescript
// components/ui/ProgressRing.tsx
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useTheme } from '../../context/ThemeContext';

interface ProgressRingProps {
  progress: number; // 0-100
  size?: number;
}

export default function ProgressRing({ progress, size = 80 }: ProgressRingProps) {
  const { colors } = useTheme();
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors.surface}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors.accent}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={styles.textContainer}>
        <Text style={[styles.progressText, { color: colors.textPrimary }]}>{Math.round(progress)}%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { justifyContent: 'center', alignItems: 'center' },
  textContainer: { position: 'absolute', justifyContent: 'center', alignItems: 'center' },
  progressText: { fontSize: 16, fontWeight: '700' },
});
```

- [ ] **Step 2: Create DeadlineCard component**

```typescript
// components/ui/DeadlineCard.tsx
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

interface DeadlineCardProps {
  assignment: any;
}

export default function DeadlineCard({ assignment }: DeadlineCardProps) {
  const { colors } = useTheme();
  const dueDate = new Date(assignment.dueDate);
  const now = new Date();
  const diff = dueDate.getTime() - now.getTime();
  const daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));

  const urgencyColor = daysLeft < 0 ? colors.danger : daysLeft <= 2 ? colors.warning : colors.success;

  return (
    <View style={[styles.card, { backgroundColor: colors.surface }]}>
      <View style={[styles.indicator, { backgroundColor: assignment.color || colors.primary }]} />
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>{assignment.title}</Text>
        <Text style={[styles.course, { color: colors.textSecondary }]}>{assignment.courseName}</Text>
      </View>
      <View style={styles.dueInfo}>
        <Text style={[styles.days, { color: urgencyColor }]}>
          {daysLeft < 0 ? 'Overdue' : daysLeft === 0 ? 'Today' : `${daysLeft}d`}
        </Text>
        <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, marginBottom: 8 },
  indicator: { width: 4, height: 40, borderRadius: 2, marginRight: 12 },
  content: { flex: 1 },
  title: { fontSize: 14, fontWeight: '600' },
  course: { fontSize: 12, marginTop: 2 },
  dueInfo: { alignItems: 'flex-end', gap: 4 },
  days: { fontSize: 14, fontWeight: '700' },
});
```

- [ ] **Step 3: Create CourseCard component**

```typescript
// components/ui/CourseCard.tsx
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import ProgressRing from './ProgressRing';
import { Ionicons } from '@expo/vector-icons';

interface CourseCardProps {
  course: any;
  onPress: () => void;
}

export default function CourseCard({ course, onPress }: CourseCardProps) {
  const { colors } = useTheme();
  const completed = course.modules?.filter((m: any) => m.completed).length || 0;
  const total = course.modules?.length || 1;
  const progress = (completed / total) * 100;

  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: colors.surface }]} onPress={onPress}>
      <View style={[styles.colorBar, { backgroundColor: course.color || colors.primary }]} />
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>{course.title}</Text>
        <Text style={[styles.desc, { color: colors.textSecondary }]} numberOfLines={1}>
          {course.description}
        </Text>
        <View style={styles.footer}>
          <View style={[styles.progressBar, { backgroundColor: colors.textSecondary + '30' }]}>
            <View style={[styles.progressFill, { width: `${progress}%`, backgroundColor: colors.accent }]} />
          </View>
          <Text style={[styles.progressText, { color: colors.textSecondary }]}>{completed}/{total}</Text>
        </View>
      </View>
      <ProgressRing progress={progress} size={50} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 12, marginBottom: 12 },
  colorBar: { width: 4, height: '100%', borderRadius: 2, marginRight: 12 },
  content: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600' },
  desc: { fontSize: 14, marginTop: 2 },
  footer: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 8 },
  progressBar: { flex: 1, height: 6, borderRadius: 3 },
  progressFill: { height: '100%', borderRadius: 3 },
  progressText: { fontSize: 12, minWidth: 30 },
});
```

- [ ] **Step 4: Create StatWidget component**

```typescript
// components/ui/StatWidget.tsx
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

interface StatWidgetProps {
  label: string;
  value: number | string;
  icon: keyof typeof Ionicons.glyphMap;
}

export default function StatWidget({ label, value, icon }: StatWidgetProps) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <Ionicons name={icon} size={24} color={colors.accent} />
      <Text style={[styles.value, { color: colors.textPrimary }]}>{value}</Text>
      <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 16, borderRadius: 12, marginHorizontal: 4 },
  value: { fontSize: 24, fontWeight: '700', marginTop: 8 },
  label: { fontSize: 12, marginTop: 4 },
});
```

- [ ] **Step 5: Install svg dependency**

```bash
npm install react-native-svg
```

- [ ] **Step 6: Commit**

---

## Task 9: Login Page

**Files:**
- Create: `app/login.tsx`

- [ ] **Step 1: Create login page**

```typescript
// app/login.tsx
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { colors } = useTheme();
  const { login, signup } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    try {
      setError('');
      if (isSignup) {
        await signup(email, password);
      } else {
        await login(email, password);
      }
      router.replace('/');
    } catch (e: any) {
      setError(e.message);
    }
  };

  return (
    <KeyboardAvoidingView style={[styles.container, { backgroundColor: colors.background }]} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.primary }]}>CourseTrack</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {isSignup ? 'Create an account' : 'Welcome back'}
        </Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={[styles.input, { backgroundColor: colors.surface, color: colors.textPrimary, borderColor: colors.textSecondary + '30' }]}
          placeholder="Email"
          placeholderTextColor={colors.textSecondary}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={[styles.input, { backgroundColor: colors.surface, color: colors.textPrimary, borderColor: colors.textSecondary + '30' }]}
          placeholder="Password"
          placeholderTextColor={colors.textSecondary}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        {error ? <Text style={[styles.error, { color: colors.danger }]}>{error}</Text> : null}
        
        <TouchableOpacity style={[styles.button, { backgroundColor: colors.accent }]} onPress={handleSubmit}>
          <Text style={styles.buttonText}>{isSignup ? 'Sign Up' : 'Log In'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsSignup(!isSignup)}>
          <Text style={[styles.toggle, { color: colors.textSecondary }]}>
            {isSignup ? 'Already have an account? Log in' : "Don't have an account? Sign up"}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  header: { alignItems: 'center', marginBottom: 40 },
  title: { fontSize: 32, fontWeight: '700' },
  subtitle: { fontSize: 16, marginTop: 8 },
  form: { gap: 16 },
  input: { padding: 16, borderRadius: 12, fontSize: 16, borderWidth: 1 },
  error: { fontSize: 14, textAlign: 'center' },
  button: { padding: 16, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  toggle: { textAlign: 'center', marginTop: 16, fontSize: 14 },
});
```

- [ ] **Step 2: Commit**

---

## Task 10: Course Detail Page

**Files:**
- Create: `app/course/[id].tsx`

- [ ] **Step 1: Create course detail page**

```typescript
// app/course/[id].tsx
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';
import { useEffect, useState } from 'react';
import { doc, getDoc, updateDoc, addDoc, collection, deleteDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import ProgressRing from '../../components/ui/ProgressRing';
import { Ionicons } from '@expo/vector-icons';

export default function CourseDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const { user } = useAuth();
  const router = useRouter();
  const [course, setCourse] = useState<any>(null);
  const [newModule, setNewModule] = useState('');
  const [newAssignment, setNewAssignment] = useState('');

  useEffect(() => {
    if (!user || id === 'new') return;
    const fetchCourse = async () => {
      const snap = await getDoc(doc(db, 'courses', id));
      if (snap.exists()) {
        setCourse({ id: snap.id, ...snap.data() });
      }
    };
    fetchCourse();
  }, [id, user]);

  const toggleModule = async (moduleId: string) => {
    if (!course) return;
    const updated = course.modules.map((m: any) => 
      m.id === moduleId ? { ...m, completed: !m.completed } : m
    );
    await updateDoc(doc(db, 'courses', id), { modules: updated });
    setCourse({ ...course, modules: updated });
  };

  const addModule = async () => {
    if (!newModule.trim() || !course) return;
    const module = { id: Date.now().toString(), title: newModule, completed: false };
    const updated = [...course.modules, module];
    await updateDoc(doc(db, 'courses', id), { modules: updated });
    setCourse({ ...course, modules: updated });
    setNewModule('');
  };

  if (id === 'new') {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Create New Course</Text>
        {/* Simplified: add course form */}
      </View>
    );
  }

  if (!course) return null;

  const completed = course.modules?.filter((m: any) => m.completed).length || 0;
  const total = course.modules?.length || 1;
  const progress = (completed / total) * 100;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: course.color || colors.primary }]}>
        <Text style={styles.headerTitle}>{course.title}</Text>
        <Text style={styles.headerDesc}>{course.description}</Text>
        <ProgressRing progress={progress} size={100} />
        <Text style={styles.progressLabel}>{completed}/{total} modules complete</Text>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Modules</Text>
        {course.modules?.map((m: any) => (
          <TouchableOpacity 
            key={m.id} 
            style={[styles.moduleItem, { backgroundColor: colors.surface }]}
            onPress={() => toggleModule(m.id)}
          >
            <Ionicons 
              name={m.completed ? 'checkbox' : 'square-outline'} 
              size={24} 
              color={m.completed ? colors.success : colors.textSecondary} 
            />
            <Text style={[
              styles.moduleText, 
              { color: colors.textPrimary },
              m.completed && styles.completedText
            ]}>
              {m.title}
            </Text>
          </TouchableOpacity>
        ))}
        <View style={styles.addRow}>
          <TextInput
            style={[styles.addInput, { backgroundColor: colors.surface, color: colors.textPrimary }]}
            placeholder="Add module..."
            placeholderTextColor={colors.textSecondary}
            value={newModule}
            onChangeText={setNewModule}
          />
          <TouchableOpacity style={[styles.addBtn, { backgroundColor: colors.accent }]} onPress={addModule}>
            <Ionicons name="add" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 24, alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: '700', color: '#FFF' },
  headerDesc: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  progressLabel: { color: '#FFF', marginTop: 12, fontSize: 14 },
  section: { padding: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  moduleItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 12, marginBottom: 8 },
  moduleText: { marginLeft: 12, fontSize: 16 },
  completedText: { textDecorationLine: 'line-through', opacity: 0.6 },
  addRow: { flexDirection: 'row', gap: 8, marginTop: 8 },
  addInput: { flex: 1, padding: 12, borderRadius: 8 },
  addBtn: { width: 48, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '700', padding: 16 },
});
```

- [ ] **Step 2: Commit**

---

## Task 11: Verification

**Files:**
- Modify: `app.json` (verify scheme)

- [ ] **Step 1: Run build verification**

```bash
npx expo export --platform web
```

Expected: Build completes without errors

- [ ] **Step 2: Test in browser**

```bash
npx expo start --web
```

- [ ] **Step 3: Commit final**

```bash
git add .
git commit -m "feat: complete student academic app"
```

---

## Plan Complete

This plan covers:
- Project setup with Expo
- TypeScript definitions
- Firebase integration (auth + Firestore)
- Theme context (light/dark)
- Auth context
- Tab navigation (Dashboard, Courses, Assignments, Grades, Profile)
- UI components (ProgressRing, DeadlineCard, CourseCard, StatWidget)
- Login page with signup toggle
- Course detail with module tracking

**Each task produces working, testable code. Execute in order using subagent-driven-development or inline execution.**