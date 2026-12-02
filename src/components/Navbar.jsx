// Top navbar
import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()
  const [loggedIn, setLoggedIn] = useState(false)

  // Check if the user is logged in every time the page changes
  useEffect(() => {
    setLoggedIn(localStorage.getItem('loggedIn') === 'true')
  }, [location])

  // Log out the user
  function handleLogout() {
    localStorage.removeItem('loggedIn')
    setLoggedIn(false)
  }

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="logo" to="/">
          <span className="logo__dot" aria-hidden="true" />
          Denis
        </Link>
        <nav aria-label="Main navigation">
          <ul className="nav">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/status">Status</Link></li>
            <li>
              {loggedIn ? (
                <Link to="/login" onClick={handleLogout}>Log out</Link>
              ) : (
                <Link to="/login">Login</Link>
              )}
            </li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar