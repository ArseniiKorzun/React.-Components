const themes = [
  { value: 'light', label: 'Світла' },
  { value: 'dark', label: 'Темна' },
]

function ThemeSelector({ theme, onChange }) {
  return (
    <div className="row">
      {themes.map((item) => (
        <label key={item.value}>
          <input
            type="radio"
            name="theme"
            value={item.value}
            checked={theme === item.value}
            onChange={(e) => onChange(e.target.value)}
          />
          {item.label}
        </label>
      ))}
    </div>
  )
}

export default ThemeSelector
