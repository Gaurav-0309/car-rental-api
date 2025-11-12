import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import morgan from 'morgan';
import cors from 'cors';

import carsRouter from './routes/cars.js';
import usersRouter from './routes/users.js';
import rentalsRouter from './routes/rentals.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (_req, res) => {
  res.json({ success: true, data: null, message: 'Car Rental API is running' });
});

app.use('/cars', carsRouter);
app.use('/users', usersRouter);
app.use('/rentals', rentalsRouter);

// Global error handler 
app.use((err, _req, res, _next) => {
  console.error(err);
  const status = err.statusCode || 500;
  res.status(status).json({
    success: false,
    data: null,
    message: err.message || 'Internal Server Error'
  });
});


 // Connection to MongoDB 
const { MONGODB_URI, PORT = 4000 } = process.env;

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
  })
  .catch((e) => {
    console.error('MongoDB connection error:', e);
    process.exit(1);
  });
