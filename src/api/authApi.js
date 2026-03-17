/**
 * authApi.js
 * Servicio de autenticación simulado con usuarios fake.
 * Simula un backend real con latencia artificial.
 */

const USERS = [
  {
    id: 1,
    name: 'María González',
    email: 'maria@ejemplo.com',
    password: '1234',
    avatar: '👩',
    preferences: { unit: 'C', theme: 'dark' },
    favorites: ['Santiago', 'Buenos Aires', 'Madrid'],
  },
  {
    id: 2,
    name: 'Carlos Pérez',
    email: 'carlos@ejemplo.com',
    password: '1234',
    avatar: '👨',
    preferences: { unit: 'F', theme: 'dark' },
    favorites: ['New York', 'Tokyo', 'Lima'],
  },
  {
    id: 3,
    name: 'Ana Rodríguez',
    email: 'ana@ejemplo.com',
    password: '1234',
    avatar: '👩‍💼',
    preferences: { unit: 'C', theme: 'light' },
    favorites: ['Bogotá', 'Ciudad de México'],
  },
]

export async function loginUser({ email, password }) {
  await new Promise(r => setTimeout(r, 800))
  const user = USERS.find(u => u.email === email && u.password === password)
  if (!user) throw new Error('Correo o contraseña incorrectos.')
  const { password: _, ...safeUser } = user
  return safeUser
}

export async function registerUser({ name, email, password }) {
  await new Promise(r => setTimeout(r, 800))
  if (USERS.find(u => u.email === email)) {
    throw new Error('Ya existe una cuenta con ese correo.')
  }
  const newUser = {
    id: USERS.length + 1,
    name, email,
    avatar: '🙂',
    preferences: { unit: 'C', theme: 'dark' },
    favorites: [],
  }
  USERS.push({ ...newUser, password })
  return newUser
}

export function getUsers() {
  return USERS.map(({ password: _, ...u }) => u)
}
