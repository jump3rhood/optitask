const BASE = '/api/tasks'

async function req(method, path, token, body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await res.json()
  if (!res.ok) throw data
  return data
}

export const listTasks   = (token)         => req('GET',    '',                  token)
export const createTask  = (token, body)   => req('POST',   '',                  token, body)
export const updateTask  = (token, id, b)  => req('PUT',    `/${id}`,            token, b)
export const deleteTask  = (token, id)     => req('DELETE', `/${id}`,            token)
export const listBin     = (token)         => req('GET',    '/bin/list',         token)
export const restoreTask = (token, id)     => req('POST',   `/${id}/restore`,    token)
export const permDelete  = (token, id)     => req('DELETE', `/${id}/permanent`,  token)
