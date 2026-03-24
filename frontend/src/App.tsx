import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from '@/store/store'
import { lazy, Suspense } from 'react'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'

const Dashboard = lazy(() => import('@/features/dashboard/Dashboard').then(m => ({ default: m.Dashboard })))
const CourseCatalog = lazy(() => import('@/features/courses/CourseCatalog').then(m => ({ default: m.CourseCatalog })))
const Leaderboard = lazy(() => import('@/features/gamification/Leaderboard').then(m => ({ default: m.Leaderboard })))
const SocialFeed = lazy(() => import('@/features/social/SocialFeed').then(m => ({ default: m.SocialFeed })))
const Login = lazy(() => import('@/features/auth/Login').then(m => ({ default: m.Login })))
const Signup = lazy(() => import('@/features/auth/Signup').then(m => ({ default: m.Signup })))
const CourseDetails = lazy(() => import('@/features/courses/CourseDetails').then(m => ({ default: m.CourseDetails })))
const LessonPlayer = lazy(() => import('@/features/courses/LessonPlayer').then(m => ({ default: m.LessonPlayer })))
const Analytics = lazy(() => import('@/features/analytics/Analytics').then(m => ({ default: m.Analytics })))
const Compliance = lazy(() => import('@/features/compliance/Compliance').then(m => ({ default: m.Compliance })))
const AdminDashboard = lazy(() => import('@/features/admin/AdminDashboard').then(m => ({ default: m.AdminDashboard })))

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Suspense fallback={<div className="h-screen w-screen flex items-center justify-center text-gray-500">Loading...</div>}>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected Routes */}
            <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/courses" element={<ProtectedRoute><CourseCatalog /></ProtectedRoute>} />
            <Route path="/courses/:id" element={<ProtectedRoute><CourseDetails /></ProtectedRoute>} />
            <Route path="/courses/:courseId/lessons/:lessonId" element={<ProtectedRoute><LessonPlayer /></ProtectedRoute>} />
            <Route path="/leaderboard" element={<ProtectedRoute><Leaderboard /></ProtectedRoute>} />
            <Route path="/social" element={<ProtectedRoute><SocialFeed /></ProtectedRoute>} />
            <Route path="/compliance" element={<ProtectedRoute><Compliance /></ProtectedRoute>} />
            <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          </Routes>
        </Suspense>
      </Router>
    </Provider>
  )
}

export default App
