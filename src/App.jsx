import Counter from './components/Counter/Counter'
import Magic8Ball from './components/Magic8Ball/Magic8Ball'
import RgbMixer from './components/RgbMixer/RgbMixer'

function App() {
  return (
    <main className="app">
      <h2>Лічильник</h2>
      <Counter start={5} />

      <h2>Magic 8 Ball</h2>
      <Magic8Ball />

      <h2>RGB</h2>
      <RgbMixer />
    </main>
  )
}

export default App
