import { useState } from 'react'

function RgbMixer() {
  const [rgb, setRgb] = useState({ r: 128, g: 128, b: 128 })
  const color = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`
  const change = (channel) => (e) => setRgb((prev) => ({ ...prev, [channel]: Number(e.target.value) }))

  return (
    <div className="app">
      <div className="swatch" style={{ background: color }} />
      {['r', 'g', 'b'].map((channel) => (
        <label key={channel} className="slider">
          {channel.toUpperCase()}
          <input type="range" min="0" max="255" value={rgb[channel]} onChange={change(channel)} />
          <span>{rgb[channel]}</span>
        </label>
      ))}
      <p>{color}</p>
    </div>
  )
}

export default RgbMixer
