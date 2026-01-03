import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ChatProvider } from './context/ChatContext';
import { authAPI } from './services/api';
import { connectSocket } from './services/socket';

import Login from './pages/Login';
import Register from './pages/Register';
import ChatPage from './pages/ChatPage';
import ProtectedRoute from './components/ProtectedRoute';

const AppContent = () => {
  const { user, setUser, token, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated && !user && token) {
      authAPI
        .getMe()
        .then((response) => {
          setUser(response.data.user);
          connectSocket(response.data.user.id);
        })
        .catch((error) => {
          console.error('Error fetching user:', error);
        });
    }
  }, [token, isAuthenticated, user, setUser]);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/chats"
          element={
            <ProtectedRoute>
              <ChatProvider>
                <ChatPage />
              </ChatProvider>
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/chats" replace />} />
        <Route path="*" element={<Navigate to="/chats" replace />} />
      </Routes>
    </Router>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
