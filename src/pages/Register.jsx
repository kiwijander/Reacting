// Register page
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Register() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState([])
  const [success, setSuccess] = useState(false)

  // Runs when the form is sent
  function handleSubmit(event) {
    event.preventDefault()
    setSuccess(false)

    // Check the requirements
    const problems = []
    if (username.trim().length < 3) {
      problems.push('Username must be at least 3 characters.')
    }
    if (password.length < 8) {
      problems.push('Password must be at least 8 characters.')
    }
    if (!/[0-9]/.test(password)) {
      problems.push('Password must contain a number.')
    }
    if (!/[^A-Za-z0-9]/.test(password)) {
      problems.push('Password must contain a symbol.')
    }

    setErrors(problems)
    if (problems.length > 0) return

    // Save the login in localStorage
    localStorage.setItem('username', username.trim())
    localStorage.setItem('password', password)

    setUsername('')
    setPassword('')
    setSuccess(true)
  }

  return (
    <section className="section">
      <div className="container">
        <form className="auth" onSubmit={handleSubmit}>
          <h1 className="section__title">Register</h1>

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
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <p className="auth__hint">
            At least 8 characters, with a number and a symbol.
          </p>

          {/* Show what is wrong */}
          {errors.length > 0 && (
            <ul className="auth__errors">
              {errors.map((message) => (
                <li key={message}>{message}</li>
              ))}
            </ul>
          )}

          {success && (
            <p className="auth__success">
              Account created! <Link to="/login">Go to login</Link>
            </p>
          )}

          <button type="submit" className="btn">
            Register
          </button>

          <p className="auth__switch">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </form>
      </div>
    </section>
  )
}

export default Register