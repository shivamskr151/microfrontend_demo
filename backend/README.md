# Backend API

Express.js backend server providing authentication and API services for the microfrontend application.

## 🎯 Overview

The backend provides REST API endpoints for the frontend applications. Currently, it includes authentication functionality with more endpoints to be added as needed.

## 🚀 Features

- **Express.js Server**: Fast, unopinionated web framework
- **CORS Enabled**: Cross-origin resource sharing configured
- **JSON Support**: Built-in JSON body parsing
- **Authentication API**: Login endpoint with token generation

## 📡 API Endpoints

### POST /api/login

Authenticate user and receive a token.

**Request Body:**
```json
{
  "username": "admin",
  "password": "admin"
}
```

**Success Response (200):**
```json
{
  "message": "Login successful",
  "token": "1234567890"
}
```

**Error Responses:**
- `400`: Username and password are required
- `401`: Invalid username or password
- `500`: Internal server error

## 🏃 Running

### Development
```bash
npm start
```
Runs on `http://localhost:3000`

Uses `nodemon` for automatic server restart on file changes.

## 🛠️ Dependencies

- **express**: ^5.1.0 - Web framework
- **cors**: ^2.8.5 - CORS middleware
- **nodemon**: ^3.1.10 - Development tool for auto-restart

## 📝 Configuration

- **Port**: 3000
- **CORS**: Enabled for all origins
- **Body Parser**: JSON support enabled

## 🔐 Default Credentials

For development:
- Username: `admin`
- Password: `admin`

**⚠️ Important**: Update these credentials for production use!

## 🚀 Production Deployment

1. Install dependencies:
```bash
npm install --production
```

2. Use a process manager like PM2:
```bash
npm install -g pm2
pm2 start index.js --name "microfrontend-api"
```

Or run directly:
```bash
node index.js
```

## 📝 Future Enhancements

- User registration endpoint
- Token validation middleware
- Database integration
- Additional API endpoints as needed
- Environment variable configuration

