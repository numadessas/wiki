import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Sidebar from './Sidebar.jsx'
import BlobBackground from './BlobBackground.jsx'

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)
  const location = useLocation()

  // Detect desktop
  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  // Close sidebar on navigation
  useEffect(() => {
    setSidebarOpen(false)
  }, [location.pathname])

  // Keyboard shortcut for search
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        document.dispatchEvent(new CustomEvent('open-search'))
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  const isWikiPage = location.pathname.startsWith('/wiki')

  return (
    <div
      className="grain"
      style={{ minHeight: '100vh' }}
    >
      <BlobBackground />
      <Header onMenuClick={() => setSidebarOpen(o => !o)} />

      <div
        className="app-shell"
        style={{
          display: 'flex',
          paddingTop: 'var(--header-height)',
        }}
      >
        {/* Sidebar — fixed on wiki pages, drawer-only on the home page */}
        <Sidebar
          isOpen={sidebarOpen}
          persistent={isWikiPage}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main content — only push right on desktop */}
        <main
          style={{
            flex: 1,
            minWidth: 0,
            marginLeft: isWikiPage && isDesktop ? 'var(--sidebar-width)' : 0,
            transition: 'margin-left 0.3s ease',
            width: '100%',
            overflowX: 'hidden',
          }}
        >
          {children}
        </main>
      </div>
    </div>
  )
}
