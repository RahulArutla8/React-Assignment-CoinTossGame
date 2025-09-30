import {Component} from 'react'
import './index.css'

class CoinToss extends Component {
  state = {
    heads: 0,
    tails: 0,
    imgSrc: 'https://assets.ccbp.in/frontend/react-js/heads-img.png',
  }

  onClickTossCoin = () => {
    const tossResult = Math.floor(Math.random() * 2)

    if (tossResult === 0) {
      const tossImage = 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
      const {heads} = this.state
      this.setState({heads: heads + 1, imgSrc: tossImage})
    } else {
      const tossImage = 'https://assets.ccbp.in/frontend/react-js/tails-img.png'
      const {tails} = this.state
      this.setState({tails: tails + 1, imgSrc: tossImage})
    }
  }

  render() {
    const {imgSrc, heads, tails} = this.state
    const total = heads + tails
    return (
      <div className="bg-conatiner">
        <div className="game-card">
          <h1 className="heading">Coin Toss Game</h1>
          <p className="tag">Heads (or) Tails</p>
          <div className="img-container">
            <img src={imgSrc} alt="toss result" className="image" />
            <button
              className="button"
              type="button"
              onClick={this.onClickTossCoin}
            >
              Toss Coin
            </button>
          </div>
          <div className="result-container">
            <p>Total: {total}</p>
            <p>Heads: {heads}</p>
            <p>Tails: {tails}</p>
          </div>
        </div>
      </div>
    )
  }
}

export default CoinToss
