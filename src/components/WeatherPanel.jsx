import { useState } from 'react'
import { fetchWeather } from '../api/weather.js'
import { cities } from '../data/cities.js'

const idle = { status: 'idle', data: null }

export default function WeatherPanel() {
  const [cityId, setCityId] = useState(cities[0].id)
  const [source, setSource] = useState('live')
  const [request, setRequest] = useState(idle)
  const city = cities.find((item) => item.id === cityId)
  const loading = request.status === 'loading'

  async function handleLoad() {
    setRequest({ status: 'loading', data: null })
    try {
      const data = await fetchWeather(city, source)
      setRequest({ status: 'success', data })
    } catch {
      setRequest({ status: 'error', data: null })
    }
  }

  return (
    <section className="panel stack" aria-labelledby="weather-heading">
      <h2 id="weather-heading">Погода сейчас</h2>
      <div className="field-grid">
        <label className="field">
          Город для погоды
          <select disabled={loading} value={cityId} onChange={(event) => {
            setCityId(event.target.value)
            setRequest(idle)
          }}>
            {cities.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>
        <label className="field">
          Источник данных
          <select disabled={loading} value={source} onChange={(event) => {
            setSource(event.target.value)
            setRequest(idle)
          }}>
            <option value="live">Open-Meteo</option>
            <option value="demo">Учебные данные</option>
          </select>
        </label>
      </div>
      <div>
        <button className="button" type="button" disabled={loading} onClick={handleLoad}>
          {request.status === 'error' ? 'Повторить запрос' : 'Проверить погоду'}
        </button>
      </div>
      <div aria-live="polite">
        {request.status === 'idle' && <p className="muted">Выбери город и нажми «Проверить погоду».</p>}
        {loading && <p>Загружаем погоду…</p>}
        {request.status === 'error' && (
          <p className="error">Не удалось загрузить данные. Повтори запрос или выбери учебные данные.</p>
        )}
        {request.status === 'success' && (
          <div className="weather-result">
            <p><strong>{city.name}</strong>{source === 'demo' && ' · Учебные данные'}</p>
            <dl>
              <div><dt>Температура</dt><dd>{request.data.temperature_2m} °C</dd></div>
              <div><dt>Ветер</dt><dd>{request.data.wind_speed_10m} км/ч</dd></div>
            </dl>
            <p className="muted">Местное время данных · {request.data.time.replace('T', ' ')}</p>
          </div>
        )}
      </div>
      <p className="muted">Погодный сервис <a href="https://open-meteo.com/">Open-Meteo</a>.</p>
    </section>
  )
}
