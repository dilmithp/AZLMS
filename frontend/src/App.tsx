import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from '@/store/store'
import { Dashboard } from '@/features/dashboard/Dashboard'
import { CourseCatalog } from '@/features/courses/CourseCatalog'
import { Leaderboard } from '@/features/gamification/Leaderboard'
import { SocialFeed } from '@/features/social/SocialFeed'
import { Login } from '@/features/auth/Login'
import { Signup } from '@/features/auth/Signup'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'

import { CourseDetails } from '@/features/courses/CourseDetails'
import { LessonPlayer } from '@/features/courses/LessonPlayer'

import { Analytics } from '@/features/analytics/Analytics'
import { Compliance } from '@/features/compliance/Compliance'
import { AdminDashboard } from '@/features/admin/AdminDashboard'

function App() {
  return (
    <Provider store={store}>
      <Router>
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
      </Router>
    </Provider>
  )
}

export default App
