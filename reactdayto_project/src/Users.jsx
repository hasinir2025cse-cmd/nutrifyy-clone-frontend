import { useEffect, useState } from 'react'
import HoloCard from './components/HoloCard'
function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    fetch('https://dummyjson.com/users?limit=15')
      .then(res => {
        if (!res.ok) throw new Error('Request failed')
        return res.json()
      })
      .then(data => setUsers(data.users || []))
      .catch(() => setError('Unable to load users. Please check your internet connection.'))
      .finally(() => setLoading(false))
  }, [])
  return (
    <main className="page users-page">
      <h1>Users</h1>
      <p className="page-subtitle">First 15 users from DummyJSON</p>
      {loading && <p>Loading users...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <section className="users-grid">
          {users.map(user => <HoloCard key={user.id} user={user} />)}
        </section>
      )}
    </main>
  )
}
export default Users
