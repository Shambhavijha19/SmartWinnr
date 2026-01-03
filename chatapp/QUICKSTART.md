# Quick Start Guide

## ⚡ 5-Minute Setup

### Step 1: MongoDB Setup (2 min)
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a cluster (free tier)
4. Get connection string from "Connect" button
5. Copy the connection string

### Step 2: Backend Configuration (1 min)
```bash
cd server
# Edit .env file and replace:
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/chatapp?retryWrites=true&w=majority
JWT_SECRET=any_random_secret_key_you_want

npm run dev
# Backend starts on http://localhost:5000
```

### Step 3: Frontend Setup (1 min)
```bash
cd client
npm run dev
# Frontend starts on http://localhost:5173
```

### Step 4: Test the App (1 min)
1. Open http://localhost:5173
2. Click "Sign up"
3. Create 2 test accounts:
   - User 1: john@test.com / password123
   - User 2: jane@test.com / password456
4. Open two browser tabs
5. Login with different accounts
6. Click "New Chat" and select the other user
7. Send messages!

---

## 🔧 Troubleshooting

### "Cannot connect to MongoDB"
- Check MONGO_URI is correct
- Ensure IP whitelist includes your IP (MongoDB Atlas)
- Try connection string with browser

### "Frontend can't connect to backend"
- Verify backend is running on :5000
- Check CORS settings in server.js
- Clear browser cache and hard refresh

### "Socket.io not working"
- Ensure both http and WebSocket are allowed
- Check browser console for errors
- Verify CLIENT_URL in .env matches frontend

### Port Already in Use
- Backend: Change PORT in .env
- Frontend: Change port in vite.config.js

---

## 📝 Test Credentials (After Setup)

Create these accounts through the UI:

```
Account 1:
Email: user1@test.com
Password: Test@123

Account 2:
Email: user2@test.com
Password: Test@456
```

---

## ✅ Verification Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] MongoDB connection successful
- [ ] Can register new accounts
- [ ] Can login successfully
- [ ] Can send real-time messages
- [ ] Typing indicator works
- [ ] Messages persist on refresh

---

Enjoy chatting! 🚀
