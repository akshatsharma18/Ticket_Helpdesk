import { useState } from 'react'
import './Login.css'

function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const validCredentials = {
    demo: 'demo123',
    admin: 'admin123',
    support: 'support123',
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Simulate API delay
    setTimeout(() => {
      if (validCredentials[username] && validCredentials[username] === password) {
        onLogin(username)
      } else {
        setError('Invalid username or password')
      }
      setIsLoading(false)
    }, 400)
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <div className="login-logo">Capacity</div>
          <h1>Helpdesk</h1>
          <p>Support Management Platform</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={isLoading}
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
              autoComplete="current-password"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-button" disabled={isLoading}>
            {isLoading ? 'Logging in...' : 'Sign In'}
          </button>
        </form>

        <div className="login-footer">
          <p className="demo-credentials">
            <strong>Demo Credentials:</strong>
          </p>
          <ul>
            <li>Username: <code>demo</code> | Password: <code>demo123</code></li>
            <li>Username: <code>admin</code> | Password: <code>admin123</code></li>
            <li>Username: <code>support</code> | Password: <code>support123</code></li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Login
