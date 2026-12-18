
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import StudentDashboard from './pages/StudentDashboard'
import MyCourses from './pages/MyCourses'
import Announcements from './pages/Announcements'
import ServiceRequests from './pages/ServiceRequests'
import Complaints from './pages/Complaints'
import Notifications from './pages/Notifications'
import ManageRequests from './pages/ManageRequests'
import ManageAnnouncements from './pages/ManageAnnouncements'
import ManageStudents from './pages/ManageStudents'
import ManageCourses from './pages/ManageCourses'
import ManageEnrollments from './pages/ManageEnrollments'
import StudentForm from './pages/StudentForm'
import StudentProfile from './pages/StudentProfile'
import StudentDetails from './pages/StudentDetails'
import Settings from './pages/Settings'

import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRole="Admin">
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin Student Management */}
        <Route
          path="/students"
          element={
            <ProtectedRoute allowedRole="Admin">
              <ManageStudents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/students/add"
          element={
            <ProtectedRoute allowedRole="Admin">
              <StudentForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/students/edit/:id"
          element={
            <ProtectedRoute allowedRole="Admin">
              <StudentForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/students/:id"
          element={
            <ProtectedRoute allowedRole="Admin">
              <StudentDetails />
            </ProtectedRoute>
          }
        />

        {/* Admin Course Management */}
        <Route
          path="/manage-courses"
          element={
            <ProtectedRoute allowedRole="Admin">
              <ManageCourses />
            </ProtectedRoute>
          }
        />

        {/* Admin Enrollment Management */}
        <Route
          path="/manage-enrollments"
          element={
            <ProtectedRoute allowedRole="Admin">
              <ManageEnrollments />
            </ProtectedRoute>
          }
        />

        {/* Admin Announcements */}
        <Route
          path="/announcements/manage"
          element={
            <ProtectedRoute allowedRole="Admin">
              <ManageAnnouncements />
            </ProtectedRoute>
          }
        />

        {/* Admin Service Requests */}
        <Route
          path="/requests/manage"
          element={
            <ProtectedRoute allowedRole="Admin">
              <ManageRequests />
            </ProtectedRoute>
          }
        />

        {/* Admin Settings */}
        <Route
          path="/settings"
          element={
            <ProtectedRoute allowedRole="Admin">
              <Settings />
            </ProtectedRoute>
          }
        />

        {/* Student Dashboard */}
        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute allowedRole="Student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        {/* Student Courses */}
        <Route
          path="/my-courses"
          element={
            <ProtectedRoute allowedRole="Student">
              <MyCourses />
            </ProtectedRoute>
          }
        />

        {/* Student Announcements */}
        <Route
          path="/announcements"
          element={
            <ProtectedRoute allowedRole="Student">
              <Announcements />
            </ProtectedRoute>
          }
        />

        {/* Student Service Requests */}
        <Route
          path="/requests"
          element={
            <ProtectedRoute allowedRole="Student">
              <ServiceRequests />
            </ProtectedRoute>
          }
        />

        {/* Student Complaints */}
        <Route
          path="/complaints"
          element={
            <ProtectedRoute allowedRole="Student">
              <Complaints />
            </ProtectedRoute>
          }
        />

        {/* Student Notifications */}
        <Route
          path="/notifications"
          element={
            <ProtectedRoute allowedRole="Student">
              <Notifications />
            </ProtectedRoute>
          }
        />

        {/* Student Profile */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute allowedRole="Student">
              <StudentProfile />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App
