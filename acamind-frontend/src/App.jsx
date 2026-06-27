import Loader from '@/components/common/Loader';
import ProtectedRoute from '@/components/layout/ProtectedRoute';
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

const Login = lazy(() => import('@/pages/auth/Login'));
const Register = lazy(() => import('@/pages/auth/Register'));
const ForgotPassword = lazy(() => import('@/pages/auth/ForgotPassword'));
const ResetPassword = lazy(() => import('@/pages/auth/ResetPassword'));
const StudentDashboard = lazy(() => import('@/pages/student/Dashboard'));
const StudentSubjects = lazy(() => import('@/pages/student/Subjects'));
const StudentLessons = lazy(() => import('@/pages/student/Lessons'));
const StudentQuizzes = lazy(() => import('@/pages/student/Quizzes'));
const StudentQuizTake = lazy(() => import('@/pages/student/QuizTake'));
const StudentResults = lazy(() => import('@/pages/student/Results'));
const StudentStudyPlan = lazy(() => import('@/pages/student/StudyPlan'));
const StudentGCE = lazy(() => import('@/pages/student/GCE_Simulator'));
const StudentAnalytics = lazy(() => import('@/pages/student/Analytics'));
const StudentProfile = lazy(() => import('@/pages/student/Profile'));
const AdminDashboard = lazy(() => import('@/pages/admin/Dashboard'));
const AdminStudents = lazy(() => import('@/pages/admin/Students'));
const AdminSubjects = lazy(() => import('@/pages/admin/Subjects'));
const AdminLessons = lazy(() => import('@/pages/admin/Lessons'));
const AdminQuizzes = lazy(() => import('@/pages/admin/Quizzes'));
const AdminGCEContent = lazy(() => import('@/pages/admin/GCEContent'));
const AdminReports = lazy(() => import('@/pages/admin/Reports'));
const AdminSettings = lazy(() => import('@/pages/admin/Settings'));

const PageLoader = () => (
  <Loader fullScreen size="xl" text="Loading application..." />
);

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              
              {/* Student Routes */}
              <Route path="/dashboard" element={
                <ProtectedRoute requiredRole="student">
                  <StudentDashboard />
                </ProtectedRoute>
              } />
              <Route path="/subjects" element={
                <ProtectedRoute requiredRole="student">
                  <StudentSubjects />
                </ProtectedRoute>
              } />
              <Route path="/lessons/:subjectId" element={
                <ProtectedRoute requiredRole="student">
                  <StudentLessons />
                </ProtectedRoute>
              } />
              <Route path="/quizzes" element={
                <ProtectedRoute requiredRole="student">
                  <StudentQuizzes />
                </ProtectedRoute>
              } />
              <Route path="/quizzes/:quizId" element={
                <ProtectedRoute requiredRole="student">
                  <StudentQuizTake />
                </ProtectedRoute>
              } />
              <Route path="/results" element={
                <ProtectedRoute requiredRole="student">
                  <StudentResults />
                </ProtectedRoute>
              } />
              <Route path="/study-plan" element={
                <ProtectedRoute requiredRole="student">
                  <StudentStudyPlan />
                </ProtectedRoute>
              } />
              <Route path="/gce-simulator" element={
                <ProtectedRoute requiredRole="student">
                  <StudentGCE />
                </ProtectedRoute>
              } />
              <Route path="/analytics" element={
                <ProtectedRoute requiredRole="student">
                  <StudentAnalytics />
                </ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute requiredRole="student">
                  <StudentProfile />
                </ProtectedRoute>
              } />
              
              {/* Admin Routes */}
              <Route path="/admin/dashboard" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin/students" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminStudents />
                </ProtectedRoute>
              } />
              <Route path="/admin/subjects" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminSubjects />
                </ProtectedRoute>
              } />
              <Route path="/admin/lessons" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminLessons />
                </ProtectedRoute>
              } />
              <Route path="/admin/quizzes" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminQuizzes />
                </ProtectedRoute>
              } />
              <Route path="/admin/gce-content" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminGCEContent />
                </ProtectedRoute>
              } />
              <Route path="/admin/reports" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminReports />
                </ProtectedRoute>
              } />
              <Route path="/admin/settings" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminSettings />
                </ProtectedRoute>
              } />
              
              <Route path="/" element={<Navigate to="/login" replace />} />
            </Routes>
          </Suspense>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;