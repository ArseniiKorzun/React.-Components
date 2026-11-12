import { useState } from 'react'
import Button from '../Button/Button'

function Counter({ start = 0 }) {
  const [value, setValue] = useState(start)
  const change = (delta) => () => setValue((prev) => prev + delta)

  return (
    <div className="app">
      <p>{value}</p>
      <div className="row">
        <Button text="+10" onClick={change(10)} />
        <Button text="-100" onClick={change(-100)} />
        <Button text="+25" onClick={change(25)} />
      </div>
    </div>
  )
}

export default Counter
