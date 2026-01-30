const logger = require('./logger')

const requestLogger = (request, response, next) =>{
  logger.info('Method', request.method)
  logger.info('Body', request.body)
  logger.info('Path', request.path)
  logger.info(' ')
  
  next()
}

const unknownEndPoint = (request, response) =>{
  response.status(404).send({error: 'unknown end point'})
}

const errorHandler = (error, request, response, next) =>{
  logger.error(error.message)

if(error.message === 'CastError'){
  return response.status(400).send({error: 'UnFormatted id'})
} else if(error.message === 'Validation error'){
  return response.status(400).send({error: error.message})
}
next(error)
}

module.exports = {requestLogger,unknownEndPoint, errorHandler}
