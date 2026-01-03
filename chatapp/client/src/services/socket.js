import io from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000';

let socket = null;

export const connectSocket = (userId) => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    });

    socket.on('connect', () => {
      console.log('Socket connected:', socket.id);
      socket.emit('user_join', userId);
    });

    socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
    });
  }

  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

// Socket event handlers
export const joinChat = (chatId) => {
  if (socket) {
    socket.emit('join_chat', chatId);
  }
};

export const leaveChat = (chatId) => {
  if (socket) {
    socket.emit('leave_chat', chatId);
  }
};

export const sendMessage = (chatId, content, senderData) => {
  if (socket) {
    socket.emit('send_message', {
      chatId,
      content,
      ...senderData,
    });
  }
};

export const onMessageReceived = (callback) => {
  if (socket) {
    socket.on('receive_message', callback);
  }
};

export const onTypingIndicator = (callback) => {
  if (socket) {
    socket.on('typing_indicator', callback);
  }
};

export const onStopTypingIndicator = (callback) => {
  if (socket) {
    socket.on('stop_typing_indicator', callback);
  }
};

export const onUserOnline = (callback) => {
  if (socket) {
    socket.on('user_online', callback);
  }
};

export const onUserOffline = (callback) => {
  if (socket) {
    socket.on('user_offline', callback);
  }
};

export const emitTyping = (chatId, userId, name) => {
  if (socket) {
    socket.emit('user_typing', { chatId, userId, name });
  }
};

export const emitStopTyping = (chatId, userId) => {
  if (socket) {
    socket.emit('user_stop_typing', { chatId, userId });
  }
};
