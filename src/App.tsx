import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import Login from './pages/Login'
import NotFound from './pages/NotFound'

const Achievements = lazy(() => import('./pages/Achievements'))
const Profile = lazy(() => import('./pages/Profile'))
const ParentConfig = lazy(() => import('./pages/ParentConfig'))
const ReviewHistory = lazy(() => import('./pages/ReviewHistory'))

function PageLoader() {
  return (
    <div className="min-h-screen bg-[#FFE066] flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-[4px] border-[#2C3E50] border-t-transparent" />
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/parent-config" element={<ParentConfig />} />
        <Route path="/history" element={<ReviewHistory />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}
