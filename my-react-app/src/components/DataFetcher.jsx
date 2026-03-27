import { useEffect, useState } from 'react'

function DataFetcher() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')

        if (!response.ok) {
          throw new Error('Не вдалося завантажити дані')
        }

        const data = await response.json()
        setUsers(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  return (
    <div className="card">
      <h2>Data Fetcher</h2>
      <p className="description">
        Дані завантажуються з сервера за допомогою useEffect.
      </p>

      {loading && <p className="status">Завантаження...</p>}
      {error && <p className="status error">Помилка: {error}</p>}

      {!loading && !error && (
        <ul className="user-list">
          {users.map((user) => (
            <li key={user.id} className="user-item">
              <span className="user-name">{user.name}</span>
              <span className="user-email">{user.email}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default DataFetcher