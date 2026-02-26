import './App.css'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import BookingList from './pages/BookingList'
import BookingForm from './pages/BookingForm'
import BookingDetail from './pages/BookingDetail'
import RoomList from './pages/RoomList'
import RoomForm from './pages/RoomForm'
import RoomDetail from './pages/RoomDetail'

function App() {
  return (
    <Router>
      <div className="app">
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
            </ul>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<BookingList />} />
            <Route path="/rooms" element={<RoomList />} />
            <Route path="/rooms/new" element={<RoomForm />} />
            <Route path="/rooms/:id" element={<RoomDetail />} />
            <Route path="/booking/new" element={<BookingForm />} />
            <Route path="/booking/:id" element={<BookingDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
