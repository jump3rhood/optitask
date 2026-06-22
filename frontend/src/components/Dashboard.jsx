import { useState } from 'react'
import { TaskProvider } from '../context/TaskContext'
import Sidebar from './layout/Sidebar'
import TaskList from './tasks/TaskList'
import TaskModal from './tasks/TaskModal'
import Bin from './tasks/Bin'

export default function Dashboard() {
  const [view, setView]           = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  function openCreate() {
    setEditingTask(null)
    setModalOpen(true)
  }

  function openEdit(task) {
    setEditingTask(task)
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
    setEditingTask(null)
  }

  return (
    <TaskProvider>
      <div className="flex h-screen overflow-hidden bg-gray-50">
        <Sidebar view={view} setView={setView} onNewTask={openCreate} />

        <main className="flex-1 overflow-y-auto">
          {view === 'bin' ? (
            <Bin />
          ) : (
            <TaskList view={view} onEdit={openEdit} onNewTask={openCreate} />
          )}
        </main>

        {modalOpen && (
          <TaskModal task={editingTask} onClose={closeModal} />
        )}
      </div>
    </TaskProvider>
  )
}
