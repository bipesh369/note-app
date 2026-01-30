require('dotenv').config()
const mongoose = require('mongoose')
const app = require('./app')    // your Express app
const config = require('./utils/config')
const logger = require('./utils/logger')

// Connect to MongoDB
mongoose.connect(config.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => {
    logger.info('Connected to MongoDB')

    // Start server only after DB is connected
    app.listen(config.PORT, () => {
      logger.info(`Server running on port ${config.PORT}`)
    })
  })
  .catch(error => {
    logger.error('Error connecting to MongoDB:', error.message)
  })
