const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const authRouter = require('./Routes/authRouter');
const userRouter = require('./Routes/userRouter');

const app = express();
app.use(express.json());




const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

const startServer = async () => {
  try {
    
    await mongoose.connect(MONGO_URI);
    console.log('🚀 DB connection is done');
    
    app.use('/api/auth', authRouter);
    app.use('/api/user', userRouter);


    app.listen(PORT, () => {
      console.log(`🚀 Server has build up on port ${PORT}`);
    });

  } catch (err) {
    console.error('Error starting server or connecting to DB:', err);
  }
};

startServer();
