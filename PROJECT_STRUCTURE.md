# LMS Project - Complete File Structure & Flow Documentation

## 📋 Table of Contents
1. [Entry Points](#entry-points)
2. [Routing & Navigation](#routing--navigation)
3. [State Management (Redux)](#state-management-redux)
4. [Authentication Flow](#authentication-flow)
5. [Student Flow](#student-flow)
6. [Instructor Flow](#instructor-flow)
7. [Admin Flow](#admin-flow)
8. [Shared Components](#shared-components)
9. [Services & Utilities](#services--utilities)
10. [Data & Assets](#data--assets)

---

## 🚀 Entry Points

### `src/main.jsx`
**Purpose**: Application entry point
- Renders the root React component
- Wraps app with Redux Provider
- Mounts to DOM element `#root`
- **Flow**: Browser loads → main.jsx → App.jsx

### `src/App.jsx`
**Purpose**: Root application component
- Provides Redux store to entire app
- Renders AppRoutes (all routing logic)
- **Flow**: main.jsx → App.jsx → AppRoutes

---

## 🗺️ Routing & Navigation

### `src/routes/AppRoutes.jsx`
**Purpose**: Central routing configuration
- Defines all application routes
- Implements role-based route protection
- **Routes Structure**:
  ```
  /login, /signup → AuthLayout
  /student/* → StudentLayout (Protected: student role)
  /instructor/* → InstructorLayout (Protected: instructor role)
  /admin/* → AdminLayout (Protected: admin role)
  ```
- **Flow**: App.jsx → AppRoutes → Layouts → Pages

---

## 🏗️ Layouts

### `src/layouts/AuthLayout.jsx`
**Purpose**: Layout for login/signup pages
- No sidebar/header
- Centered authentication forms
- **Used by**: Login, Signup pages

### `src/layouts/StudentLayout.jsx`
**Purpose**: Layout for student interface
- Top navigation bar
- Student-specific menu items
- Logout functionality
- **Used by**: All `/student/*` routes

### `src/layouts/InstructorLayout.jsx`
**Purpose**: Layout for instructor interface
- Sidebar navigation
- Instructor-specific menu (Dashboard, Students, Courses, Quizzes)
- Profile dropdown
- **Used by**: All `/instructor/*` routes

### `src/layouts/AdminLayout.jsx`
**Purpose**: Layout for admin interface
- Sidebar navigation with admin menu
- Navigation items: Dashboard, Users, Courses, Categories, Reports
- Active link highlighting
- **Used by**: All `/admin/*` routes

---

## 🔐 Authentication Flow

### `src/pages/auth/Login.jsx`
**Purpose**: User login page
- Email/password authentication
- Role detection (admin/instructor/student based on email)
- **Actions**:
  1. User submits credentials
  2. Dispatches `registerUser()` (adds to global users list)
  3. Dispatches `login()` (sets current user)
  4. Redirects based on role
- **Flow**: Login → authSlice.login() → Navigate to role dashboard

### `src/pages/auth/Signup.jsx`
**Purpose**: User registration page
- Collects: fullName, email, password, role
- **Actions**:
  1. User submits form
  2. Dispatches `registerUser()` (adds to users list)
  3. Dispatches `login()` (logs in immediately)
  4. Redirects to appropriate dashboard
- **Flow**: Signup → userSlice.registerUser() + authSlice.login() → Dashboard

---

## 🎓 Student Flow

### `src/pages/student/StudentDashboard.jsx`
**Purpose**: Student home page
- Shows enrolled courses
- Displays progress for each course
- Quick access to continue learning
- **Data Sources**:
  - `selectEnrolledCourses` (user-specific)
  - `progressSlice` (lesson completion)
  - `quizSlice` (quiz results)

### `src/pages/student/CourseListPage.jsx`
**Purpose**: Browse all available courses
- Shows only **approved** courses
- Search functionality
- Filter by category/level
- **Data**: `selectFilteredCourses` (filters by status='approved' for students)

### `src/pages/student/CourseDetailPage.jsx`
**Purpose**: View course details & enroll
- Course information (syllabus, requirements, instructor)
- Enroll/Unenroll buttons
- **Actions**:
  - `enrollInCourse()` - Adds to old enrolledCourses array
  - `enrollStudent()` - Creates enrollment record with studentId
- **Flow**: View course → Enroll → enrollmentSlice updated → Course appears in dashboard

### `src/pages/student/VideoPlayerPage.jsx`
**Purpose**: Watch course lessons
- Video player interface
- Lesson navigation
- Mark lessons as complete
- **Actions**: `markLessonComplete()` updates progressSlice
- **Flow**: Dashboard → Continue Learning → VideoPlayer → Mark complete

### `src/pages/student/NotesPage.jsx`
**Purpose**: Take notes for specific lessons
- Create/edit/delete notes
- Notes linked to courseId + lessonIndex
- **Data**: `notesSlice` (localStorage persistence)

### `src/pages/student/QuizPage.jsx`
**Purpose**: Take course quizzes
- Multiple choice questions
- Submit and get score
- Pass/fail determination
- **Actions**: `submitQuizResult()` saves to quizSlice
- **Flow**: Complete lessons → Take quiz → Get certificate (if passed)

### `src/pages/student/CertificatePage.jsx`
**Purpose**: View/download course certificate
- Shows only if course completed + quiz passed
- Certificate with student name, course, date
- Download functionality

---

## 👨‍🏫 Instructor Flow

### `src/pages/instructor/InstructorDashboard.jsx`
**Purpose**: Instructor home page
- Overview of instructor's courses
- Student enrollment statistics
- Revenue tracking
- Quick actions (Create course, View students)
- **Data**: `useInstructorCourses` hook (filters courses by instructor name)

### `src/pages/instructor/ManageCourses.jsx`
**Purpose**: View all instructor's courses
- List of courses created by instructor
- Edit/Delete course actions
- Course status indicators (pending/approved/rejected)
- **Data**: Filters `courseList` by instructor name

### `src/pages/instructor/CreateCourse.jsx`
**Purpose**: Create new course
- Form with: title, description, category, level, price, syllabus, etc.
- **Important**: Sets `status: 'pending'` (requires admin approval)
- **Actions**: `createCourse()` adds to courseSlice
- **Flow**: Create → Pending → Admin approves → Visible to students

### `src/pages/instructor/EditCourse.jsx`
**Purpose**: Edit existing course
- Pre-filled form with course data
- Update course details
- **Actions**: `updateCourse()` modifies courseSlice

### `src/pages/instructor/InstructorStudents.jsx`
**Purpose**: View all students enrolled in instructor's courses
- Student list with enrollment details
- Progress tracking per student
- Quiz results
- **Data**: 
  - `useInstructorCourses` (instructor's courses)
  - `enrollmentSlice` (filtered by course IDs)
  - `progressSlice` (student progress)

### `src/pages/instructor/StudentProgress.jsx`
**Purpose**: Detailed student progress view
- Individual student progress
- Lesson completion status
- Quiz scores
- **Data**: Same as InstructorStudents but more detailed view

### `src/pages/instructor/ManageQuizzes.jsx`
**Purpose**: Manage quizzes for courses
- List of quizzes for instructor's courses
- Create/Edit/Delete quiz actions
- **Data**: `quizSlice` filtered by instructor's courses

### `src/pages/instructor/CreateEditQuiz.jsx`
**Purpose**: Create or edit quiz
- Quiz questions (multiple choice)
- Correct answers
- Passing score
- **Actions**: `createQuiz()` or `updateQuiz()`

---

## 👑 Admin Flow

### `src/pages/admin/AdminDashboard.jsx`
**Purpose**: Admin overview page
- Platform-wide statistics (users, courses, enrollments, revenue)
- Recent enrollments
- Pending course approvals notification
- System status
- Quick action buttons
- **Data**: All Redux slices (users, courses, enrollments, progress)

### `src/pages/admin/UserManagement.jsx`
**Purpose**: Manage all platform users
- **CRUD Operations**:
  - View all users
  - Change user roles (student/instructor/admin)
  - Suspend/activate users
  - Delete users
- Search and filter by role
- User statistics
- **Data**: `userSlice` (all users from localStorage)
- **Actions**: `changeUserRole()`, `toggleUserStatus()`, `deleteUser()`

### `src/pages/admin/CourseManagement.jsx`
**Purpose**: Manage and approve courses
- View all courses (approved, pending, rejected)
- **Course Approval Workflow**:
  - Approve pending courses → `status: 'approved'`
  - Reject courses → `status: 'rejected'`
  - Delete courses
- Filter by status, category, instructor
- Shows enrollment count per course
- **Data**: `courseSlice` (all courses)
- **Actions**: `updateCourse()` (for approval), `deleteCourse()`

### `src/pages/admin/CategoryManagement.jsx`
**Purpose**: Analyze course categories
- Category-wise statistics:
  - Course count
  - Total enrollments
  - Revenue per category
  - Average rating
- Level distribution (Beginner/Intermediate/Advanced)
- **Data**: Aggregates from `courseSlice` and `enrollmentSlice`

### `src/pages/admin/ReportsDashboard.jsx`
**Purpose**: Comprehensive analytics
- **Key Metrics**:
  - User statistics
  - Course completion rates
  - Quiz performance
  - Revenue tracking
- **Top Performers**:
  - Top 5 courses by enrollment
  - Top 5 instructors by students
- Category performance table
- **Data**: All Redux slices aggregated

---

## 🔄 State Management (Redux)

### `src/store/store.js`
**Purpose**: Redux store configuration
- Combines all reducers
- Configures middleware
- **Slices**: auth, users, courses, enrollments, progress, quizzes, notes

### `src/features/auth/authSlice.js`
**Purpose**: Authentication state
- **State**: `{ user, isAuthenticated, role }`
- **Actions**:
  - `login(user)` - Sets current user
  - `logout()` - Clears user
  - `updateUser(data)` - Updates user info
- **Persistence**: localStorage via authService
- **Flow**: Login/Signup → authSlice → authService → localStorage

### `src/features/users/userSlice.js`
**Purpose**: Global user management
- **State**: `{ users: [] }` (all platform users)
- **Actions**:
  - `registerUser(user)` - Add new user to global list
  - `addUser(user)` - Manual user creation
  - `updateUser(user)` - Update user data
  - `deleteUser(userId)` - Remove user
  - `changeUserRole({ userId, newRole })` - Change user role
  - `toggleUserStatus(userId)` - Suspend/activate
- **Persistence**: localStorage (`lms_all_users`)
- **Used by**: Admin (UserManagement), Login/Signup

### `src/features/courses/courseSlice.js`
**Purpose**: Course data management
- **State**: 
  ```javascript
  {
    courseList: [],
    enrolledCourses: [], // Legacy - global list
    selectedCourse: null,
    filters: { category, level, searchQuery }
  }
  ```
- **Actions**:
  - `createCourse(data)` - Add new course (status: 'pending')
  - `updateCourse({ id, ...data })` - Update course (used for approval)
  - `deleteCourse(id)` - Remove course
  - `enrollInCourse(courseId)` - Legacy enrollment
  - `unenrollFromCourse(courseId)` - Legacy unenrollment
  - `setFilters(filters)` - Update search/filter
- **Selectors**:
  - `selectFilteredCourses` - Filters by status (students see only approved)
  - `selectEnrolledCourses` - User-specific enrolled courses
  - `selectIsEnrolled(courseId)` - Check if current user enrolled
- **Persistence**: localStorage (`lms_courses`, `lms_enrolled_courses`)

### `src/features/enrollments/enrollmentSlice.js`
**Purpose**: Student enrollment tracking
- **State**: 
  ```javascript
  {
    enrollments: [
      { studentId, studentName, studentEmail, courseId, enrolledDate }
    ]
  }
  ```
- **Actions**:
  - `enrollStudent({ studentId, studentName, studentEmail, courseId })`
  - `unenrollStudent({ studentId, courseId })`
- **Selectors**:
  - `selectEnrollmentsByCourse(courseId)` - All students in a course
  - `selectEnrollmentsByStudent(studentId)` - All courses for a student
- **Persistence**: localStorage (`lms_enrollments`)
- **Key Feature**: User-specific enrollments (fixes shared enrollment issue)

### `src/features/progress/progressSlice.js`
**Purpose**: Lesson completion tracking
- **State**: 
  ```javascript
  {
    lessonProgress: {
      [courseId]: [lessonIndex1, lessonIndex2, ...]
    }
  }
  ```
- **Actions**:
  - `markLessonComplete({ courseId, lessonIndex })`
  - `markLessonIncomplete({ courseId, lessonIndex })`
- **Selectors**:
  - `selectCourseProgress(courseId)` - Get completed lessons for a course
- **Persistence**: localStorage (`lms_lesson_progress`)

### `src/features/quizzes/quizSlice.js`
**Purpose**: Quiz management and results
- **State**: 
  ```javascript
  {
    quizzes: { [courseId]: { questions, passingScore } },
    results: { [courseId]: { score, passed, answers } }
  }
  ```
- **Actions**:
  - `createQuiz({ courseId, questions, passingScore })`
  - `updateQuiz({ courseId, questions, passingScore })`
  - `deleteQuiz(courseId)`
  - `submitQuizResult({ courseId, score, passed, answers })`
- **Selectors**:
  - `selectQuizByCourse(courseId)`
  - `selectQuizResult(courseId)`
- **Persistence**: localStorage (`lms_quizzes`, `lms_quiz_results`)

### `src/features/notes/notesSlice.js`
**Purpose**: Student notes for lessons
- **State**: 
  ```javascript
  {
    notes: {
      [courseId]: {
        [lessonIndex]: "note content"
      }
    }
  }
  ```
- **Actions**:
  - `saveNote({ courseId, lessonIndex, content })`
  - `deleteNote({ courseId, lessonIndex })`
- **Selectors**:
  - `selectNoteByLesson(courseId, lessonIndex)`
- **Persistence**: localStorage (`lms_notes`)

---

## 🧩 Shared Components

### `src/components/common/ProtectedRoute.jsx`
**Purpose**: Role-based route protection
- Checks if user is authenticated
- Verifies user has required role
- Redirects to login if not authenticated
- **Props**: `allowedRoles: ['student', 'instructor', 'admin']`
- **Flow**: Route accessed → Check auth → Check role → Allow/Redirect

### `src/components/courses/CourseCard.jsx`
**Purpose**: Reusable course card component
- Displays course thumbnail, title, instructor, rating
- Shows price and enrollment count
- Click to view course details
- **Used by**: CourseListPage, StudentDashboard

---

## 🔧 Services & Utilities

### `src/services/authService.js`
**Purpose**: Authentication localStorage operations
- **Functions**:
  - `saveUser(user)` - Save to localStorage
  - `getUser()` - Retrieve from localStorage
  - `clearUser()` - Remove from localStorage
  - `isAuthenticated()` - Check if user exists
  - `getUserRole()` - Get current user role
- **Storage Key**: `lms_user`

---

## 🎨 Hooks

### `src/hooks/useInstructorCourses.js`
**Purpose**: Get courses for current instructor
- Filters `courseList` by instructor name
- Calculates statistics (total courses, students, revenue)
- **Returns**: 
  ```javascript
  {
    courses: [...],
    totalCourses,
    totalStudents,
    totalRevenue,
    averageRating
  }
  ```
- **Used by**: InstructorDashboard, InstructorStudents, ManageCourses

---

## 📊 Data & Assets

### `src/data/courses.json`
**Purpose**: Initial course data
- Pre-populated course catalog
- Used to initialize localStorage on first load
- Contains: title, description, instructor, category, level, price, syllabus, etc.

---

## 🔄 Complete User Flows

### **Student Journey**
```
1. Signup/Login → StudentDashboard
2. Browse Courses → CourseListPage (only approved courses)
3. View Course Details → CourseDetailPage
4. Enroll → enrollmentSlice + courseSlice updated
5. Watch Lessons → VideoPlayerPage
6. Mark Complete → progressSlice updated
7. Take Notes → NotesPage → notesSlice
8. Take Quiz → QuizPage → quizSlice
9. Get Certificate → CertificatePage (if passed)
```

### **Instructor Journey**
```
1. Login → InstructorDashboard
2. Create Course → CreateCourse (status: pending)
3. Wait for Admin Approval
4. View Students → InstructorStudents
5. Track Progress → StudentProgress
6. Create Quiz → CreateEditQuiz
7. Manage Courses → ManageCourses (edit/delete)
```

### **Admin Journey**
```
1. Login → AdminDashboard
2. Approve Courses → CourseManagement (pending → approved)
3. Manage Users → UserManagement (CRUD operations)
4. View Analytics → ReportsDashboard
5. Analyze Categories → CategoryManagement
```

---

## 🗄️ Data Flow Summary

```
User Action
    ↓
Component dispatches Redux action
    ↓
Reducer updates state
    ↓
State saved to localStorage (persistence)
    ↓
Component re-renders with new data
    ↓
UI updates
```

### **Example: Student Enrolls in Course**
```
1. CourseDetailPage: User clicks "Enroll"
2. Dispatch: enrollInCourse(courseId) + enrollStudent({...})
3. courseSlice: Add to enrolledCourses array
4. enrollmentSlice: Add enrollment record with studentId
5. localStorage: Update lms_enrolled_courses + lms_enrollments
6. StudentDashboard: Re-renders with new enrolled course
```

---

## 🔑 Key Features Implementation

### **User-Specific Enrollments**
- **Problem**: All users saw same enrolled courses
- **Solution**: `enrollmentSlice` stores `studentId` with each enrollment
- **Selectors**: Filter by current user's ID/email

### **Course Approval Workflow**
- **New courses**: `status: 'pending'`
- **Students**: Only see `status: 'approved'` courses
- **Admins**: Can approve/reject via CourseManagement
- **Selector**: `selectFilteredCourses` filters by status based on user role

### **Role-Based Access**
- **ProtectedRoute**: Checks `allowedRoles`
- **Layouts**: Different for each role
- **Data Filtering**: Selectors filter based on user role

---

## 📝 localStorage Keys Reference

| Key | Data | Managed By |
|-----|------|------------|
| `lms_user` | Current logged-in user | authService |
| `lms_all_users` | All platform users | userSlice |
| `lms_courses` | All courses | courseSlice |
| `lms_enrolled_courses` | Legacy enrollment IDs | courseSlice |
| `lms_enrollments` | User-specific enrollments | enrollmentSlice |
| `lms_lesson_progress` | Completed lessons | progressSlice |
| `lms_quizzes` | Quiz questions | quizSlice |
| `lms_quiz_results` | Quiz scores | quizSlice |
| `lms_notes` | Student notes | notesSlice |

---

This documentation provides a complete overview of your LMS project structure and data flow! 🎓
