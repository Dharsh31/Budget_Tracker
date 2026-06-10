import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import connectDB from './db.js';

// Import Routes
import authRoutes from './routes/authRoutes.js'; 
import expenseRoutes from './routes/expenseRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import budgetRoutes from './routes/budgetRoutes.js'; // Added for Budget Management

// Initialize Database Connection
connectDB();

const app = express();

// MIDDLEWARE
// Allows your React frontend (port 5173/3000) to communicate with this server [cite: 142, 143]
app.use(cors()); 
app.use(express.json());

// ROUTES
// Authentication: Signup and Login functionality [cite: 13]
app.use('/api/auth', authRoutes);

// Core Expense Tracker: CRUD operations for transactions [cite: 12, 99]
app.use('/api/expenses', expenseRoutes);

// AI Chatbot: Natural language processing for CRUD and insights [cite: 20, 22]
app.use('/api/ai', aiRoutes);

// Budget Management: Set and track monthly/category budgets [cite: 18, 89]
app.use('/api/budgets', budgetRoutes); 

// START SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📂 Budget routes active at http://localhost:${PORT}/api/budgets`);
});