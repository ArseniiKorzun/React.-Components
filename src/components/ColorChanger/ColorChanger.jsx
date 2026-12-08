import { useEffect, useState } from 'react'
import Button from '../Button/Button'

const INITIAL_COLOR = '#ffffff'
const COLORS = { Red: '#ff4d4d', Green: '#4dd66b', Blue: '#4d8dff' }

function ColorChanger() {
  const [color, setColor] = useState(INITIAL_COLOR)

  useEffect(() => {
    console.log('ColorChanger: змонтовано')
  }, [])

  useEffect(() => {
    console.log(`ColorChanger: новий колір ${color}`)
  }, [color])

  return (
    <div className="app">
      <div className="swatch" style={{ background: color }} />
      <div className="row">
        {Object.entries(COLORS).map(([name, value]) => (
          <Button key={name} text={name} onClick={() => setColor(value)} />
        ))}
        <Button text="Вихідний колір" onClick={() => setColor(INITIAL_COLOR)} />
      </div>
    </div>
  )
}

export default ColorChanger
