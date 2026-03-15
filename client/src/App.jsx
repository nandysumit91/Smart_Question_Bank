import React from 'react'
import { Routes, Route, useMatch } from 'react-router-dom'
import Home from './pages/teacher/Home'
import Dashboard from './pages/teacher/Dashboard'
import AddQuestion from './pages/teacher/AddQuestion'
import Myquestions from './pages/teacher/Myquestions'
import Admin from './pages/admin/Admin'
import GeneratePaper from './pages/admin/GeneratePaper'
import PapersList from './pages/admin/Questions'
import PreviewPaper from './pages/admin/PreviewPaper'
import Navbar from './Components/teacher/Navbar'
import RegisterRedirect from './pages/auth/RegisterRedirect'
import ProtectedRoute from './components/common/ProtectedRoute';
import RequestAccess from './pages/auth/RequestAccess';
import ModeratorDashboard from './pages/admin/ModeratorDashboard';
import AccessRequests from './components/admin/AccessRequests'
import Questions from './pages/admin/Questions'
const App = () => {
  const appStyle = {
    minHeight: '100vh',
    backgroundColor: '#E5E5E5',
    color: '#000000',
    fontFamily: 'sans-serif'
  }

  const isAdminRoute = useMatch('/admin/*')

  return (
    <div style={appStyle}>
      {!isAdminRoute && <Navbar />}

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/register/redirect' element={<RegisterRedirect />} />
        <Route path='/request-access' element={<RequestAccess />} />

        {/* ✅ Protected teacher routes */}
        <Route
          path='/dashboard'
          element={
            <ProtectedRoute allowedRoles={['teacher']}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/unauthorized" element={<h2>🚫 Unauthorized access</h2>} />

        <Route
          path='/add-question'
          element={
            <ProtectedRoute allowedRoles={['teacher']}>
              <AddQuestion />
            </ProtectedRoute>
          }
        />
        <Route
          path='/my-questions'
          element={
            <ProtectedRoute allowedRoles={['teacher']}>
              <Myquestions />
            </ProtectedRoute>
          }
        />

        {/* ✅ Protected moderator route */}
        <Route
          path='/moderator-dashboard'
          element={
            <ProtectedRoute allowedRoles={['moderator']}>
              <ModeratorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
  path="/access-requests"
  element={
    <ProtectedRoute allowedRoles={['moderator']}>
      <AccessRequests /> {/* This will show access request cards */}
    </ProtectedRoute>
  }
/>

        

        {/* Admin nested routes */}
        <Route path='/admin' element={<Admin />} >
          <Route path='admin' element={<Dashboard />} />
          <Route path='generate-paper' element={<GeneratePaper />} />
          <Route path='questions' element={<Questions />} />
          <Route path='preview-paper' element={<PreviewPaper />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App;
