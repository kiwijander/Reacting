// GitHub status box
import { useState, useEffect } from 'react'

const API_URL = 'https://isitdownstatus.com/api/v1/status/github'

// Dot color
function dotClass(status) {
  if (status === 'operational') return 'github-status__dot--ok'
  if (status === 'loading' || status === 'unknown') return ''
  return 'github-status__dot--down'
}

function Githubstatus() {
  const [status, setStatus] = useState('loading')

  // Get the status when the page opens
  useEffect(() => {
    async function getStatus() {
      try {
        const response = await fetch(API_URL)
        const json = await response.json()
        setStatus(json.data.status || 'unknown')
      } catch {
        setStatus('unknown')
      }
    }

    getStatus()
  }, [])

  return (
    <div className="github-status" role="status">
      <span className={`github-status__dot ${dotClass(status)}`} />
      GitHub: {status.replace('_', ' ')}
    </div>
  )
}

export default Githubstatus