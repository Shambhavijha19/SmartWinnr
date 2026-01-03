import React from 'react';

const Sidebar = ({
  chats,
  selectedChat,
  setSelectedChat,
  searchTerm,
  setSearchTerm,
  onShowUserList,
  user,
  onLogout,
}) => {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getChatName = (chat) => {
    if (chat.isGroupChat) {
      return chat.chatName;
    }
    const otherUser = chat.users?.find(u => u._id !== user?.id);
    return otherUser?.name || 'Unknown';
  };

  const getChatAvatar = (chat) => {
    if (chat.isGroupChat) {
      return chat.chatName?.charAt(0).toUpperCase();
    }
    const otherUser = chat.users?.find(u => u._id !== user?.id);
    return otherUser?.name?.charAt(0).toUpperCase() || 'U';
  };

  return (
    <div className="w-full md:w-80 bg-white border-r border-gray-200 h-screen flex flex-col shadow-lg">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-800">ChatApp</h1>
          <button
            onClick={onLogout}
            className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded"
          >
            Logout
          </button>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search chats..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        />

        {/* New Chat Button */}
        <button
          onClick={onShowUserList}
          className="w-full mt-3 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition"
        >
          + New Chat
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {chats.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            No chats yet. Start a new conversation!
          </div>
        ) : (
          chats.map((chat) => (
            <div
              key={chat._id}
              onClick={() => setSelectedChat(chat)}
              className={`p-4 border-b border-gray-100 cursor-pointer transition hover:bg-gray-50 ${
                selectedChat?._id === chat._id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
                  {getChatAvatar(chat)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 truncate">
                    {getChatName(chat)}
                  </h3>
                  <p className="text-sm text-gray-500 truncate">
                    {chat.latestMessage?.content || 'No messages yet'}
                  </p>
                </div>
                <div className="text-xs text-gray-400">
                  {chat.latestMessage?.createdAt && formatTime(chat.latestMessage.createdAt)}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* User Info */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <p className="text-sm text-gray-700">
          <span className="font-semibold">Logged in:</span> {user?.name}
        </p>
        <p className="text-xs text-gray-500">{user?.email}</p>
      </div>
    </div>
  );
};

export default Sidebar;
