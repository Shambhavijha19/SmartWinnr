import React, { createContext, useState, useContext } from 'react';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [typingUsers, setTypingUsers] = useState({});
  const [users, setUsers] = useState([]);

  const addMessage = (message) => {
    setMessages((prev) => [...prev, message]);
  };

  const updateLatestMessage = (chatId, message) => {
    setChats((prev) =>
      prev.map((chat) =>
        chat._id === chatId ? { ...chat, latestMessage: message } : chat
      )
    );
  };

  const value = {
    chats,
    setChats,
    selectedChat,
    setSelectedChat,
    messages,
    setMessages,
    addMessage,
    updateLatestMessage,
    typingUsers,
    setTypingUsers,
    users,
    setUsers,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
};
