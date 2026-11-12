import './Button.css'

function Button({ text, onClick, disabled = false, type = 'button' }) {
  return (
    <button type={type} className="button" onClick={onClick} disabled={disabled}>
      {text}
    </button>
  )
}

export default Button
