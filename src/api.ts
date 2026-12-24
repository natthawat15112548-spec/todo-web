export interface Todo { id: number; title: string; completed: boolean }

async function request<T>(path = '', method = 'GET', body?: object): Promise<T> {
  const res = await fetch(`/api/todos${path}`, {
    method,
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return (res.status === 204 ? undefined : await res.json()) as T
}

export const api = {
  list: () => request<Todo[]>(),
  create: (title: string) => request<Todo>('', 'POST', { title }),
  update: (id: number, data: Partial<Omit<Todo, 'id'>>) => request<Todo>(`/${id}`, 'PATCH', data),
  remove: (id: number) => request<void>(`/${id}`, 'DELETE'),
}
