import { useState } from 'react'
import { cities } from '../data/cities.js'

export default function PlanForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [cityId, setCityId] = useState(cities[0].id)
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const cleanTitle = title.trim()

    if (cleanTitle.length < 3 || cleanTitle.length > 60) {
      setError('Введи название из 3–60 символов.')
      return
    }

    onAdd(cleanTitle, cityId)
    setTitle('')
    setError('')
  }

  return (
    <form className="stack" onSubmit={handleSubmit} noValidate>
      <div className="field-grid">
        <label className="field">
          Название плана
          <input
            value={title}
            onChange={(event) => {
              setTitle(event.target.value)
              setError('')
            }}
            placeholder="Например, Найти пять цветов"
            required
            maxLength={60}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'plan-error' : undefined}
          />
        </label>
        <label className="field">
          Город плана
          <select value={cityId} onChange={(event) => setCityId(event.target.value)}>
            {cities.map((city) => <option key={city.id} value={city.id}>{city.name}</option>)}
          </select>
        </label>
      </div>
      {error && <p id="plan-error" className="error" role="alert">{error}</p>}
      <div><button className="button" type="submit">Добавить план</button></div>
    </form>
  )
}
