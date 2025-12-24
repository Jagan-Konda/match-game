import './index.css'

const Navbar = props => {
  const {timer, score} = props

  return (
    <nav className="nav-bg-container">
      <ul className="nav-container">
        <li>
          <img
            src="https://assets.ccbp.in/frontend/react-js/match-game-website-logo.png"
            alt="website logo"
            className="website-logo"
          />
        </li>
        <li>
          <div className="nav-text-container">
            <p className="nav-description">
              Score: <span>{score}</span>
            </p>

            <div className="timer-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/match-game-timer-img.png"
                alt="timer"
                className="timer-img"
              />
              <p className="timer">{timer} sec</p>
            </div>
          </div>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
