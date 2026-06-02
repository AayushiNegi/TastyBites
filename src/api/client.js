import axios from 'axios'

// A single configured axios instance shared across the app.
// Swap the baseURL via a .env file (VITE_API_BASE_URL) when you point
// this at your own backend.
const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'https://www.themealdb.com/api/json/v1/1',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

// Request interceptor — a good place to attach auth tokens.
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Response interceptor — normalise errors into a friendly message.
client.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong while talking to the server.'
    return Promise.reject(new Error(message))
  },
)

export default client
