export async function fetchWeather(city, source) {
  const params = new URLSearchParams({
    latitude: city.latitude,
    longitude: city.longitude,
    current: 'temperature_2m,wind_speed_10m',
    timezone: 'auto',
  })
  const url = source === 'demo'
    ? `${import.meta.env.BASE_URL}demo-weather.json`
    : `https://api.open-meteo.com/v1/forecast?${params}`

  const response = await fetch(url, { signal: AbortSignal.timeout(8000) })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)

  const json = await response.json()
  const current = (source === 'demo' ? json[city.id] : json)?.current

  if (
    !Number.isFinite(current?.temperature_2m) ||
    !Number.isFinite(current?.wind_speed_10m) ||
    typeof current?.time !== 'string'
  ) {
    throw new Error('Неверный формат погодных данных')
  }

  return current
}
