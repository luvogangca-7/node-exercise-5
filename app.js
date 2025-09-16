import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Import routes
import productsRoutes from './routes/products.js';
import usersRoutes from './routes/users.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/products', productsRoutes);
app.use('/users', usersRoutes);


// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});