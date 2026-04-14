# Student Academic App - Design Document

## Project Overview

**Project Name**: CourseTrack (student academic progress tracker)
**Platform**: Web + Mobile (React + React Native with Expo)
**Core Functionality**: Monitor courses, track progress completion, manage assignments, and record grades with cloud sync

---

## Tech Stack

- **Frontend**: React + React Native via Expo
- **Backend**: Firebase (Auth + Firestore)
- **Navigation**: Expo Router
- **State Management**: React Context + hooks

---

## UI/UX Design

### Color Palette

| Role | Light Mode | Dark Mode |
|------|-----------|-----------|
| Background | #FFFFFF | #0D1B2A |
| Surface/Cards | #F8F9FA | #1B2838 |
| Primary | #1E3A5F | #1E3A5F |
| Accent | #FF6B35 | #FF8C5A |
| Text Primary | #1A1A2E | #E8E8E8 |
| Text Secondary | #6B7280 | #9CA3AF |
| Success | #10B981 | #34D399 |
| Warning | #F59E0B | #FBBF24 |
| Danger | #EF4444 | #F87171 |

### Typography

- **Headings**: Poppins (Bold 600-700)
- **Body**: Inter (Regular 400, Medium 500)

### Layout

- **Mobile**: Bottom tab navigation
- **Web**: Side rail navigation

### Key Components

1. **Progress Ring** — Circular progress with percentage
2. **Deadline Card** — Course, assignment, due date with countdown
3. **Grade Card** — Assignment, score, max points, trend
4. **Course Card** — Thumbnail, progress bar, next deadline badge
5. **Stat Widget** — Icon, label, large number

---

## Features

### 1. Dashboard
- Overall GPA widget
- Active courses list with progress rings
- Upcoming deadlines (next 7 days)
- Quick actions: Add course, Add assignment

### 2. Course Management
- Add/edit/delete courses
- Add modules/chapters to each course
- Track module completion (checkbox)
- Auto-calculate completion percentage

### 3. Assignment Tracker
- Add assignments (type: homework, quiz, exam, project)
- Link to course
- Set due date + time
- Mark submitted/not submitted
- Priority levels (low, medium, high)

### 4. Gradebook
- View all grades per course
- Grade categories (weighted)
- Calculate weighted averages
- Grade trend over time

---

## Data Model

### Firestore Structure

```
/users/{uid}
  /courses/{courseId}
    - title: string
    - description: string
    - color: string
    - createdAt: timestamp
    - modules: array of { id, title, completed }
    - gradeCategories: array of { name, weight }
  /assignments/{assignmentId}
    - title: string
    - courseId: ref
    - dueDate: timestamp
    - type: homework | quiz | exam | project
    - priority: low | medium | high
    - submitted: boolean
  /grades/{gradeId}
    - assignmentId: ref
    - courseId: ref
    - score: number
    - maxPoints: number
    - category: string
    - date: timestamp
```

---

## Acceptance Criteria

1. User can sign up/login via Firebase
2. User can add unlimited courses with modules
3. User can mark modules complete → progress updates automatically
4. User can add assignments with due dates, linked to courses
5. User can view upcoming deadlines sorted by date
6. User can record grades per assignment
7. Gradebook shows weighted averages per course
8. App works on both web and mobile with same codebase
9. Dark mode toggle available
10. Data syncs across devices via Firebase

---

## Out of Scope (v1)

- Offline-first mode
- Push notifications
- File attachments
- Collaboration/sharing
- Calendar integration