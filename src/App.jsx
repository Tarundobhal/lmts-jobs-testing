import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { Briefcase, BookOpen, Building2, LayoutDashboard, Menu, X, Sun, Moon } from 'lucide-react'

import Jobs from './pages/Jobs'
import Prep from './pages/Prep'
import CompanyInfo from './pages/CompanyInfo'

const Home = () => (
    <div className="p-8 home-container">
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Welcome to LMT JOBS</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Your ultimate platform for career growth and interview preparation.</p>

        <div className="home-stats-grid">
            <div className="stat-card glass-card">
                <Briefcase size={32} color="var(--primary)" />
                <div>
                    <h3 style={{ fontSize: '1.5rem' }}>500+</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Active Jobs</p>
                </div>
            </div>
            <div className="stat-card glass-card">
                <BookOpen size={32} color="var(--accent)" />
                <div>
                    <h3 style={{ fontSize: '1.5rem' }}>200+</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>DSA Problems</p>
                </div>
            </div>
            <div className="stat-card glass-card">
                <Building2 size={32} color="#ec4899" />
                <div>
                    <h3 style={{ fontSize: '1.5rem' }}>50+</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Companies</p>
                </div>
            </div>
        </div>

        <style>{`
      .home-stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 2rem;
        margin-top: 2rem;
      }
      .stat-card {
        padding: 2rem;
        display: flex;
        align-items: center;
        gap: 1.5rem;
        transition: transform 0.3s;
      }
      .stat-card:hover {
        transform: translateY(-5px);
      }
    `}</style>
    </div>
)

function App() {
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [theme, setTheme] = useState('dark')

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
    }, [theme])

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark')
    }

    return (
        <Router>
            <div className="app-container" style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
                <aside style={{
                    width: sidebarOpen ? '260px' : '80px',
                    background: 'var(--bg-card)',
                    borderRight: '1px solid var(--glass-border)',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '1.5rem 1rem',
                    position: 'relative',
                    zIndex: 10
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ background: 'var(--primary)', color: 'white', padding: '0.5rem', borderRadius: '8px', display: 'flex' }}>
                            <Briefcase size={24} />
                        </div>
                        {sidebarOpen && <span style={{ fontWeight: 'bold', fontSize: '1.4rem', letterSpacing: '-0.5px' }}>LMT JOBS</span>}
                    </div>

                    <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                        <Link to="/" className="nav-link"><LayoutDashboard size={20} /> {sidebarOpen && <span>Dashboard</span>}</Link>
                        <Link to="/jobs" className="nav-link"><Briefcase size={20} /> {sidebarOpen && <span>Job Portal</span>}</Link>
                        <Link to="/prep" className="nav-link"><BookOpen size={20} /> {sidebarOpen && <span>Preparation</span>}</Link>
                        <Link to="/companies" className="nav-link"><Building2 size={20} /> {sidebarOpen && <span>Companies</span>}</Link>
                    </nav>

                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        style={{ marginTop: 'auto', alignSelf: sidebarOpen ? 'flex-end' : 'center', padding: '0.5rem', borderRadius: '50%', background: 'var(--glass-border)', color: 'var(--text-main)', display: 'flex' }}
                    >
                        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </aside>

                <main style={{ flex: 1, overflowY: 'auto' }}>
                    <header style={{
                        height: '70px',
                        background: 'var(--header-bg)',
                        borderBottom: '1px solid var(--glass-border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0 2rem',
                        position: 'sticky',
                        top: 0,
                        zIndex: 5
                    }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 500 }}>{sidebarOpen ? 'Dashboard Overview' : 'LMT JOBS'}</h2>

                        <button
                            onClick={toggleTheme}
                            className="theme-toggle glass-card"
                            style={{ padding: '0.5rem', border: 'none', color: 'var(--text-main)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}
                        >
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                            <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                        </button>
                    </header>

                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/jobs" element={<Jobs />} />
                        <Route path="/prep" element={<Prep />} />
                        <Route path="/companies" element={<CompanyInfo />} />
                    </Routes>
                </main>
            </div>

            <style>{`
        .nav-link {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem 1rem;
          border-radius: 10px;
          transition: background 0.2s;
          color: var(--text-muted);
          text-decoration: none;
        }
        .nav-link:hover {
          background: var(--glass-border);
          color: var(--text-main);
        }
        .nav-link svg {
          min-width: 20px;
        }
        .theme-toggle:hover {
          background: var(--glass-border);
          transform: translateY(-2px);
        }
        .theme-toggle {
          transition: all 0.2s ease;
          cursor: pointer;
        }
      `}</style>
        </Router>
    )
}

export default App
