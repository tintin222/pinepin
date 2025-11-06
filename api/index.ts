import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

// Import routes
import authRoutes from '../backend/src/routes/auth';
import productRoutes from '../backend/src/routes/products';
import orderRoutes from '../backend/src/routes/orders';
import paymentRoutes from '../backend/src/routes/payments';

const app: Express = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection with caching for serverless
let cachedDb: typeof mongoose | null = null;

async function connectDB() {
  if (cachedDb) {
    return cachedDb;
  }

  try {
    const mongoURI = process.env.MONGODB_URI || '';
    if (!mongoURI) {
      throw new Error('MONGODB_URI is not defined');
    }

    const db = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    cachedDb = db;
    console.log('MongoDB connected successfully');
    return db;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}

// Initialize DB connection
connectDB();

// Routes
app.get('/api', (req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'PinePin API Server',
    version: '1.0.0',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);

// Error handling middleware
app.use((err: any, req: Request, res: Response, next: any) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal server error',
  });
});

// Export for Vercel serverless
export default app;
