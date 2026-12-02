// Login page
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  // Runs when the form is sent
  function handleSubmit(event) {
    event.preventDefault()

    // Get the saved login from localStorage
    const savedUsername = localStorage.getItem('username')
    const savedPassword = localStorage.getItem('password')

    if (savedUsername === null) {
      setError('No account found. Register first.')
    } else if (username.trim().toLowerCase() === savedUsername.toLowerCase() && password === savedPassword) {
      // Correct login, go to the game
      localStorage.setItem('loggedIn', 'true')
      navigate('/status')
    } else {
      setError('Wrong username or password.')
    }
  }

  return (
    <section className="section">
      <div className="container">
        <form className="auth" onSubmit={handleSubmit}>
          <h1 className="section__title">Login</h1>

          <label className="auth__label" htmlFor="username">
            Username
          </label>
          <input
            id="username"
            className="auth__input"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />

          <label className="auth__label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            className="auth__input"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          {error && <p className="auth__error">{error}</p>}

          <button type="submit" className="btn">
            Log in
          </button>

          <p className="auth__switch">
            No account yet? <Link to="/register">Register</Link>
          </p>
        </form>
      </div>
    </section>
  )
}

export default Login