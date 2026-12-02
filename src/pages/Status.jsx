// Status page
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Statusgame from '../components/Statusgame'

// Services to check
const SERVICES = ['github', 'discord', 'stripe', 'cloudflare', 'aws']
const API_URL = 'https://isitdownstatus.com/api/v1/status'

// Badge color
function badgeClass(status) {
  if (status === 'operational') return 'status-badge--ok'
  if (status === 'unknown') return ''
  return 'status-badge--down'
}

function Status() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [refreshCount, setRefreshCount] = useState(0)

  // Is the game dropdown open?
  const [showGame, setShowGame] = useState(false)

  // Is the user logged in?
  const loggedIn = localStorage.getItem('loggedIn') === 'true'

  // Get the status when the page opens and when refreshing
  useEffect(() => {
    async function getStatus() {
      setLoading(true)
      setError(false)

      const results = await Promise.all(
        SERVICES.map(async (slug) => {
          try {
            const response = await fetch(`${API_URL}/${slug}`)
            const json = await response.json()

            // The data is inside json.data
            const info = json.data
            return {
              slug,
              name: info.name,
              logo: info.logo_url,
              status: info.status || 'unknown',
              reports: info.report_count_24h,
              updatedAt: info.updated_at,
            }
          } catch {
            return { slug, name: slug, status: 'unknown' }
          }
        })
      )

      setServices(results)
      setError(results.every((service) => service.status === 'unknown'))
      setLoading(false)
    }

    getStatus()
  }, [refreshCount])

  return (
    <section className="section">
      <div className="container">
        <h1 className="section__title">Status</h1>
        <p className="section__lead">
          Is it up or down? Live status from isitdownstatus.com.
        </p>

        {/* Refresh button */}
        <button
          type="button"
          className="btn"
          onClick={() => setRefreshCount(refreshCount + 1)}
        >
          Refresh
        </button>

        {/* Game dropdown, only when logged in */}
        {loggedIn ? (
          <div className="game-toggle">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => setShowGame(!showGame)}
            >
              {showGame ? 'Close the game ▲' : 'Play the up or down game ▼'}
            </button>

            {showGame && !loading && !error && <Statusgame services={services} />}
          </div>
        ) : (
          <p className="status-message">
            <Link to="/login">Log in</Link> to play the up or down game.
          </p>
        )}

        {loading && <p className="status-message">Loading...</p>}

        {error && (
          <p className="status-message">
            Could not load the status. Try again in a moment.
          </p>
        )}

        {/* One card for each service, hidden while playing */}
        {!showGame && !loading && !error && (
          <div className="status-grid">
            {services.map((service) => (
              <article className="status-card" key={service.slug}>
                <div className="status-card__top">
                  {service.logo && (
                    <img className="status-card__logo" src={service.logo} alt="" />
                  )}
                  <h3 className="status-card__name">{service.name}</h3>
                </div>

                <span className={`status-badge ${badgeClass(service.status)}`}>
                  {service.status}
                </span>

                {service.reports !== undefined && (
                  <p className="status-card__time">
                    Reports in 24h: {service.reports}
                  </p>
                )}
                {service.updatedAt && (
                  <p className="status-card__time">
                    Updated {new Date(service.updatedAt).toLocaleString()}
                  </p>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Status