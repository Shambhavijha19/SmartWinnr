import React, { useEffect, useState, useRef } from 'react';
import { useChat } from '../context/ChatContext';
import { useAuth } from '../context/AuthContext';
import { messageAPI } from '../services/api';
import {
  connectSocket,
  getSocket,
  joinChat,
  leaveChat,
  sendMessage as emitSendMessage,
  onMessageReceived,
  emitTyping,
  onTypingIndicator,
  emitStopTyping,
  onStopTypingIndicator,
} from '../services/socket';

const ChatWindow = ({ chat, onRefreshChats }) => {
  const { messages, setMessages, addMessage, updateLatestMessage, typingUsers, setTypingUsers } = useChat();
  const { user } = useAuth();
  const [messageText, setMessageText] = useState('');
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize socket and fetch messages
  useEffect(() => {
    const socket = connectSocket(user?.id);
    joinChat(chat._id);

    // Fetch existing messages
    const fetchMessages = async () => {
      try {
        const response = await messageAPI.fetchMessages(chat._id);
        setMessages(response.data);
      } catch (error) {
        console.error('Error fetching messages:', error);
      }
    };

    fetchMessages();

    // Listen for new messages
    const handleMessage = (data) => {
      const newMessage = {
        _id: Date.now().toString(),
        sender: {
          _id: data.userId,
          name: data.name,
          pic: data.pic,
        },
        content: data.content,
        chat: chat._id,
        createdAt: new Date().toISOString(),
      };
      addMessage(newMessage);
      updateLatestMessage(chat._id, newMessage);
    };

    onMessageReceived(handleMessage);

    // Listen for typing indicators
    const handleTyping = (data) => {
      if (data.userId !== user?.id) {
        setTypingUsers((prev) => ({
          ...prev,
          [data.userId]: data.name,
        }));
      }
    };

    onTypingIndicator(handleTyping);

    const handleStopTyping = (data) => {
      setTypingUsers((prev) => {
        const newTyping = { ...prev };
        delete newTyping[data.userId];
        return newTyping;
      });
    };

    onStopTypingIndicator(handleStopTyping);

    return () => {
      leaveChat(chat._id);
    };
  }, [chat._id, user?.id]);

  const handleSendMessage = async () => {
    if (!messageText.trim()) return;

    const messageContent = messageText;
    setMessageText('');
    emitStopTyping(chat._id, user?.id);

    try {
      setLoading(true);
      const response = await messageAPI.sendMessage(messageContent, chat._id);

      const newMessage = {
        ...response.data,
        sender: {
          _id: response.data.sender._id,
          name: response.data.sender.name,
          pic: response.data.sender.pic,
        },
      };

      emitSendMessage(chat._id, messageContent, {
        userId: user?.id,
        name: user?.name,
        pic: user?.pic,
      });

      addMessage(newMessage);
      updateLatestMessage(chat._id, newMessage);
    } catch (error) {
      console.error('Error sending message:', error);
      setMessageText(messageContent);
    } finally {
      setLoading(false);
    }
  };

  const handleTyping = (e) => {
    setMessageText(e.target.value);

    if (!isTyping) {
      setIsTyping(true);
      emitTyping(chat._id, user?.id, user?.name);
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
      emitStopTyping(chat._id, user?.id);
    }, 3000);
  };

  const getChatName = () => {
    if (chat.isGroupChat) {
      return chat.chatName;
    }
    const otherUser = chat.users?.find(u => u._id !== user?.id);
    return otherUser?.name || 'Chat';
  };

  const getOtherUsers = () => {
    return chat.users?.filter(u => u._id !== user?.id) || [];
  };

  const typingText = Object.values(typingUsers).join(', ');

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-white shadow-sm flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">{getChatName()}</h2>
          {chat.isGroupChat && (
            <p className="text-sm text-gray-500">
              {chat.users?.length} members
            </p>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500">No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg._id}
              className={`flex ${msg.sender._id === user?.id ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  msg.sender._id === user?.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-300 text-gray-800'
                }`}
              >
                {!chat.isGroupChat && msg.sender._id !== user?.id && (
                  <p className="text-xs font-semibold mb-1">{msg.sender.name}</p>
                )}
                {chat.isGroupChat && msg.sender._id !== user?.id && (
                  <p className="text-xs font-semibold mb-1">{msg.sender.name}</p>
                )}
                <p className="break-words">{msg.content}</p>
                <p className="text-xs opacity-70 mt-1">
                  {new Date(msg.createdAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>
          ))
        )}

        {/* Typing Indicator */}
        {typingText && (
          <div className="flex justify-start">
            <div className="bg-gray-300 text-gray-800 px-4 py-2 rounded-lg">
              <p className="text-xs text-gray-600">{typingText} is typing...</p>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-gray-200 bg-white">
        <div className="flex gap-2">
          <input
            type="text"
            value={messageText}
            onChange={handleTyping}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSendMessage}
            disabled={loading || !messageText.trim()}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg transition font-medium"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
