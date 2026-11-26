import { useState } from 'react'
import Button from '../Button/Button'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function RegistrationForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  const change = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = "Введіть ім'я та прізвище"
    if (!form.email.trim()) next.email = 'Введіть email'
    else if (!emailPattern.test(form.email.trim())) next.email = 'Некоректний email'
    setErrors(next)
    setSubmitted(Object.keys(next).length ? null : form)
  }

  return (
    <form className="app" onSubmit={submit} noValidate>
      <label>
        Ім'я та прізвище
        <input type="text" name="name" value={form.name} onChange={change} />
      </label>
      {errors.name && <p className="error">{errors.name}</p>}

      <label>
        Email
        <input type="email" name="email" value={form.email} onChange={change} />
      </label>
      {errors.email && <p className="error">{errors.email}</p>}

      <label>
        Номер телефону
        <input type="tel" name="phone" value={form.phone} onChange={change} />
      </label>

      <Button type="submit" text="Зареєструватися" />
      {submitted && (
        <p>
          Дякуємо, {submitted.name}! Email: {submitted.email}
          {submitted.phone && `, телефон: ${submitted.phone}`}
        </p>
      )}
    </form>
  )
}

export default RegistrationForm
