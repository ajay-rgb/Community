

import mongoose from "mongoose";
import dotenv from 'dotenv';
import connectDb from './config/db.js'
import express from 'express'
import User from './models/User.js'
import authRoutes from './routes/authRoutes.js'

//estabishing connection by connectDb
connectDb();

//import env variables
dotenv.config();

const app = express();

app.use(express.json());

app.use('/api/auth', authRoutes)

// Test
app.get('/', (req, res) => {
    res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});

