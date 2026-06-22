const { Op } = require('sequelize')
const { validationResult } = require('express-validator')
const { Task } = require('../models')

function buildWhere(userId, extra = {}) {
  return { user_id: userId, ...extra }
}

async function listTasks(req, res) {
  try {
    const where = buildWhere(req.user.id)
    if (req.query.status) where.status = req.query.status
    if (req.query.priority) where.priority = req.query.priority

    const tasks = await Task.findAll({
      where,
      order: [
        ['deadline', 'ASC'],
        ['created_at', 'DESC'],
      ],
    })
    res.json({ tasks })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

async function getTask(req, res) {
  try {
    const task = await Task.findOne({
      where: buildWhere(req.user.id, { id: req.params.id }),
    })
    if (!task) return res.status(404).json({ message: 'Task not found' })
    res.json({ task })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

async function createTask(req, res) {
  const errors = validationResult(req)
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() })

  try {
    const { title, description, priority, status, deadline } = req.body
    const task = await Task.create({
      user_id: req.user.id,
      title,
      description: description || null,
      priority: priority || 'medium',
      status: status || 'todo',
      deadline: deadline || null,
    })
    res.status(201).json({ task })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

async function updateTask(req, res) {
  const errors = validationResult(req)
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() })

  try {
    const task = await Task.findOne({
      where: buildWhere(req.user.id, { id: req.params.id }),
    })
    if (!task) return res.status(404).json({ message: 'Task not found' })

    const allowed = ['title', 'description', 'priority', 'status', 'deadline']
    for (const key of allowed) {
      if (key in req.body) task[key] = req.body[key]
    }
    await task.save()
    res.json({ task })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

async function deleteTask(req, res) {
  try {
    const task = await Task.findOne({
      where: buildWhere(req.user.id, { id: req.params.id }),
    })
    if (!task) return res.status(404).json({ message: 'Task not found' })
    await task.destroy() // paranoid soft-delete sets deleted_at
    res.json({ message: 'Task moved to bin' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

async function listBin(req, res) {
  try {
    const tasks = await Task.findAll({
      where: {
        user_id: req.user.id,
        deleted_at: { [Op.not]: null },
      },
      paranoid: false,
      order: [['deleted_at', 'DESC']],
    })
    res.json({ tasks })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

async function restoreTask(req, res) {
  try {
    const task = await Task.findOne({
      where: {
        id: req.params.id,
        user_id: req.user.id,
        deleted_at: { [Op.not]: null },
      },
      paranoid: false,
    })
    if (!task) return res.status(404).json({ message: 'Task not found in bin' })
    await task.restore()
    res.json({ message: 'Task restored', task })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

async function permanentDelete(req, res) {
  try {
    const task = await Task.findOne({
      where: {
        id: req.params.id,
        user_id: req.user.id,
        deleted_at: { [Op.not]: null },
      },
      paranoid: false,
    })
    if (!task) return res.status(404).json({ message: 'Task not found in bin' })
    await task.destroy({ force: true })
    res.json({ message: 'Task permanently deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

module.exports = {
  listTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  listBin,
  restoreTask,
  permanentDelete,
}
