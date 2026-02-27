import './App.css'
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import BookingList from './pages/BookingList'
import BookingForm from './pages/BookingForm'
import BookingDetail from './pages/BookingDetail'
import RoomList from './pages/RoomList'
import RoomForm from './pages/RoomForm'
import RoomDetail from './pages/RoomDetail'
import UserList from './pages/UserList'
import UserForm from './pages/UserForm'
import UserDetail from './pages/UserDetail'

function AppContent() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <div className="app">
      {isAuthenticated && (
        <nav className="navbar">
          <div className="nav-container">
            <h2 className="nav-logo">RoomHub</h2>
            <ul className="nav-menu">
              <li className="nav-item">
                <Link to="/" className="nav-link">
                  Daftar Peminjaman
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/rooms" className="nav-link">
                  Daftar Ruangan
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/booking/new" className="nav-link">
                  Form Peminjaman
                </Link>
              </li>
              {user?.role === 'Admin' && (
                <li className="nav-item">
                  <Link to="/users" className="nav-link">
                    Daftar Pengguna
                  </Link>
                </li>
              )}
            </ul>
            <div className="nav-user">
              <span className="user-info">
                {user?.fullName}
                <span className="user-role">{user?.role}</span>
              </span>
              <button onClick={logout} className="btn-logout">
                Logout
              </button>
            </div>
          </div>
        </nav>
      )}

      <main className={isAuthenticated ? 'main-content' : ''}>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={
            isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />
          } />
          <Route path="/register" element={
            isAuthenticated ? <Navigate to="/" replace /> : <RegisterPage />
          } />

          {/* Protected Routes - All Roles */}
          <Route path="/" element={
            <ProtectedRoute><BookingList /></ProtectedRoute>
          } />
          <Route path="/rooms" element={
            <ProtectedRoute><RoomList /></ProtectedRoute>
          } />
          <Route path="/booking/new" element={
            <ProtectedRoute><BookingForm /></ProtectedRoute>
          } />
          <Route path="/booking/:id" element={
            <ProtectedRoute><BookingDetail /></ProtectedRoute>
          } />
          <Route path="/rooms/:id" element={
            <ProtectedRoute><RoomDetail /></ProtectedRoute>
          } />

          {/* Admin-Only Routes */}
          <Route path="/rooms/new" element={
            <ProtectedRoute requiredRole="Admin"><RoomForm /></ProtectedRoute>
          } />
          <Route path="/users" element={
            <ProtectedRoute requiredRole="Admin"><UserList /></ProtectedRoute>
          } />
          <Route path="/users/new" element={
            <ProtectedRoute requiredRole="Admin"><UserForm /></ProtectedRoute>
          } />
          <Route path="/users/:id" element={
            <ProtectedRoute requiredRole="Admin"><UserDetail /></ProtectedRoute>
          } />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  )
}

export default App
