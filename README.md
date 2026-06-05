# Feedback Tracker API

A comprehensive RESTful API for managing feedback with user authentication, JWT authorization, and MVC architecture.

## Features

- **User Authentication**: JWT-based registration and login
- **CRUD Operations**: Full Create, Read, Update, Delete functionality for feedback
- **Role-based Access Control**: Admin and user roles
- **Middleware Stack**: 
  - Authentication middleware for protected routes
  - Logging middleware for request tracking
  - Error handling middleware for consistent error responses
  - Security middleware (Helmet, CORS)
- **MongoDB Integration**: Persistent data storage with Mongoose ODM
- **MVC Architecture**: Organized code structure with Models, Views (Routes), and Controllers
- **Input Validation**: Request validation using express-validator
- **Error Handling**: Comprehensive try-catch blocks and custom error messages

## Project Structure

```
feedback-tracker/
├── src/
│   ├── config/
│   │   └── database.js           # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   └── feedbackController.js # Feedback CRUD operations
│   ├── middlewares/
│   │   ├── authMiddleware.js     # JWT verification
│   │   ├── loggerMiddleware.js   # Request logging
│   │   └── errorMiddleware.js    # Error handling
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Feedback.js           # Feedback schema
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   └── feedbackRoutes.js     # Feedback endpoints
│   └── server.js                 # Express app setup
├── logs/                          # Request logs directory
├── .env                           # Environment variables
├── .gitignore                     # Git ignore rules
├── package.json                   # Dependencies
└── README.md                      # This file
```

## Installation

1. **Clone or extract the project**
   ```bash
   cd feedback-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Ensure MongoDB is running**
   ```bash
   # If using local MongoDB
   mongod
   ```

4. **Configure environment variables**
   Update `.env` file with your settings:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/feedback_tracker
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

## Running the Application

**Development mode (with auto-reload)**
```bash
npm run dev
```

**Production mode**
```bash
npm start
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Authentication Routes (`/api/auth`)

- **POST /register** - Register a new user
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
  Returns: JWT token and user data

- **POST /login** - Login user
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
  Returns: JWT token and user data

- **GET /me** - Get current user (requires authentication)
  Returns: Current user data

### Feedback Routes (`/api/feedbacks`) - All require authentication

- **POST /** - Create new feedback
  ```json
  {
    "title": "Bug in login",
    "description": "Login button not working on mobile",
    "category": "bug",
    "priority": "high",
    "rating": 2
  }
  ```

- **GET /** - Get all feedbacks (with pagination & filtering)
  Query params: `page`, `limit`, `status`, `category`, `priority`
  Example: `/api/feedbacks?page=1&limit=10&status=open`

- **GET /user/my-feedbacks** - Get current user's feedbacks

- **GET /:id** - Get specific feedback

- **PUT /:id** - Update feedback (owner or admin only)
  ```json
  {
    "title": "Updated title",
    "status": "in-progress",
    "priority": "critical"
  }
  ```

- **DELETE /:id** - Delete feedback (owner or admin only)

- **POST /:id/responses** - Add response to feedback
  ```json
  {
    "message": "We are working on this issue"
  }
  ```

### Health Check

- **GET /api/health** - Check API status

## Authentication

Include JWT token in Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Error Handling

All errors return consistent JSON format:
```json
{
  "success": false,
  "message": "Error description"
}
```

Common error codes:
- `400` - Bad Request (validation error)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found (resource not found)
- `500` - Internal Server Error

## Middleware

### Authentication Middleware
- Validates JWT tokens
- Attaches user data to request object
- Protects routes that require authentication

### Logging Middleware
- Logs all requests with timestamp
- Saves logs to `logs/app.log`

### Error Middleware
- Catches all errors
- Returns formatted error responses
- Different output for development vs production

## Technologies Used

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Security**: Helmet, CORS
- **Development**: Nodemon
- **Environment**: dotenv

## Best Practices Implemented

✅ MVC Architecture for clean code organization
✅ JWT-based stateless authentication
✅ Middleware for cross-cutting concerns
✅ Comprehensive error handling with try-catch blocks
✅ Input validation and sanitization
✅ Role-based access control
✅ Request logging for debugging
✅ Security headers with Helmet
✅ CORS configuration
✅ Environment-based configuration

## Development Notes

- All errors are caught and logged
- Custom error messages for better debugging
- Request logging helps track API usage
- Database connection errors are handled gracefully
- Token expiration and refresh should be implemented for production

## Future Enhancements

- Add refresh token mechanism
- Implement email verification
- Add rate limiting
- Implement pagination cursor
- Add feedback attachment support
- Implement search functionality
- Add unit and integration tests
- Implement websocket for real-time updates

## License

ISC
