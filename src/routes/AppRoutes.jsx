import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import AuthLayout from '../layouts/AuthLayout';
import StudentLayout from '../layouts/StudentLayout';
import InstructorLayout from '../layouts/InstructorLayout';
import AdminLayout from '../layouts/AdminLayout';

import Login from '../pages/auth/Login';
import Signup from '../pages/auth/Signup';

import StudentDashboard from '../pages/student/StudentDashboard';
import CourseListPage from '../pages/student/CourseListPage';
import CourseDetailPage from '../pages/student/CourseDetailPage';
import VideoPlayerPage from '../pages/student/VideoPlayerPage';
import NotesPage from '../pages/student/NotesPage';
import QuizPage from '../pages/student/QuizPage';
import CertificatePage from '../pages/student/CertificatePage';

import InstructorDashboard from '../pages/instructor/InstructorDashboard';
import InstructorStudents from '../pages/instructor/InstructorStudents';
import ManageCourses from '../pages/instructor/ManageCourses';
import CreateCourse from '../pages/instructor/CreateCourse';
import EditCourse from '../pages/instructor/EditCourse';
import StudentProgress from '../pages/instructor/StudentProgress';
import ManageQuizzes from '../pages/instructor/ManageQuizzes';
import CreateEditQuiz from '../pages/instructor/CreateEditQuiz';

import AdminDashboard from '../pages/admin/AdminDashboard';
import UserManagement from '../pages/admin/UserManagement';
import CourseManagement from '../pages/admin/CourseManagement';
import CategoryManagement from '../pages/admin/CategoryManagement';
import ReportsDashboard from '../pages/admin/ReportsDashboard';

import ProtectedRoute from '../components/common/ProtectedRoute';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>

        <Route
          element={
            <ProtectedRoute allowedRoles={['student']}>
              <StudentLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/courses" element={<CourseListPage />} />
          <Route path="/student/courses/:courseId" element={<CourseDetailPage />} />
          <Route path="/student/learning/:courseId" element={<VideoPlayerPage />} />
          <Route path="/student/notes/:courseId/:lessonIndex" element={<NotesPage />} />
          <Route path="/student/quiz/:courseId" element={<QuizPage />} />
          <Route path="/student/certificate/:courseId" element={<CertificatePage />} />
        </Route>

        <Route
          element={
            <ProtectedRoute allowedRoles={['instructor']}>
              <InstructorLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/instructor/dashboard" element={<InstructorDashboard />} />
          <Route path="/instructor/students" element={<InstructorStudents />} />
          <Route path="/instructor/manage-courses" element={<ManageCourses />} />
          <Route path="/instructor/create-course" element={<CreateCourse />} />
          <Route path="/instructor/edit-course/:courseId" element={<EditCourse />} />
          <Route path="/instructor/student-progress" element={<StudentProgress />} />
          <Route path="/instructor/manage-quizzes" element={<ManageQuizzes />} />
          <Route path="/instructor/create-quiz/:courseId" element={<CreateEditQuiz />} />
          <Route path="/instructor/edit-quiz/:courseId" element={<CreateEditQuiz />} />
        </Route>

        <Route
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/admin/courses" element={<CourseManagement />} />
          <Route path="/admin/categories" element={<CategoryManagement />} />
          <Route path="/admin/reports" element={<ReportsDashboard />} />
        </Route>

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
