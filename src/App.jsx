import { useEffect, useState } from 'react'
import Counter from './components/Counter/Counter'
import Magic8Ball from './components/Magic8Ball/Magic8Ball'
import RgbMixer from './components/RgbMixer/RgbMixer'
import RegistrationForm from './components/RegistrationForm/RegistrationForm'
import ThemeSelector from './components/ThemeSelector/ThemeSelector'
import UserFilter from './components/UserFilter/UserFilter'
import ProductInfo from './components/ProductInfo/ProductInfo'
import GuessNumber from './components/GuessNumber/GuessNumber'
import ColorChanger from './components/ColorChanger/ColorChanger'
import Stopwatch from './components/Stopwatch/Stopwatch'
import Button from './components/Button/Button'

const products = ['Ноутбук', 'Смартфон', 'Планшет', 'Навушники']

function App() {
  const [theme, setTheme] = useState('light')
  const [product, setProduct] = useState(products[0])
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

      <h2>ДЗ: Класові компоненти. Задача 1 — товари</h2>
      <div className="row">
        {products.map((name) => (
          <Button key={name} text={name} onClick={() => setProduct(name)} />
        ))}
      </div>
      <ProductInfo name={product} />

      <h2>ДЗ: Класові компоненти. Задача 2 — Вгадай число</h2>
      <GuessNumber />

      <h2>ДЗ: Функціональні компоненти. Задача 1 — Зміна кольору фону</h2>
      <ColorChanger />

      <h2>ДЗ: Функціональні компоненти. Задача 2 — Секундомір</h2>
      <Stopwatch />
    </main>
  )
}

export default App
