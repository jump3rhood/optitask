const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const Task = sequelize.define(
  'Task',
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high', 'critical'),
      allowNull: false,
      defaultValue: 'medium',
    },
    status: {
      type: DataTypes.ENUM(
        'todo',
        'in_progress',
        'done',
        'overdue',
        'cancelled',
      ),
      allowNull: false,
      defaultValue: 'todo',
    },
    deadline: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: 'tasks',
    timestamps: true,
    paranoid: true, // adds deletedAt; destroy() = soft-delete
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at',
    indexes: [
      { fields: ['user_id', 'deleted_at'] },
      { fields: ['status'] },
      { fields: ['deadline'] },
    ],
  },
)

module.exports = Task
