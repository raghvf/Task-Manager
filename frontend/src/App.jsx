import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { createTask, deleteTask, fetchTasks, setTaskCompleted } from './api/tasks'

function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [filter, setFilter] = useState('all') // all | active | completed

  const [loading, setLoading] = useState(true)
  const [mutating, setMutating] = useState(false)
  const [error, setError] = useState(null)

  async function load() {
    setError(null)
    setLoading(true)
    try {
      const data = await fetchTasks()
      setTasks(data)
    } catch (e) {
      setError(e?.message || 'Failed to load tasks')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const visibleTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((t) => !t.completed)
    if (filter === 'completed') return tasks.filter((t) => t.completed)
    return tasks
  }, [tasks, filter])

  async function onAdd(e) {
    e.preventDefault()
    const nextTitle = title.trim()
    if (!nextTitle) return

    setError(null)
    setMutating(true)
    try {
      const created = await createTask(nextTitle)
      setTitle('')
      setTasks((prev) => [created, ...prev])
    } catch (e) {
      setError(e?.message || 'Failed to create task')
    } finally {
      setMutating(false)
    }
  }

  async function onToggle(task) {
    setError(null)
    setMutating(true)
    try {
      const updated = await setTaskCompleted(task.id, !task.completed)
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
    } catch (e) {
      setError(e?.message || 'Failed to update task')
    } finally {
      setMutating(false)
    }
  }

  async function onDelete(task) {
    setError(null)
    setMutating(true)
    try {
      await deleteTask(task.id)
      setTasks((prev) => prev.filter((t) => t.id !== task.id))
    } catch (e) {
      setError(e?.message || 'Failed to delete task')
    } finally {
      setMutating(false)
    }
  }

  return (
    <div className="page">
      <header className="header">
        <div>
          <h1 className="title">Task Manager</h1>
          <p className="subtitle">Create, complete, and delete tasks.</p>
        </div>
        <button className="secondary" onClick={load} disabled={loading || mutating}>
          Refresh
        </button>
      </header>

      <form className="card" onSubmit={onAdd}>
        <label className="label" htmlFor="title">
          New task
        </label>
        <div className="row">
          <input
            id="title"
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Buy groceries"
            maxLength={200}
            disabled={mutating}
          />
          <button className="primary" type="submit" disabled={mutating || !title.trim()}>
            Add
          </button>
        </div>
        <div className="help">Title is required. Max 200 characters.</div>
      </form>

      <section className="card">
        <div className="toolbar">
          <div className="toolbarTitle">Tasks</div>
          <div className="segmented" role="tablist" aria-label="Filter tasks">
            <button
              type="button"
              className={filter === 'all' ? 'seg active' : 'seg'}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              type="button"
              className={filter === 'active' ? 'seg active' : 'seg'}
              onClick={() => setFilter('active')}
            >
              Active
            </button>
            <button
              type="button"
              className={filter === 'completed' ? 'seg active' : 'seg'}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>
        </div>

        {error ? <div className="error">Error: {error}</div> : null}
        {loading ? <div className="muted">Loading tasks…</div> : null}
        {!loading && visibleTasks.length === 0 ? (
          <div className="muted">No tasks yet.</div>
        ) : null}

        <ul className="list">
          {visibleTasks.map((t) => (
            <li key={t.id} className="item">
              <label className="check">
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => onToggle(t)}
                  disabled={mutating}
                />
                <span className={t.completed ? 'text done' : 'text'}>{t.title}</span>
              </label>
              <button className="danger" onClick={() => onDelete(t)} disabled={mutating}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default App
