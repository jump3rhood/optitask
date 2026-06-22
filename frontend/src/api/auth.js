const BASE = `${import.meta.env.VITE_API_URL}/api/auth`

async function request(path, body, token) {
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${BASE}${path}`, {
    method: body ? 'POST' : 'GET',
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  const data = await res.json()
  if (!res.ok) throw data
  return data
}

export const register = (payload) => request('/register', payload)
export const login = (payload) => request('/login', payload)
export const me = (token) => request('/me', null, token)
