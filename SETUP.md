# Setup Guide

## Quick Start

### 1. Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file in the `server` directory with the following content:
```env
MONGO_URI=mongodb://localhost:27017/todoapp
JWT_SECRET=your_random_secret_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

**Important:** 
- Replace `MONGO_URI` with your MongoDB connection string (use MongoDB Atlas connection string for cloud database)
- Replace `JWT_SECRET` with a strong random string (at least 32 characters recommended)

4. Make sure MongoDB is running (local or Atlas)

5. Start the server:
```bash
npm run dev
```

Server will run on `http://localhost:5000`

### 2. Frontend Setup

1. Navigate to client directory:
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

Frontend will run on `http://localhost:3000`

## MongoDB Setup Options

### Option 1: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/todoapp`

### Option 2: MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Replace `<password>` and `<dbname>` in the connection string
5. Use this connection string in your `.env` file

## Testing the Application

1. Open `http://localhost:3000` in your browser
2. Click "Sign Up" to create a new account
3. Fill in the registration form
4. You'll be automatically logged in and redirected to the dashboard
5. Start creating tasks!

## Troubleshooting

### Backend Issues
- **MongoDB Connection Error**: Make sure MongoDB is running and the connection string is correct
- **Port Already in Use**: Change the PORT in `.env` file
- **JWT Secret Error**: Make sure JWT_SECRET is set in `.env`

### Frontend Issues
- **Cannot connect to API**: Make sure the backend server is running on port 5000
- **Build Errors**: Delete `node_modules` and run `npm install` again
- **Tailwind not working**: Make sure PostCSS and Tailwind are properly configured

## Production Build

### Backend
```bash
cd server
npm start
```

### Frontend
```bash
cd client
npm run build
```

The built files will be in `client/dist` directory.

