async function parseJsonOrThrow(res) {
  const contentType = res.headers.get('content-type') || ''
  const isJson = contentType.includes('application/json')
  const body = isJson ? await res.json() : null

  if (!res.ok) {
    const message =
      body?.error?.message ||
      body?.message ||
      `Request failed with status ${res.status}`
    const err = new Error(message)
    err.status = res.status
    err.body = body
    throw err
  }

  return body
}

export async function fetchTasks() {
  const res = await fetch('/tasks')
  const json = await parseJsonOrThrow(res)
  return json.data
}

export async function createTask(title) {
  const res = await fetch('/tasks', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ title }),
  })
  const json = await parseJsonOrThrow(res)
  return json.data
}

export async function setTaskCompleted(id, completed) {
  const res = await fetch(`/tasks/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ completed }),
  })
  const json = await parseJsonOrThrow(res)
  return json.data
}

export async function deleteTask(id) {
  const res = await fetch(`/tasks/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
  await parseJsonOrThrow(res)
}

