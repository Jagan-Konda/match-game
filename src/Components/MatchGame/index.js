import './index.css'
import {Component} from 'react'
import Navbar from '../Navbar'
import TabItem from '../TabItem'
import ImageItem from '../ImageItem'

class MatchGame extends Component {
  state = {
    isGameActive: true,
    score: 0,
    timer: 60,
    currentImageIndex: 0,
    activeTab: 'FRUIT',
  }

  componentDidMount() {
    this.timerId = setInterval(this.tick, 1000)
  }

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  tick = () => {
    const {timer, isGameActive} = this.state
    if (timer === 0 && isGameActive) {
      this.gameOver()
    } else {
      this.setState(prevState => ({timer: prevState.timer - 1}))
    }
  }

  onTabChange = id => {
    this.setState({activeTab: id})
  }

  generateNewImage = () => {
    const {imagesList} = this.props
    const newIndex = Math.floor(Math.random() * imagesList.length)
    this.setState({currentImageIndex: newIndex})
  }

  onImage = id => {
    const {currentImageIndex} = this.state
    const {imagesList} = this.props
    if (id === imagesList[currentImageIndex].id) {
      this.setState(prevState => ({score: prevState.score + 1}))
      this.generateNewImage()
    } else {
      this.gameOver()
    }
  }

  gameOver = () => {
    clearInterval(this.timerId)
    this.setState({isGameActive: false})
  }

  onPlayAgain = () => {
    this.setState({
      isGameActive: true,
      score: 0,
      timer: 60,
      currentImageIndex: 0,
      activeTab: 'FRUIT',
    })

    this.timerId = setInterval(this.tick, 1000)
  }

  renderGame = () => {
    const {tabsList, imagesList} = this.props
    const {activeTab, currentImageIndex} = this.state

    const resultList = imagesList.filter(
      eachImg => eachImg.category === activeTab,
    )

    return (
      <>
        <img
          src={imagesList[currentImageIndex].imageUrl}
          alt="match"
          className="match-image"
        />
        <ul className="lists-container">
          {tabsList.map(eachTab => (
            <TabItem
              key={eachTab.tabId}
              tabObject={eachTab}
              activeTab={activeTab}
              onTabChange={this.onTabChange}
            />
          ))}
        </ul>
        <ul className="lists-container">
          {resultList.map(eachImg => (
            <ImageItem
              onImage={this.onImage}
              imageObject={eachImg}
              key={eachImg.id}
            />
          ))}
        </ul>
      </>
    )
  }

  renderScoreCard = () => {
    const {score} = this.state
    return (
      <div className="score-card-bg-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/match-game-trophy.png"
          alt="trophy"
          className="trophy-image"
        />
        <p className="score-text">YOUR SCORE</p>
        <p className="score">{score}</p>
        <button
          type="button"
          className="play-again-button"
          onClick={this.onPlayAgain}
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/match-game-play-again-img.png"
            alt="reset"
            className="reset-image"
          />
          PLAY AGAIN
        </button>
      </div>
    )
  }

  render() {
    const {isGameActive, score, timer} = this.state

    return (
      <div className="bg-container">
        <Navbar score={score} timer={timer} />
        <div className="responsive-container">
          {isGameActive ? this.renderGame() : this.renderScoreCard()}
        </div>
      </div>
    )
  }
}
export default MatchGame
