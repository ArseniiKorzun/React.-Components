import { useEffect, useState } from 'react'
import Button from '../Button/Button'

function Stopwatch() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [running])

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
  const ss = String(seconds % 60).padStart(2, '0')

  return (
    <div className="app">
      <Button text="Show/Hide" onClick={() => setVisible((v) => !v)} />
      {visible && (
        <>
          <p>{mm}:{ss}</p>
          <div className="row">
            <Button text="Start" onClick={() => setRunning(true)} />
            <Button text="Pause" onClick={() => setRunning(false)} />
            <Button text="Reset" onClick={() => { setRunning(false); setSeconds(0) }} />
          </div>
        </>
      )}
    </div>
  )
}

export default Stopwatch
