# Troubleshooting Guide

## Common Issues & Solutions

### 🔴 MongoDB Connection Issues

#### Error: "connect ECONNREFUSED"
**Problem**: Cannot connect to MongoDB

**Solutions**:
1. Check MONGO_URI is correct in `.env`
2. Verify MongoDB Atlas cluster is running
3. Check IP whitelist in MongoDB Atlas:
   - Go to Network Access
   - Add your IP address or 0.0.0.0 for development
4. Ensure password doesn't have special characters (URL encode if needed)
5. Try connection string from MongoDB Atlas "Connect" button

**Test Connection**:
```bash
# In server directory
node -e "const mongoose = require('mongoose'); 
         mongoose.connect(process.env.MONGO_URI).then(() => 
         console.log('Connected!')).catch(e => console.log(e.message));"
```

---

### 🔴 Port Already in Use

#### Error: "listen EADDRINUSE :::5000" or ":::5173"

**Backend**:
```bash
# Windows - Find and kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change port in server/.env
PORT=5001
```

**Frontend**:
```bash
# Change in client/vite.config.js
server: {
  port: 5174,  // Change this
}
```

---

### 🔴 Socket.io Connection Failed

#### Error: "WebSocket is closed before the connection is established"

**Solutions**:
1. Ensure backend is running on port 5000
2. Check SOCKET_URL in client/src/services/socket.js
3. Verify CORS in server.js includes CLIENT_URL
4. Check browser console for specific error
5. Try disabling proxy in vite.config.js temporarily

**Debug Socket Connection**:
```javascript
// In browser console
socket.on('connect', () => console.log('Connected:', socket.id));
socket.on('connect_error', (error) => console.error('Error:', error));
socket.on('disconnect', (reason) => console.log('Disconnected:', reason));
```

---

### 🔴 CORS Error

#### Error: "Access to XMLHttpRequest blocked by CORS policy"

**Solution** - Update server.js:
```javascript
app.use(cors({
  origin: 'http://localhost:5173',  // Your frontend URL
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));
```

**For Production**:
```javascript
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true,
}));
```

---

### 🔴 npm Install Fails

#### Error: "npm ERR! code ERESOLVE"

**Solutions**:
1. Clear npm cache: `npm cache clean --force`
2. Delete node_modules: `rm -rf node_modules`
3. Use --legacy-peer-deps: `npm install --legacy-peer-deps`
4. Use Node 16+: `node --version`

**Full Reset**:
```bash
rm -rf node_modules package-lock.json
npm install
```

---

### 🔴 Cannot Find Module Error

#### Error: "Cannot find module 'express'" or similar

**Solutions**:
1. Ensure dependencies are installed: `npm install`
2. Check node_modules folder exists
3. Verify package.json has the dependency listed
4. Try installing specific package: `npm install express`

---

### 🔴 JWT Token Issues

#### Error: "Not authorized to access this route"

**Causes & Fixes**:

1. **No token provided**
   - Check localStorage has 'token' key
   - Ensure login was successful

2. **Invalid token**
   - JWT_SECRET in .env must match
   - Token may be expired (7 days)
   - Try logging in again

3. **Missing Bearer prefix**
   - Ensure header format: `Bearer <token>`
   - Check api.js interceptor:
   ```javascript
   config.headers.Authorization = `Bearer ${token}`;
   ```

4. **Test in Postman**:
   ```
   Header: Authorization
   Value: Bearer YOUR_TOKEN_HERE
   ```

---

### 🔴 Login/Register Fails

#### Error: "User already exists" or "Invalid credentials"

