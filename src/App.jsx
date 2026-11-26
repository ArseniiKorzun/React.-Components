import { useEffect, useState } from 'react'
import Counter from './components/Counter/Counter'
import Magic8Ball from './components/Magic8Ball/Magic8Ball'
import RgbMixer from './components/RgbMixer/RgbMixer'
import RegistrationForm from './components/RegistrationForm/RegistrationForm'
import ThemeSelector from './components/ThemeSelector/ThemeSelector'
import UserFilter from './components/UserFilter/UserFilter'

function App() {
  const [theme, setTheme] = useState('light')
  useEffect(() => {
    document.body.dataset.theme = theme
  }, [theme])

  return (
    <main className="app">
      <h2>Лічильник</h2>
      <Counter start={5} />

      <h2>Magic 8 Ball</h2>
      <Magic8Ball />

      <h2>RGB</h2>
      <RgbMixer />

      <h2>Тема</h2>
      <ThemeSelector theme={theme} onChange={setTheme} />

      <h2>Користувачі старше за вказаний вік</h2>
      <UserFilter />

      <h2>Реєстрація</h2>
      <RegistrationForm />
    </main>
  )
}

export default App
