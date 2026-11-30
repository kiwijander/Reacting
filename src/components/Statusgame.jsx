// Up or down game
import { useState } from 'react'

function Statusgame({ services }) {
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [played, setPlayed] = useState(0)

  // Empty until the user guesses
  const [guess, setGuess] = useState(null)

  // Skip services without a status
  const playable = services.filter((service) => service.status !== 'unknown')
  if (playable.length === 0) return null

  const current = playable[round % playable.length]
  const isUp = current.status === 'operational'
  const isCorrect = (guess === 'up') === isUp

  function handleGuess(choice) {
    setGuess(choice)
    setPlayed(played + 1)
    if ((choice === 'up') === isUp) setScore(score + 1)
  }

  function nextRound() {
    setGuess(null)
    setRound(round + 1)
  }

  return (
    <div className="game">
      <h2 className="game__title">Up or down?</h2>
      <p className="game__score">
        Score: {score} / {played}
      </p>

      <p className="game__question">
        Is <strong className="game__name">{current.name}</strong> up right now?
      </p>

      {guess === null ? (
        <div className="game__buttons">
          <button type="button" className="btn" onClick={() => handleGuess('up')}>
            Up
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => handleGuess('down')}
          >
            Down
          </button>
        </div>
      ) : (
        <div className="game__buttons">
          <p
            className={
              isCorrect
                ? 'game__result game__result--right'
                : 'game__result game__result--wrong'
            }
          >
            {isCorrect ? 'Correct!' : 'Wrong!'}{' '}
            <span className="game__name">{current.name}</span> is {current.status}.
          </p>
          <button type="button" className="btn" onClick={nextRound}>
            Next
          </button>
        </div>
      )}
    </div>
  )
}

export default Statusgame