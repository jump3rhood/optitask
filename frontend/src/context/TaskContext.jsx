import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from './AuthContext'
import * as api from '../api/tasks'

const TaskContext = createContext(null)

export function TaskProvider({ children }) {
  const { token, logout } = useAuth()
  const [tasks, setTasks]       = useState([])
  const [binTasks, setBinTasks] = useState([])
  const [loading, setLoading]   = useState(true)

  function handleAuthError(err) {
    if (err?.message?.toLowerCase().includes('expired') || err?.message?.toLowerCase().includes('token')) {
      toast.error('Session expired. Please sign in again.')
      logout()
    }
  }

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true)
      const { tasks } = await api.listTasks(token)
      setTasks(tasks)
    } catch (err) {
      handleAuthError(err)
    } finally {
      setLoading(false)
    }
  }, [token])

  const fetchBin = useCallback(async () => {
    try {
      const { tasks } = await api.listBin(token)
      setBinTasks(tasks)
    } catch (err) {
      handleAuthError(err)
    }
  }, [token])

  useEffect(() => { fetchTasks() }, [fetchTasks])

  async function createTask(body) {
    const { task } = await api.createTask(token, body)
    setTasks((prev) => [task, ...prev])
    return task
  }

  async function updateTask(id, body) {
    const { task } = await api.updateTask(token, id, body)
    setTasks((prev) => prev.map((t) => (t.id === id ? task : t)))
    return task
  }

  async function deleteTask(id) {
    await api.deleteTask(token, id)
    const deleted = tasks.find((t) => t.id === id)
    setTasks((prev) => prev.filter((t) => t.id !== id))
    if (deleted) setBinTasks((prev) => [{ ...deleted, deleted_at: new Date().toISOString() }, ...prev])
  }

  async function restoreTask(id) {
    const { task } = await api.restoreTask(token, id)
    setBinTasks((prev) => prev.filter((t) => t.id !== id))
    setTasks((prev) => [task, ...prev])
  }

  async function permDelete(id) {
    await api.permDelete(token, id)
    setBinTasks((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <TaskContext.Provider value={{
      tasks, binTasks, loading,
      fetchTasks, fetchBin,
      createTask, updateTask, deleteTask, restoreTask, permDelete,
    }}>
      {children}
    </TaskContext.Provider>
  )
}

export const useTasks = () => useContext(TaskContext)
