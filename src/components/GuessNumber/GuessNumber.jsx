import { Component } from 'react'
import Button from '../Button/Button'

const randomNumber = () => Math.floor(Math.random() * 10) + 1

class GuessNumber extends Component {
  state = { target: null, guess: '', message: '', attempts: 0, visible: true }

  componentDidMount() {
    console.log('GuessNumber: змонтовано')
    this.newGame()
  }

  componentDidUpdate(_, prevState) {
    if (prevState.attempts !== this.state.attempts) {
      console.log(`GuessNumber: оновлено, спроб ${this.state.attempts}`)
    }
  }

  componentWillUnmount() {
    console.log('GuessNumber: розмонтовано')
  }

  newGame = () => {
    this.setState({ target: randomNumber(), guess: '', message: '', attempts: 0 })
  }

  check = () => {
    const { target, guess, attempts } = this.state
    const value = Number(guess)
    if (!guess || value < 1 || value > 10) {
      this.setState({ message: 'Введіть число від 1 до 10' })
      return
    }
    const message = value === target ? 'Ви вгадали!' : value < target ? 'Більше' : 'Менше'
    this.setState({ message, attempts: attempts + 1 })
  }

  render() {
    const { guess, message, attempts, visible } = this.state
    return (
      <div className="app">
        <Button text="Show/Hide" onClick={() => this.setState((prev) => ({ visible: !prev.visible }))} />
        {visible && (
          <>
            <p>Спроб: {attempts}</p>
            <input type="number" min="1" max="10" value={guess} onChange={(e) => this.setState({ guess: e.target.value })} />
            <div className="row">
              <Button text="Перевірити" onClick={this.check} />
              <Button text="Нова гра" onClick={this.newGame} />
            </div>
            <p>{message}</p>
          </>
        )}
      </div>
    )
  }
}

export default GuessNumber
