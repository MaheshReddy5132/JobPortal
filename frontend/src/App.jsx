import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Jobs from './pages/Jobs.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import './styles.css'

function App() {
  return (
    <div className="app-shell">
      <header className="navbar">
        <div className="brand">
          <span className="brand-mark">JP</span>
          <span className="brand-name">JobPortal</span>
        </div>
        <nav className="nav-menu">
          <Link to="/">Home</Link>
          <Link to="/jobs">Jobs</Link>
          <Link to="/">Companies</Link>
          <Link to="/login">Login</Link>
          <Link to="/register" className="button-link">
            Register
          </Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
