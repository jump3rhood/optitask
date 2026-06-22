require('dotenv').config()
const { Sequelize } = require('sequelize')

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  logging: false,
  timezone: 'UTC',
})

module.exports = sequelize
