const socketIO = require('socket.io');

const setupSocket = (server) => {
  const io = socketIO(server, {
    cors: {
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
      methods: ['GET', 'POST'],
    },
  });

  const userSocketMap = {}; // userId -> socketId

  io.on('connection', (socket) => {
    console.log(`New socket connected: ${socket.id}`);

    // User joins - store socket mapping
    socket.on('user_join', (userId) => {
      userSocketMap[userId] = socket.id;
      console.log(`User ${userId} joined with socket ${socket.id}`);
      
      // Notify others that user is online
      io.emit('user_online', { userId, socketId: socket.id });
    });

    // Join specific chat room
    socket.on('join_chat', (chatId) => {
      socket.join(chatId);
      console.log(`Socket ${socket.id} joined chat room ${chatId}`);
    });

    // Send message event
    socket.on('send_message', (data) => {
      console.log(`Message in chat ${data.chatId}:`, data.content);
      
      // Emit to all users in the chat room
      io.to(data.chatId).emit('receive_message', data);
    });

    // Leave chat room
    socket.on('leave_chat', (chatId) => {
      socket.leave(chatId);
      console.log(`Socket ${socket.id} left chat room ${chatId}`);
    });

    // User typing
    socket.on('user_typing', (data) => {
      socket.to(data.chatId).emit('typing_indicator', { userId: data.userId, name: data.name });
    });

    // User stopped typing
    socket.on('user_stop_typing', (data) => {
      socket.to(data.chatId).emit('stop_typing_indicator', { userId: data.userId });
    });

    // Disconnect
    socket.on('disconnect', () => {
      console.log(`Socket disconnected: ${socket.id}`);
      
      // Remove user from map and notify others
      for (const userId in userSocketMap) {
        if (userSocketMap[userId] === socket.id) {
          delete userSocketMap[userId];
          io.emit('user_offline', { userId });
          break;
        }
      }
    });
  });

  return io;
};

module.exports = setupSocket;
