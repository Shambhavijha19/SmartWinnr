# ChatApp - Real-time Chat Application

A professional MERN stack chat application featuring real-time messaging, user authentication, and group chat support using WebSockets.

## 🎯 Features

- ✅ **Real-time Messaging** - Instant message delivery using Socket.io
- ✅ **User Authentication** - Secure login/register with JWT tokens
- ✅ **One-to-One & Group Chats** - Create private or group conversations
- ✅ **Typing Indicators** - See when users are typing
- ✅ **Online/Offline Status** - Know when users are available
- ✅ **Persistent Chat History** - Messages stored in MongoDB
- ✅ **Responsive Design** - Works seamlessly on desktop and mobile
- ✅ **Clean Architecture** - Professional MERN structure

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Fast build tool
- **Socket.io-client** - Real-time communication
- **Axios** - HTTP requests
- **React Router** - Navigation
- **Tailwind CSS** - Styling

### Backend
- **Node.js & Express** - Server framework
- **Socket.io** - WebSocket support
- **MongoDB & Mongoose** - Database
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **CORS** - Cross-origin support

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (free tier works)
- npm or yarn

## 🚀 Installation & Setup

### 1. Clone/Extract the Project
```bash
cd chatapp
```

### 2. Backend Setup

```bash
cd server

# Install dependencies
npm install

# Create .env file with your credentials
# Edit .env and add:
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/chatapp?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_here
CLIENT_URL=http://localhost:5173
NODE_ENV=development

# Start development server
npm run dev
# Server runs on http://localhost:5000
```

### 3. Frontend Setup

```bash
cd client

# Install dependencies
npm install

# Start development server
npm run dev
# Frontend runs on http://localhost:5173
```

## 🔑 Environment Variables

### Backend (.env)
```
PORT=5000
MONGO_URI=your_mongodb_atlas_url
JWT_SECRET=any_secret_key_you_want
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

## 📱 Usage

1. **Register** - Create a new account with name, email, and password
2. **Login** - Sign in with your credentials
3. **Start Chatting** - Click "New Chat" to message other users
4. **Create Groups** - Coming soon feature for group creation
5. **Real-time Updates** - Messages appear instantly for all participants

## 📁 Project Structure

```
chatapp/
├── server/
│   ├── models/          # Database schemas
│   │   ├── User.js
│   │   ├── Chat.js
│   │   └── Message.js
│   ├── controllers/     # Route handlers
│   │   ├── authController.js
│   │   ├── chatController.js
│   │   └── messageController.js
│   ├── routes/          # API endpoints
│   │   ├── authRoutes.js
│   │   ├── chatRoutes.js
│   │   └── messageRoutes.js
│   ├── middleware/      # Custom middleware
│   │   └── auth.js
│   ├── config/          # Configuration files
│   │   └── db.js
│   ├── socket.js        # Socket.io setup
│   ├── server.js        # Main server file
│   └── .env             # Environment variables
│
├── client/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── UserList.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/       # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── ChatPage.jsx
│   │   ├── context/     # React Context
│   │   │   ├── AuthContext.jsx
│   │   │   └── ChatContext.jsx
│   │   ├── services/    # API & Socket services
│   │   │   ├── api.js
│   │   │   └── socket.js
│   │   ├── App.jsx      # Main app component
│   │   ├── main.jsx     # Entry point
│   │   └── index.css    # Global styles
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env
│
└── README.md
```

## 🔌 Socket.io Events

### Emitted Events
- `user_join` - User connects and joins the app
- `join_chat` - User joins a specific chat room
- `send_message` - User sends a message
- `leave_chat` - User leaves a chat room
- `user_typing` - User starts typing
- `user_stop_typing` - User stops typing

### Received Events
- `receive_message` - New message received
- `typing_indicator` - Someone is typing
- `stop_typing_indicator` - Someone stopped typing
- `user_online` - User came online
- `user_offline` - User went offline

## 🔒 Security Features

- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - Bcryptjs for password encryption
- **Protected Routes** - React route guards
- **CORS** - Cross-origin request handling
- **Environment Variables** - Sensitive data protection

## 🎨 UI/UX Features

- **Responsive Design** - Mobile and desktop optimized
- **Clean Interface** - Minimal and intuitive
- **Real-time Indicators** - Typing and online status
- **Message Timestamps** - Know when messages were sent
- **Chat Preview** - See last message in sidebar
- **Dark-friendly** - Eye-friendly color scheme

## 🧪 Testing the App

### Test Account
```
Email: test@example.com
Password: password123
```

### Manual Testing Steps
1. Open two browser windows
2. Register/login with different users
3. User 1 starts a new chat with User 2
4. Send messages back and forth
5. Verify typing indicators appear
6. Check message persistence (refresh page)
7. Test responsive design on mobile

## 📸 Screenshots

### Login Page
- Email and password input
- Sign-up link
- Gradient background
- Form validation

### Chat Page
- Sidebar with chat list
- Main chat window
- Message input field
- Typing indicators
- User info display

### Register Page
- Name, email, password inputs
- Password confirmation
- Login link
- Form validation

## 🚧 Future Enhancements

- [ ] File/Image upload
- [ ] User search functionality
- [ ] Last seen timestamps
- [ ] Message read receipts
- [ ] User profile pages
- [ ] Group chat creation UI
- [ ] Message reactions/emojis
- [ ] Voice/video calls

## 🐛 Troubleshooting

### Connection Issues
- Ensure backend is running on port 5000
- Check MONGO_URI in .env
- Verify JWT_SECRET is set

### Socket.io Not Working
- Make sure Socket.io is installed: `npm install socket.io socket.io-client`
- Check CORS settings in server.js
- Verify CLIENT_URL is correct

### Login Failed
- Check MongoDB connection
- Verify user exists in database
- Check password is correct

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `GET /api/auth/users` - Get all users

### Chats
- `GET /api/chat` - Fetch all chats
- `POST /api/chat` - Access or create chat
- `POST /api/chat/group` - Create group chat
- `PUT /api/chat/rename` - Rename group
- `PUT /api/chat/groupadd` - Add user to group
- `PUT /api/chat/groupremove` - Remove user from group

### Messages
- `POST /api/message` - Send message
- `GET /api/message/:chatId` - Get messages

## 🤝 Contributing

Feel free to fork and submit pull requests!

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a professional chat application for evaluation purposes.

---

**Ready to chat? Start the application and begin messaging!** 🚀
