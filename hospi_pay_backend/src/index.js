import express from 'express';
import userRoutes from './routes/userRoutes.js';
import { connectDB } from './config/db.js';
const app = express();
const port = process.env.PORT || 3000;
connectDB();
// endpoints
app.use(express.json());
app.use('/api/v1/users', userRoutes);
app.listen(port, () => {  console.log(`Server is running on http://localhost:${port}`);
});