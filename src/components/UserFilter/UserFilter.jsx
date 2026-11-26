import { useState } from 'react'

function UserFilter() {
  const [users] = useState([
    { id: 1, name: 'Alice', age: 30 },
    { id: 2, name: 'Bob', age: 25 },
    { id: 3, name: 'Charlie', age: 35 },
    { id: 4, name: 'David', age: 40 },
  ])
  const [minAge, setMinAge] = useState('30')
  const filtered = users.filter((user) => user.age > Number(minAge))

  return (
    <div className="app">
      <label>
        Вік більше
        <input type="number" value={minAge} onChange={(e) => setMinAge(e.target.value)} />
      </label>
      <ul>
        {filtered.map((user) => (
          <li key={user.id}>
            {user.name}, {user.age} років
          </li>
        ))}
      </ul>
      {filtered.length === 0 && <p>Немає користувачів, що відповідають критерію</p>}
    </div>
  )
}

export default UserFilter
