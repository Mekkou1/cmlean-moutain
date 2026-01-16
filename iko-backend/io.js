const { Server } = require('socket.io')

let ioInstance

function init(server) {
  ioInstance = new Server(server, {
    cors: {
      origin: process.env.CORS_ORIGIN,
      methods: ['GET', 'POST'],
      credentials: true
    }
  })

  const authenticateSocket = require('./socketAuth')

  ioInstance.use(authenticateSocket)

  ioInstance.on('connection', (socket) => {
    console.log('Un client est connecté :', socket.id, 'User ID:', socket.userId, 'Role:', socket.userRole)

    // Join user-specific room
    socket.join(`user_${socket.userId}`)

    // If admin, join admin room
    if (socket.userRole === 'admin') {
      socket.join('admins')
    }

    socket.on('disconnect', () => {
      console.log('Client déconnecté :', socket.id)
    })
  })

  return ioInstance
}

function getIO() {
  if (!ioInstance) {
    throw new Error('IO not initialized')
  }
  return ioInstance
}

module.exports = { init, getIO }
