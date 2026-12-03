import { useEffect, useState } from 'react'
import Login from './pages/login'
import Signup from './pages/signup'
import Modules from './pages/Modules'
import { modules } from './data/modules'
import { Link, navigate, usePath } from './router'

function App() {
  const [page, setPage] = useState('login') // login / signup (before login)
  const [user, setUser] = useState({username: 'tester', role: 'learner'})
  const [completed, setCompleted] = useState([]) // completed lesson ids
  const path = usePath()

  // Once logged in, any address that isn't /modules/... goes to the first module
  useEffect(() => {
    if (user && !path.startsWith('/modules/')) {
      navigate(`/modules/${modules[0].id}`)
    }
  }, [user, path])

  function toggleComplete(id) {
    setCompleted((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  if (!user) {
    return page === 'login' ? (
      <Login onGoSignup={() => setPage('signup')} onLoginSuccess={setUser} />
    ) : (
      <Signup onGoLogin={() => setPage('login')} />
    )
  }

  const currentModuleId = path.split('/')[2]

  return (
    <>
      {/* PLACEHOLDER: replace this bar with the real navigation / Home page.
          Each link below goes to that module's own page. */}
      <div style={{ padding: '12px 24px', background: '#0c1a2e', color: '#aab4c4', fontSize: 13, display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <span>Navigation placeholder:</span>
        {modules.map((m, i) => (
          <Link
            key={m.id}
            to={`/modules/${m.id}`}
            style={{
              padding: '4px 12px', borderRadius: 6, textDecoration: 'none',
              background: m.id === currentModuleId ? '#fff' : '#1a2a42',
              color: m.id === currentModuleId ? '#0c1a2e' : '#d5dbe6',
            }}
          >
            {i + 1}. {m.title}
          </Link>
        ))}
      </div>

      {path.startsWith('/modules/') && (
        <Modules completed={completed} onToggleComplete={toggleComplete} />
      )}
    </>
  )
}

export default App
