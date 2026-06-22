const User = require('./user.model')
const Task = require('./task.model')

User.hasMany(Task, { foreignKey: 'user_id', as: 'tasks', onDelete: 'CASCADE' })
Task.belongsTo(User, { foreignKey: 'user_id', as: 'user' })

module.exports = { User, Task }
