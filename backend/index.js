import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import UsersRouter from './routers/Users.js';
import AttendanceRouter from './routers/Attendance.js';

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const db = process.env.MONGO_URI || 'mongodb://localhost:27017/face';

mongoose
  .connect(db)
  .then(() => console.log('🗄️ MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/users', UsersRouter);
app.use('/api/attendance', AttendanceRouter);

// Error handling middleware (optional but recommended)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => 
  console.log(`Server started on port ${PORT}`)
);