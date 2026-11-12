import { useState } from 'react'
import Button from '../Button/Button'

const answers = [
  'Безсумнівно',
  'Однозначно так',
  'Без сумніву',
  'Так, напевно',
  'Можеш на це розраховувати',
  'Наскільки я бачу, так',
  'Найімовірніше',
  'Перспективи хороші',
  'Так',
  'Знаки вказують на «так»',
  'Відповідь неясна, спитай ще раз',
  'Спитай пізніше',
  'Краще поки не казати',
  'Зараз не можу передбачити',
  'Зосередься і спитай ще раз',
  'Не розраховуй на це',
  'Моя відповідь — ні',
  'Мої джерела кажуть «ні»',
  'Перспективи не дуже добрі',
  'Дуже сумнівно',
]

function Magic8Ball() {
  const [answer, setAnswer] = useState('Задай питання і натисни кнопку')
  const ask = () => setAnswer(answers[Math.floor(Math.random() * answers.length)])

  return (
    <div className="app">
      <p>{answer}</p>
      <Button text="Спитати" onClick={ask} />
    </div>
  )
}

export default Magic8Ball
