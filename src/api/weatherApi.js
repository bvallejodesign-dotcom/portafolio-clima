/**
 * weatherApi.js
 * Servicio de clima simulado (mock).
 * En producción se reemplazaría por llamadas reales a OpenWeatherMap.
 */

const WEATHER_DATA = {
  'santiago': {
    city: 'Santiago', country: 'CL', temp_c: 22, temp_f: 71.6,
    condition: 'Soleado', icon: '☀️', humidity: 45, wind: 18,
    feels_like_c: 21, feels_like_f: 69.8, uv: 7,
    forecast: [
      { day: 'Mañana', icon: '⛅', max_c: 24, min_c: 12 },
      { day: 'Miérc.',  icon: '🌤️', max_c: 26, min_c: 13 },
      { day: 'Juev.',   icon: '☀️', max_c: 28, min_c: 14 },
    ],
  },
  'buenos aires': {
    city: 'Buenos Aires', country: 'AR', temp_c: 18, temp_f: 64.4,
    condition: 'Parcialmente nublado', icon: '⛅', humidity: 62, wind: 22,
    feels_like_c: 17, feels_like_f: 62.6, uv: 4,
    forecast: [
      { day: 'Mañana', icon: '🌧️', max_c: 16, min_c: 10 },
      { day: 'Miérc.',  icon: '⛅', max_c: 19, min_c: 11 },
      { day: 'Juev.',   icon: '🌤️', max_c: 22, min_c: 12 },
    ],
  },
  'madrid': {
    city: 'Madrid', country: 'ES', temp_c: 15, temp_f: 59,
    condition: 'Nublado', icon: '☁️', humidity: 70, wind: 14,
    feels_like_c: 13, feels_like_f: 55.4, uv: 3,
    forecast: [
      { day: 'Mañana', icon: '🌦️', max_c: 14, min_c: 8 },
      { day: 'Miérc.',  icon: '☁️', max_c: 16, min_c: 9 },
      { day: 'Juev.',   icon: '⛅', max_c: 18, min_c: 10 },
    ],
  },
  'ciudad de mexico': {
    city: 'Ciudad de México', country: 'MX', temp_c: 20, temp_f: 68,
    condition: 'Lluvia ligera', icon: '🌦️', humidity: 80, wind: 10,
    feels_like_c: 19, feels_like_f: 66.2, uv: 5,
    forecast: [
      { day: 'Mañana', icon: '🌧️', max_c: 18, min_c: 13 },
      { day: 'Miérc.',  icon: '🌦️', max_c: 20, min_c: 14 },
      { day: 'Juev.',   icon: '⛅', max_c: 22, min_c: 13 },
    ],
  },
  'lima': {
    city: 'Lima', country: 'PE', temp_c: 19, temp_f: 66.2,
    condition: 'Nublado', icon: '☁️', humidity: 85, wind: 12,
    feels_like_c: 18, feels_like_f: 64.4, uv: 2,
    forecast: [
      { day: 'Mañana', icon: '☁️', max_c: 20, min_c: 16 },
      { day: 'Miérc.',  icon: '🌫️', max_c: 19, min_c: 15 },
      { day: 'Juev.',   icon: '⛅', max_c: 21, min_c: 16 },
    ],
  },
  'bogota': {
    city: 'Bogotá', country: 'CO', temp_c: 14, temp_f: 57.2,
    condition: 'Tormenta', icon: '⛈️', humidity: 90, wind: 8,
    feels_like_c: 12, feels_like_f: 53.6, uv: 1,
    forecast: [
      { day: 'Mañana', icon: '🌧️', max_c: 15, min_c: 9 },
      { day: 'Miérc.',  icon: '🌦️', max_c: 16, min_c: 10 },
      { day: 'Juev.',   icon: '⛅', max_c: 17, min_c: 9 },
    ],
  },
  'new york': {
    city: 'New York', country: 'US', temp_c: 8, temp_f: 46.4,
    condition: 'Frío y despejado', icon: '🌤️', humidity: 50, wind: 25,
    feels_like_c: 4, feels_like_f: 39.2, uv: 3,
    forecast: [
      { day: 'Mañana', icon: '❄️', max_c: 5, min_c: -2 },
      { day: 'Miérc.',  icon: '🌨️', max_c: 3, min_c: -3 },
      { day: 'Juev.',   icon: '☁️', max_c: 7, min_c: 0 },
    ],
  },
  'tokyo': {
    city: 'Tokyo', country: 'JP', temp_c: 12, temp_f: 53.6,
    condition: 'Despejado', icon: '🌸', humidity: 55, wind: 16,
    feels_like_c: 10, feels_like_f: 50, uv: 4,
    forecast: [
      { day: 'Mañana', icon: '☀️', max_c: 14, min_c: 8 },
      { day: 'Miérc.',  icon: '⛅', max_c: 13, min_c: 7 },
      { day: 'Juev.',   icon: '🌤️', max_c: 15, min_c: 9 },
    ],
  },
}

export async function fetchWeather(city) {
  await new Promise(r => setTimeout(r, 700)) // simula latencia
  const key = city.toLowerCase().trim()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // quita tildes
  const data = WEATHER_DATA[key]
  if (!data) throw new Error(`Ciudad "${city}" no encontrada. Prueba: Santiago, Madrid, Lima, Bogotá, Tokyo...`)
  return { ...data }
}
