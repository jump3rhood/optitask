require('dotenv').config()
const app = require('./src/app')
const sequelize = require('./src/config/database')
require('./src/models') // register models + associations

const PORT =
  process.env.PORT ||
  5000(async () => {
    try {
      await sequelize.authenticate()
      console.log('PostgreSQL connected via Sequelize')

      await sequelize.sync({ alter: false })
      console.log('Models synced')

      app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
    } catch (err) {
      console.error('Startup failed:', err.message)
      process.exit(1)
    }
  })()