**For Registration**:
1. Ensure email is unique (hasn't registered before)
2. Check all fields are provided (name, email, password)
3. Verify MongoDB connection works

**For Login**:
1. Check email is correct (case-sensitive)
2. Verify password is exact match
3. Ensure user exists in database
4. Check MongoDB connection

**Check Database**:
```javascript
// In Node REPL
const User = require('./models/User');
User.find({}).then(users => console.log(users));
```

---

### 🔴 Messages Not Sending

#### Messages don't appear or get stuck

**Causes & Fixes**:

1. **Socket.io not connected**
   - Check console: `socket.io connected: true`
   - Verify socket.js initialized

2. **Chat ID missing**
   ```javascript
   // In messageAPI call, ensure chatId is passed
   sendMessage(content, chatId, mediaUrl)
   ```

3. **Message not persisting to DB**
   - Check MongoDB connection
   - Verify Message model is correct
   - Check MongoDB Atlas storage limits

4. **Typing indicator not working**
   - Verify typing events are emitted
   - Check socket room is joined

---

### 🔴 Real-time Updates Not Working

#### Changes don't appear without refresh

**Causes & Fixes**:

1. **Socket events not emitted**
   ```javascript
   // Verify in browser console
   socket.emit('send_message', {...});
   // Should see in server logs
   ```

2. **Event listeners not attached**
   - Ensure `onMessageReceived()` called in ChatWindow
   - Check event name matches: 'receive_message'

3. **Context not updating**
   - Verify `addMessage()` adds to state
   - Check `setMessages()` is called

4. **Test Socket Connection**:
   ```javascript
   // In browser console
   const { getSocket } = require('./services/socket');
   getSocket().emit('test', 'data');
   ```

---

### 🔴 UI Issues

#### Styling looks broken or components missing

**Solutions**:

1. **Tailwind CSS not working**
   - Run: `npm install -D tailwindcss`
   - Restart dev server
   - Check tailwind.config.js has correct paths

2. **Components not rendering**
   - Check browser console for React errors
   - Verify imports are correct
   - Check component exports

3. **Layout issues**
   - Clear browser cache: Ctrl+Shift+Delete
   - Hard refresh: Ctrl+F5
   - Check CSS file is imported in App.jsx

---

### 🔴 TypeScript Errors (if using TS)

#### Type errors preventing build

**Solutions**:
1. Ensure all imports have correct paths
2. Add type definitions for third-party packages
3. Check tsconfig.json is correct
4. For now, stick with JavaScript (no TS needed)

---

### 🔴 Node Version Issues

#### Error: "Unexpected token" or syntax errors

**Check Node Version**:
```bash
node --version  # Should be v14+
npm --version   # Should be v6+
```

**Update Node**:
- Download from https://nodejs.org (LTS version)
- Restart terminal after installation
- Verify: `node --version`

---

### 🔴 Vite Dev Server Issues

#### Frontend not starting or rebuilding

**Solutions**:
1. Check port 5173 is available
2. Try different port in vite.config.js
3. Clear .vite cache: `rm -rf .vite`
4. Restart: `npm run dev`

---

### 🔴 Nodemon Not Working

#### Changes to backend not auto-reloading

**Solutions**:
```bash
# Install nodemon
npm install -D nodemon

# Update package.json scripts
"dev": "nodemon server.js"

# Restart: npm run dev
```

---

## 🆘 Debug Checklist

When something doesn't work:

1. **Check backend running**: `curl http://localhost:5000/api/health`
2. **Check frontend running**: Open http://localhost:5173 in browser
3. **Check browser console**: Look for JavaScript errors
4. **Check server logs**: Look for error messages
5. **Check MongoDB**: Verify connection string and data
6. **Check network tab**: See API requests and responses
7. **Check Socket.io**: Verify connection in console

---

## 🔍 How to Debug

### Backend Debugging

```bash
# Enable more logs
DEBUG=* npm run dev

# Or add console.logs in code
console.log('Message sent:', message);
```

### Frontend Debugging

```javascript
// In browser console
// Check socket connection
socket.io.engine.transport.name  // Should show transport type

// Check API calls
fetch('http://localhost:5000/api/health')
  .then(r => r.json())
  .then(console.log)

// Check localStorage
localStorage.getItem('token')
```

### Database Debugging

```javascript
// Check data with MongoDB Atlas UI
// Or use MongoDB Compass
// Query: db.users.find({})
```

---

## 📞 Still Having Issues?

1. **Check all documentation**
   - README.md
   - QUICKSTART.md
   - API_DOCS.md

2. **Google the error message**
   - Specific error codes help
   - Many solutions online

3. **Check configuration**
   - Verify all .env variables
   - Confirm MongoDB connection

4. **Restart everything**
   - Stop backend: Ctrl+C
   - Stop frontend: Ctrl+C
   - Delete node_modules
   - npm install
   - npm run dev

5. **Look at error details**
   - Read full error message
   - Check stack trace
   - Look for specific file/line

---

## ✨ Common Success Tips

✅ **Always restart servers after .env changes**
✅ **Clear browser cache if UI looks wrong**
✅ **Check MongoDB connection before testing features**
✅ **Use browser DevTools Network tab to debug API calls**
✅ **Keep Terminal open to see logs**
✅ **Test with two different users in different browsers**
✅ **Use Postman to test API separately from frontend**

---

**If all else fails, review the code structure and start fresh!** 🚀
