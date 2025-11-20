# MERN To-Do List Application

A full-stack task management application built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- ✅ User authentication (Register/Login with JWT)
- ✅ Create, read, update, and delete tasks
- ✅ Task filtering by status, category, and priority
- ✅ Search functionality
- ✅ Task statistics dashboard
- ✅ Due date tracking with overdue indicators
- ✅ Responsive design with Tailwind CSS
- ✅ Toast notifications
- ✅ Protected routes

## Technology Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- express-validator for input validation

### Frontend
- React 18+
- React Router v6
- Axios for API calls
- Tailwind CSS for styling
- React Icons
- react-datepicker
- react-toastify

## Project Structure

```
Root/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── utils/
│   └── package.json
│
└── server/          # Express backend
    ├── config/
    ├── models/
    ├── routes/
    ├── controllers/
    ├── middleware/
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the server directory:
```env
MONGO_URI=mongodb://localhost:27017/todoapp
JWT_SECRET=your_random_secret_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

4. Start the server:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The client will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (Protected)

### Tasks
- `GET /api/tasks` - Get all tasks (Protected)
- `GET /api/tasks/stats` - Get task statistics (Protected)
- `GET /api/tasks/:id` - Get single task (Protected)
- `POST /api/tasks` - Create new task (Protected)
- `PUT /api/tasks/:id` - Update task (Protected)
- `PATCH /api/tasks/:id/toggle` - Toggle task completion (Protected)
- `DELETE /api/tasks/:id` - Delete task (Protected)

## Usage

1. Start MongoDB (if running locally)
2. Start the backend server
3. Start the frontend development server
4. Open `http://localhost:3000` in your browser
5. Register a new account or login
6. Start creating and managing your tasks!

## Environment Variables

Make sure to set up your `.env` file in the server directory with:
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)

## License

MIT

