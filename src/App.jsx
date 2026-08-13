import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import Auth from './pages/auth'
import Report from './pages/report'
import Browse from './pages/Browse'

function App() {
  const [session, setSession] = useState(null)
  const [page, setPage] = useState('browse')

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session)
      }
    )

    return () => listener.subscription.unsubscribe()
  }, [])

  if (!session) {
    return <Auth />
  }

  return (
    <div>
      <div className="bg-purple-700 text-white p-3 flex justify-between items-center px-6">
        <span className="font-bold">Findora</span>
        <div className="flex gap-4 items-center">
          <button
            onClick={() => setPage('browse')}
            className={page === 'browse' ? 'underline font-semibold' : ''}
          >
            Browse
          </button>
          <button
            onClick={() => setPage('report')}
            className={page === 'report' ? 'underline font-semibold' : ''}
          >
            Report
          </button>
          <button onClick={() => supabase.auth.signOut()} className="text-sm underline">
            Logout
          </button>
        </div>
      </div>

      {page === 'report' ? <Report user={session.user} /> : <Browse />}
    </div>
  )
}

export default App