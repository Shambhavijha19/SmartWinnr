import React, { useState, useEffect } from 'react';
import { useChat } from '../context/ChatContext';
import { useAuth } from '../context/AuthContext';
import { chatAPI, authAPI } from '../services/api';
import ChatWindow from '../components/ChatWindow';
import Sidebar from '../components/Sidebar';
import UserList from '../components/UserList';

const ChatPage = () => {
  const { chats, setChats, selectedChat, setSelectedChat, users, setUsers } = useChat();
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(false);
  const [showUserList, setShowUserList] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchChats = async () => {
    try {
      setLoading(true);
      const response = await chatAPI.fetchChats();
      setChats(response.data);
    } catch (error) {
      console.error('Error fetching chats:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await authAPI.getUsers();
      setUsers(response.data.users);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  useEffect(() => {
    fetchChats();
    fetchUsers();
  }, []);

  const handleAccessChat = async (userId) => {
    try {
      const response = await chatAPI.accessChat(userId);
      setSelectedChat(response.data);
      setShowUserList(false);
      await fetchChats();
    } catch (error) {
      console.error('Error accessing chat:', error);
    }
  };

  const filteredChats = chats.filter((chat) => {
    const chatName = chat.chatName || chat.users?.find(u => u._id !== user?.id)?.name || '';
    return chatName.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar
        chats={filteredChats}
        selectedChat={selectedChat}
        setSelectedChat={setSelectedChat}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onShowUserList={() => setShowUserList(true)}
        user={user}
        onLogout={logout}
      />

      {/* Main chat area */}
      <div className="flex-1 flex flex-col">
        {showUserList ? (
          <UserList
            users={users}
            currentUserId={user?.id}
            onSelectUser={handleAccessChat}
            onClose={() => setShowUserList(false)}
          />
        ) : selectedChat ? (
          <ChatWindow chat={selectedChat} onRefreshChats={fetchChats} />
        ) : (
          <div className="flex-1 flex items-center justify-center bg-white">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">No chat selected</h2>
              <p className="text-gray-600">Select a chat or start a new conversation</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatPage;
