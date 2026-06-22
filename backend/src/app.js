const express = require('express')
const cors = require('cors')

const authRoutes = require('./routes/auth.routes')
const taskRoutes = require('./routes/task.routes')

const app = express()

app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  }),
)
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/tasks', taskRoutes)

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))

app.use((_req, res) => res.status(404).json({ message: 'Route not found' }))

module.exports = app
