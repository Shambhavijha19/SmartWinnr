# Deployment Guide

## 🚀 Deploying ChatApp

### Option 1: Deploy to Vercel (Frontend) + Render (Backend)

#### Backend on Render.com

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/chatapp.git
   git push -u origin main
   ```

2. **Create Render Account**
   - Go to https://render.com
   - Sign up with GitHub

3. **Create New Web Service**
   - Select your GitHub repo
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`

4. **Set Environment Variables**
   ```
   PORT=10000
   MONGO_URI=<your_mongodb_uri>
   JWT_SECRET=<random_secret>
   CLIENT_URL=<your_frontend_url>
   NODE_ENV=production
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Get your backend URL: `https://chatapp-xxxx.onrender.com`

#### Frontend on Vercel

1. **Create Vercel Account**
   - Go to https://vercel.com
   - Sign up with GitHub

2. **Import Project**
   - Select your GitHub repo
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `dist`

3. **Environment Variables**
   ```
   VITE_API_URL=https://chatapp-xxxx.onrender.com/api
   VITE_SOCKET_URL=https://chatapp-xxxx.onrender.com
   ```

4. **Deploy**
   - Click "Deploy"
   - Get your frontend URL: `https://chatapp-xxx.vercel.app`

### Option 2: Deploy Both on Heroku

#### Prerequisites
- Heroku CLI installed
- GitHub account

#### Backend

```bash
cd server

# Create Heroku app
heroku create chatapp-backend

# Set environment variables
heroku config:set MONGO_URI=<your_mongodb_uri>
heroku config:set JWT_SECRET=<random_secret>
heroku config:set CLIENT_URL=<your_frontend_url>
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

#### Frontend

```bash
cd client

# Update API URL in .env
VITE_API_URL=https://chatapp-backend.herokuapp.com/api

# Create Heroku app
heroku create chatapp-frontend

# Deploy (buildpack handles React)
git push heroku main
```

### Option 3: Docker Deployment

#### Create Dockerfile for Backend

```dockerfile
# server/Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

#### Create Docker Compose

```yaml
version: '3.8'

services:
  backend:
    build: ./server
    ports:
      - "5000:5000"
    environment:
      - MONGO_URI=${MONGO_URI}
      - JWT_SECRET=${JWT_SECRET}
      - CLIENT_URL=http://localhost:3000
    depends_on:
      - mongodb

  frontend:
    build: ./client
    ports:
      - "3000:3000"
    environment:
      - VITE_API_URL=http://localhost:5000/api
      - VITE_SOCKET_URL=http://localhost:5000

  mongodb:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db

volumes:
  mongodb_data:
```

#### Deploy with Docker

```bash
docker-compose up -d
```

## 🔒 Security Checklist

- [ ] Change JWT_SECRET to a secure value
- [ ] Set NODE_ENV to production
- [ ] Use HTTPS only
- [ ] Enable CORS properly
- [ ] Hide sensitive environment variables
- [ ] Use strong MongoDB passwords
- [ ] Enable MongoDB IP whitelist
- [ ] Set up database backups

## 📊 Monitoring

### Backend Monitoring
- Use Render/Heroku logs
- Monitor response times
- Check error rates

### Database Monitoring
- MongoDB Atlas dashboard
- Monitor connection count
- Check storage usage

### Frontend Monitoring
- Vercel analytics
- Check performance metrics
- Monitor user sessions

## 🔄 CI/CD Setup

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to Render
        run: curl https://api.render.com/deploy/srv-xxxxx?key=xxxxx
```

## 📈 Scaling

### Backend Scaling
- Use Redis for caching
- Implement connection pooling
- Use load balancer
- Horizontal scaling

### Database Scaling
- Enable MongoDB sharding
- Use read replicas
- Implement caching layer
- Archive old messages

## 🆘 Troubleshooting Deployment

### CORS Errors
```javascript
// Update CORS in server.js
app.use(cors({
  origin: 'https://yourdomain.com',
  credentials: true
}));
```

### Database Connection Issues
- Verify MONGO_URI format
- Check IP whitelist in MongoDB
- Confirm credentials

### Socket.io Connection Failed
- Ensure WebSocket support
- Check CORS headers
- Verify CLIENT_URL

## 📞 Support

For deployment issues:
1. Check Render/Heroku logs
2. Verify environment variables
3. Test API endpoints
4. Check MongoDB connection
5. Review CORS settings

Happy deploying! 🎉
