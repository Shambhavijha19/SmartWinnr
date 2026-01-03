# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected routes require JWT token in Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## 🔐 Authentication Endpoints

### Register User
**POST** `/auth/register`

Request:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

Response (201):
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "pic": "https://via.placeholder.com/150"
  }
}
```

---

### Login User
**POST** `/auth/login`

Request:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Response (200):
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "pic": "https://via.placeholder.com/150"
  }
}
```

---

### Get Current User
**GET** `/auth/me` [Protected]

Response (200):
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "pic": "https://via.placeholder.com/150"
  }
}
```

---

### Get All Users
**GET** `/auth/users` [Protected]

Response (200):
```json
{
  "success": true,
  "users": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "pic": "https://via.placeholder.com/150"
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "pic": "https://via.placeholder.com/150"
    }
  ]
}
```

---

## 💬 Chat Endpoints

### Access or Create One-to-One Chat
**POST** `/chat` [Protected]

Request:
```json
{
  "userId": "507f1f77bcf86cd799439012"
}
```

Response (200/201):
```json
{
  "_id": "507f1f77bcf86cd799439013",
  "isGroupChat": false,
  "users": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe"
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Jane Smith"
    }
  ],
  "latestMessage": {
    "_id": "507f1f77bcf86cd799439014",
    "content": "Hello!",
    "createdAt": "2025-12-30T10:30:00Z"
  }
}
```

---

### Fetch All Chats
**GET** `/chat` [Protected]

Response (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "chatName": null,
    "isGroupChat": false,
    "users": [...],
    "latestMessage": {...},
    "createdAt": "2025-12-30T10:00:00Z",
    "updatedAt": "2025-12-30T10:30:00Z"
  }
]
```

---

### Create Group Chat
**POST** `/chat/group` [Protected]

Request:
```json
{
  "name": "Project Team",
  "users": [
    "507f1f77bcf86cd799439012",
    "507f1f77bcf86cd799439013"
  ]
}
```

Response (201):
```json
{
  "_id": "507f1f77bcf86cd799439014",
  "chatName": "Project Team",
  "isGroupChat": true,
  "users": [...],
  "groupAdmin": "507f1f77bcf86cd799439011"
}
```

---

### Rename Group Chat
**PUT** `/chat/rename` [Protected]

Request:
```json
{
  "chatId": "507f1f77bcf86cd799439014",
  "chatName": "New Team Name"
}
```

Response (200):
```json
{
  "_id": "507f1f77bcf86cd799439014",
  "chatName": "New Team Name",
  "isGroupChat": true,
  "users": [...]
}
```

---

### Add User to Group
**PUT** `/chat/groupadd` [Protected]

Request:
```json
{
  "chatId": "507f1f77bcf86cd799439014",
  "userId": "507f1f77bcf86cd799439015"
}
```

Response (200):
```json
{
  "_id": "507f1f77bcf86cd799439014",
  "chatName": "Project Team",
  "users": [...]
}
```

---

### Remove User from Group
**PUT** `/chat/groupremove` [Protected]

Request:
```json
{
  "chatId": "507f1f77bcf86cd799439014",
  "userId": "507f1f77bcf86cd799439015"
}
```

Response (200):
```json
{
  "_id": "507f1f77bcf86cd799439014",
  "chatName": "Project Team",
  "users": [...]
}
```

---

## 📨 Message Endpoints

### Send Message
**POST** `/message` [Protected]

Request:
```json
{
  "chatId": "507f1f77bcf86cd799439014",
  "content": "Hello everyone!",
  "mediaUrl": null
}
```

Response (201):
```json
{
  "_id": "507f1f77bcf86cd799439020",
  "sender": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "pic": "https://via.placeholder.com/150"
  },
  "content": "Hello everyone!",
  "chat": "507f1f77bcf86cd799439014",
  "createdAt": "2025-12-30T10:35:00Z"
}
```

---

### Fetch Messages
**GET** `/message/:chatId` [Protected]

Response (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439020",
    "sender": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe"
    },
    "content": "Hello!",
    "chat": "507f1f77bcf86cd799439014",
    "createdAt": "2025-12-30T10:35:00Z"
  },
  {
    "_id": "507f1f77bcf86cd799439021",
    "sender": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Jane Smith"
    },
    "content": "Hi there!",
    "chat": "507f1f77bcf86cd799439014",
    "createdAt": "2025-12-30T10:36:00Z"
  }
]
```

---

## 🔌 Socket.io Events

### Connection Events

**Emit: `user_join`**
```javascript
socket.emit('user_join', userId)
```

**Emit: `join_chat`**
```javascript
socket.emit('join_chat', chatId)
```

**Emit: `leave_chat`**
```javascript
socket.emit('leave_chat', chatId)
```

---

### Message Events

**Emit: `send_message`**
```javascript
socket.emit('send_message', {
  chatId: '507f1f77bcf86cd799439014',
  content: 'Hello!',
  userId: '507f1f77bcf86cd799439011',
  name: 'John Doe',
  pic: 'https://...'
})
```

**Listen: `receive_message`**
```javascript
socket.on('receive_message', (data) => {
  console.log('New message:', data)
})
```

---

### Typing Events

**Emit: `user_typing`**
```javascript
socket.emit('user_typing', {
  chatId: '507f1f77bcf86cd799439014',
  userId: '507f1f77bcf86cd799439011',
  name: 'John Doe'
})
```

**Listen: `typing_indicator`**
```javascript
socket.on('typing_indicator', (data) => {
  console.log(`${data.name} is typing...`)
})
```

**Emit: `user_stop_typing`**
```javascript
socket.emit('user_stop_typing', {
  chatId: '507f1f77bcf86cd799439014',
  userId: '507f1f77bcf86cd799439011'
})
```

**Listen: `stop_typing_indicator`**
```javascript
socket.on('stop_typing_indicator', (data) => {
  console.log(`${data.userId} stopped typing`)
})
```

---

### Online Status Events

**Listen: `user_online`**
```javascript
socket.on('user_online', (data) => {
  console.log(`${data.userId} came online`)
})
```

**Listen: `user_offline`**
```javascript
socket.on('user_offline', (data) => {
  console.log(`${data.userId} went offline`)
})
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Please provide all required fields"
}
```

### 401 Unauthorized
```json
{
  "message": "Not authorized to access this route"
}
```

### 404 Not Found
```json
{
  "message": "Chat not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal server error"
}
```

---

## Rate Limiting

Currently no rate limiting is implemented. For production:
- Implement rate limiting using `express-rate-limit`
- Limit requests per IP/user
- Prevent brute force attacks

---

## Testing with cURL

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Get Users
```bash
curl -X GET http://localhost:5000/api/auth/users \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Send Message
```bash
curl -X POST http://localhost:5000/api/message \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"chatId":"...","content":"Hello!"}'
```

---

## Best Practices

1. **Always include Authorization header** for protected routes
2. **Validate input** before sending to API
3. **Handle errors gracefully** in frontend
4. **Use Socket.io events** for real-time data
5. **Keep tokens secure** in localStorage
6. **Implement pagination** for large chat lists
7. **Use proper HTTP methods**: GET, POST, PUT, DELETE
8. **Return proper status codes**: 200, 201, 400, 401, 404, 500

---

## Postman Collection

Import this in Postman:

```json
{
  "info": {
    "name": "ChatApp API",
    "version": "1.0"
  },
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/auth/register"
          }
        }
      ]
    }
  ]
}
```

Happy API testing! 🚀
